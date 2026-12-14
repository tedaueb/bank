# Bank Appointment Booking System

A complete, interactive browser-based appointment booking system built with Node.js/Express backend and a responsive HTML/CSS/JavaScript frontend.

## 📋 Features

### Database
- **SQLite3 Database** with 3 tables:
  - `BRANCH`: 10 bank branches across NY/NJ region
  - `CUSTOMER`: 150 customers with branch associations
  - `APPOINTMENT`: Track all booked appointments

### Frontend
- **Interactive 3-Step Booking Process**:
  1. Search and select customer by name
  2. Choose appointment date and time
  3. Confirm and book appointment
- **Real-time customer search** with autocomplete-style results
- **Beautiful responsive UI** that works on desktop and mobile
- **Progress indicator** showing booking steps
- **Appointment confirmation** with details

### Backend API
- **RESTful API** with comprehensive endpoints:
  - Customer search and retrieval
  - Branch information
  - Appointment management (CRUD)
  - Appointment filtering and scheduling

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ and npm
- SQLite3 (included with npm package)

### Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Verify the SQLite database** (should already be created):
   ```bash
   sqlite3 bank.db ".tables"
   # Output should show: APPOINTMENT  BRANCH  CUSTOMER
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   ```
   http://localhost:3000
   ```

## 📱 How to Use

### Booking an Appointment

1. **Find Customer**
   - Type your name in the search box (e.g., "James" or "Maria Garcia")
   - Click "Search" or press Enter
   - Click on your name in the results

2. **Schedule Appointment**
   - Select a future date (minimum 1 day from today)
   - Choose a time slot from 9:00 AM to 4:00 PM
   - Optionally enter purpose of visit
   - Click "Continue to Confirmation"

3. **Confirm & Book**
   - Review all details
   - Click "Confirm & Book Appointment"
   - Receive confirmation with appointment ID

## 🔗 API Endpoints

### Customer Operations

**Search Customers**
```bash
GET /api/customers/search?name=<name>
```
Example:
```bash
curl "http://localhost:3000/api/customers/search?name=James"
```

**Get Customer Details**
```bash
GET /api/customers/:id
```
Example:
```bash
curl http://localhost:3000/api/customers/1
```

### Branch Operations

**Get All Branches**
```bash
GET /api/branches
```

**Get Branch Details**
```bash
GET /api/branches/:id
```

### Appointment Operations

**Book Appointment**
```bash
POST /api/appointments
Content-Type: application/json

{
  "customerId": 1,
  "branchId": 1,
  "appointmentDate": "2026-12-20",
  "appointmentTime": "14:00",
  "purpose": "Account inquiry"
}
```

**Get All Appointments**
```bash
GET /api/appointments
```

**Get Appointment by ID**
```bash
GET /api/appointments/:id
```

**Update Appointment Status**
```bash
PUT /api/appointments/:id
Content-Type: application/json

{
  "status": "COMPLETED"
}
```
Valid statuses: `SCHEDULED`, `COMPLETED`, `CANCELLED`

**Cancel Appointment**
```bash
DELETE /api/appointments/:id
```

**Filter Appointments**
```bash
GET /api/appointments?customerId=1&status=SCHEDULED&date=2026-12-20
```

## 📊 Database Schema

### BRANCH Table
```sql
CREATE TABLE BRANCH (
  ID INTEGER PRIMARY KEY,
  TITLE TEXT NOT NULL,
  ADDRESS TEXT NOT NULL
);
```

**Sample Data:**
- 10 branches across New York and New Jersey
- Includes Downtown, Midtown, Brooklyn Heights, Queens Plaza, etc.
- Each has complete address with ZIP code

### CUSTOMER Table
```sql
CREATE TABLE CUSTOMER (
  ID INTEGER PRIMARY KEY,
  NAME TEXT NOT NULL,
  PHONE TEXT NOT NULL,
  BRANCH_ID INTEGER NOT NULL,
  FOREIGN KEY (BRANCH_ID) REFERENCES BRANCH(ID)
);
```

**Sample Data:**
- 150 customers with realistic names
- Distributed across 9 branches (10-21 customers each)
- Phone numbers in (XXX) XXX-XXXX format

### APPOINTMENT Table
```sql
CREATE TABLE APPOINTMENT (
  ID INTEGER PRIMARY KEY AUTOINCREMENT,
  CUSTOMER_ID INTEGER NOT NULL,
  BRANCH_ID INTEGER NOT NULL,
  APPOINTMENT_DATE TEXT NOT NULL,
  APPOINTMENT_TIME TEXT NOT NULL,
  PURPOSE TEXT,
  STATUS TEXT DEFAULT 'SCHEDULED',
  CREATED_AT DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (CUSTOMER_ID) REFERENCES CUSTOMER(ID),
  FOREIGN KEY (BRANCH_ID) REFERENCES BRANCH(ID)
);
```

## 🔍 Example Usage

### Search for a Customer
```bash
curl "http://localhost:3000/api/customers/search?name=maria"

