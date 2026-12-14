const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Database connection
const db = new sqlite3.Database('./bank.db', (err) => {
  if (err) {
    console.error('Error opening database:', err);
    process.exit(1);
  }
  console.log('✓ Connected to SQLite database');
});

// Helper function to run queries with promises
const dbRun = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

const dbGet = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const dbAll = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

// ============================================================================
// API ENDPOINTS
// ============================================================================

/**
 * GET /api/health
 * Check if server is running
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

/**
 * GET /api/customers/search?name=<name>
 * Search for customers by name (case-insensitive, partial match)
 */
app.get('/api/customers/search', async (req, res) => {
  try {
    const { name } = req.query;
    
    if (!name || name.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Please provide a customer name' 
      });
    }

    const searchTerm = `%${name}%`;
    const customers = await dbAll(
      `SELECT c.ID, c.NAME, c.PHONE, c.BRANCH_ID, b.TITLE, b.ADDRESS 
       FROM CUSTOMER c 
       LEFT JOIN BRANCH b ON c.BRANCH_ID = b.ID 
       WHERE LOWER(c.NAME) LIKE LOWER(?) 
       ORDER BY c.NAME 
       LIMIT 20`,
      [searchTerm]
    );

    res.json({
      count: customers.length,
      customers: customers
    });
  } catch (err) {
    console.error('Error searching customers:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/customers/:id
 * Get detailed customer information
 */
app.get('/api/customers/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await dbGet(
      `SELECT c.ID, c.NAME, c.PHONE, c.BRANCH_ID, b.TITLE, b.ADDRESS 
       FROM CUSTOMER c 
       LEFT JOIN BRANCH b ON c.BRANCH_ID = b.ID 
       WHERE c.ID = ?`,
      [id]
    );

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Get customer's appointments
    const appointments = await dbAll(
      `SELECT ID, APPOINTMENT_DATE, APPOINTMENT_TIME, PURPOSE, STATUS, CREATED_AT
       FROM APPOINTMENT 
       WHERE CUSTOMER_ID = ? 
       ORDER BY APPOINTMENT_DATE DESC`,
      [id]
    );

    res.json({
      customer: customer,
      appointments: appointments
    });
  } catch (err) {
    console.error('Error fetching customer:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/branches
 * Get all branches
 */
app.get('/api/branches', async (req, res) => {
  try {
    const branches = await dbAll(
      `SELECT ID, TITLE, ADDRESS FROM BRANCH ORDER BY ID`
    );

    res.json({
      count: branches.length,
      branches: branches
    });
  } catch (err) {
    console.error('Error fetching branches:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/branches/:id
 * Get branch details with customer count
 */
app.get('/api/branches/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await dbGet(
      `SELECT ID, TITLE, ADDRESS FROM BRANCH WHERE ID = ?`,
      [id]
    );

    if (!branch) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    const customerCount = await dbGet(
      `SELECT COUNT(*) as count FROM CUSTOMER WHERE BRANCH_ID = ?`,
      [id]
    );

    const appointments = await dbAll(
      `SELECT COUNT(*) as count FROM APPOINTMENT 
       WHERE BRANCH_ID = ? AND DATE(APPOINTMENT_DATE) = DATE('now')`,
      [id]
    );

    res.json({
      ...branch,
      customerCount: customerCount.count,
      appointmentsToday: appointments[0]?.count || 0
    });
  } catch (err) {
    console.error('Error fetching branch:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * POST /api/appointments
 * Book a new appointment
 */
app.post('/api/appointments', async (req, res) => {
  try {
    const { customerId, branchId, appointmentDate, appointmentTime, purpose } = req.body;

    // Validation
    if (!customerId || !branchId || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ 
        error: 'Missing required fields: customerId, branchId, appointmentDate, appointmentTime' 
      });
    }

    // Verify customer exists
    const customer = await dbGet(
      `SELECT ID FROM CUSTOMER WHERE ID = ?`,
      [customerId]
    );

    if (!customer) {
      return res.status(404).json({ error: 'Customer not found' });
    }

    // Verify branch exists
    const branch = await dbGet(
      `SELECT ID FROM BRANCH WHERE ID = ?`,
      [branchId]
    );

    if (!branch) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    // Insert appointment
    const result = await dbRun(
      `INSERT INTO APPOINTMENT (CUSTOMER_ID, BRANCH_ID, APPOINTMENT_DATE, APPOINTMENT_TIME, PURPOSE, STATUS)
       VALUES (?, ?, ?, ?, ?, 'SCHEDULED')`,
      [customerId, branchId, appointmentDate, appointmentTime, purpose || null]
    );

    res.status(201).json({
      id: result.lastID,
      customerId: customerId,
      branchId: branchId,
      appointmentDate: appointmentDate,
      appointmentTime: appointmentTime,
      purpose: purpose,
      status: 'SCHEDULED',
      createdAt: new Date().toISOString()
    });
  } catch (err) {
    console.error('Error booking appointment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/appointments/:id
 * Get appointment details
 */
app.get('/api/appointments/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await dbGet(
      `SELECT a.ID, a.CUSTOMER_ID, a.BRANCH_ID, a.APPOINTMENT_DATE, 
              a.APPOINTMENT_TIME, a.PURPOSE, a.STATUS, a.CREATED_AT,
              c.NAME as CUSTOMER_NAME, c.PHONE as CUSTOMER_PHONE,
              b.TITLE as BRANCH_TITLE, b.ADDRESS as BRANCH_ADDRESS
       FROM APPOINTMENT a
       LEFT JOIN CUSTOMER c ON a.CUSTOMER_ID = c.ID
       LEFT JOIN BRANCH b ON a.BRANCH_ID = b.ID
       WHERE a.ID = ?`,
      [id]
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    res.json(appointment);
  } catch (err) {
    console.error('Error fetching appointment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * PUT /api/appointments/:id
 * Update appointment status
 */
app.put('/api/appointments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || !['SCHEDULED', 'COMPLETED', 'CANCELLED'].includes(status)) {
      return res.status(400).json({ 
        error: 'Invalid status. Must be: SCHEDULED, COMPLETED, or CANCELLED' 
      });
    }

    const appointment = await dbGet(
      `SELECT ID FROM APPOINTMENT WHERE ID = ?`,
      [id]
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    await dbRun(
      `UPDATE APPOINTMENT SET STATUS = ? WHERE ID = ?`,
      [status, id]
    );

    res.json({
      id: id,
      status: status,
      message: `Appointment updated to ${status}`
    });
  } catch (err) {
    console.error('Error updating appointment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * DELETE /api/appointments/:id
 * Cancel an appointment
 */
app.delete('/api/appointments/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await dbGet(
      `SELECT ID FROM APPOINTMENT WHERE ID = ?`,
      [id]
    );

    if (!appointment) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    await dbRun(
      `DELETE FROM APPOINTMENT WHERE ID = ?`,
      [id]
    );

    res.json({
      id: id,
      message: 'Appointment cancelled successfully'
    });
  } catch (err) {
    console.error('Error deleting appointment:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/appointments
 * Get all appointments (optional filtering)
 */
app.get('/api/appointments', async (req, res) => {
  try {
    const { customerId, branchId, status, date } = req.query;
    let query = `SELECT a.ID, a.CUSTOMER_ID, a.BRANCH_ID, a.APPOINTMENT_DATE, 
                        a.APPOINTMENT_TIME, a.PURPOSE, a.STATUS, a.CREATED_AT,
                        c.NAME as CUSTOMER_NAME, b.TITLE as BRANCH_TITLE
                 FROM APPOINTMENT a
                 LEFT JOIN CUSTOMER c ON a.CUSTOMER_ID = c.ID
                 LEFT JOIN BRANCH b ON a.BRANCH_ID = b.ID
                 WHERE 1=1`;
    const params = [];

    if (customerId) {
      query += ` AND a.CUSTOMER_ID = ?`;
      params.push(customerId);
    }

    if (branchId) {
      query += ` AND a.BRANCH_ID = ?`;
      params.push(branchId);
    }

    if (status) {
      query += ` AND a.STATUS = ?`;
      params.push(status);
    }

    if (date) {
      query += ` AND DATE(a.APPOINTMENT_DATE) = ?`;
      params.push(date);
    }

    query += ` ORDER BY a.APPOINTMENT_DATE DESC, a.APPOINTMENT_TIME DESC`;

    const appointments = await dbAll(query, params);

    res.json({
      count: appointments.length,
      appointments: appointments
    });
  } catch (err) {
    console.error('Error fetching appointments:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n${'='.repeat(70)}`);
  console.log(`✓ Server running at http://localhost:${PORT}`);
  console.log(`✓ API documentation: http://localhost:${PORT}/api/health`);
  console.log(`✓ Open http://localhost:${PORT} in your browser`);
  console.log(`${'='.repeat(70)}\n`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nShutting down...');
  db.close((err) => {
    if (err) console.error('Error closing database:', err);
    else console.log('✓ Database connection closed');
    process.exit(0);
  });
});