# Response:
{
  "count": 1,
  "customers": [
    {
      "ID": 2,
      "NAME": "Maria Garcia",
      "PHONE": "(212) 555-0102",
      "BRANCH_ID": 1,
      "TITLE": "Main Downtown Branch",
      "ADDRESS": "123 Financial Plaza, New York, NY 10001"
    }
  ]
}
```

### Book an Appointment
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": 2,
    "branchId": 1,
    "appointmentDate": "2026-12-20",
    "appointmentTime": "14:00",
    "purpose": "Account inquiry"
  }'

# Response:
{
  "id": 1,
  "customerId": 2,
  "branchId": 1,
  "appointmentDate": "2026-12-20",
  "appointmentTime": "14:00",
  "purpose": "Account inquiry",
  "status": "SCHEDULED",
  "createdAt": "2026-12-14T14:18:55.123Z"
}
```

### View Customer Appointments
```bash
curl http://localhost:3000/api/customers/2

# Response includes:
{
  "customer": { ... },
  "appointments": [
    {
      "ID": 1,
      "APPOINTMENT_DATE": "2026-12-20",
      "APPOINTMENT_TIME": "14:00",
      "PURPOSE": "Account inquiry",
      "STATUS": "SCHEDULED",
      "CREATED_AT": "2026-12-14T14:18:55.123Z"
    }
  ]
}
```

## 📁 Project Structure

```
/workspaces/codespaces-blank/
├── bank.db                    # SQLite database (populated with schema & data)
├── server.js                  # Express backend server
├── package.json               # Node.js dependencies
├── populate_bank.sql          # SQL population script
├── public/
│   └── index.html            # Interactive frontend app
├── README_APPOINTMENT.md      # This file
└── [other documentation files]
```

## 🛠️ Development

### Running Tests

Test customer search:
```bash
curl "http://localhost:3000/api/customers/search?name=james"
```

Test health check:
```bash
curl http://localhost:3000/api/health
```

### Database Management

**View all customers:**
```bash
sqlite3 bank.db "SELECT ID, NAME, PHONE, BRANCH_ID FROM CUSTOMER LIMIT 10;"
```

**View all branches:**
```bash
sqlite3 bank.db "SELECT ID, TITLE FROM BRANCH;"
```

**View appointments:**
```bash
sqlite3 bank.db "SELECT ID, CUSTOMER_ID, APPOINTMENT_DATE, APPOINTMENT_TIME, STATUS FROM APPOINTMENT;"
```

**Clear appointments:**
```bash
sqlite3 bank.db "DELETE FROM APPOINTMENT;"
```

## 🎯 Features Implemented

✓ **Database Layer**
- SQLite3 with schema and 150+ rows of data
- Proper foreign key constraints
- Indexes for performance

✓ **Backend API**
- RESTful endpoints for all operations
- Error handling and validation
- CORS enabled for cross-origin requests
- Promise-based database queries

✓ **Frontend UI**
- Beautiful, responsive design
- 3-step booking wizard with progress indicator
- Real-time customer search
- Form validation
- Success/error alerts
- Mobile-friendly layout

✓ **User Experience**
- Intuitive flow from search to confirmation
- Clear visual feedback
- Accessible date/time selection
- Detailed appointment confirmation
- Error messages guide users

## 📝 API Response Codes

- **200 OK**: Successful GET request
- **201 Created**: Successful POST request (appointment created)
- **400 Bad Request**: Missing or invalid parameters
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server error

## 🔐 Security Considerations

- SQL injection prevented with parameterized queries
- Input validation on all endpoints
- CORS configured for security
- Error messages don't leak sensitive info

## 🚀 Deployment

To deploy this application:

1. Set PORT environment variable:
   ```bash
   PORT=8080 npm start
   ```

2. Database persists in `bank.db` file - backup before deployment

3. For production, consider:
   - Using environment variables for configuration
   - Adding authentication
   - Implementing rate limiting
   - Adding logging
   - Using a reverse proxy (nginx)

## 📞 Support

If you encounter issues:

1. Check server is running: `curl http://localhost:3000/api/health`
2. Verify database: `sqlite3 bank.db ".tables"`
3. Check browser console for frontend errors
4. Check server logs for backend errors

## 📄 License

MIT

## 🎉 Next Steps

Possible enhancements:
- Add customer authentication (login/password)
- Email notifications for appointments
- SMS reminders
- Appointment cancellation by customer
- Admin dashboard for branch managers
- Appointment history and analytics
- Payment processing for special services
- Multi-language support
