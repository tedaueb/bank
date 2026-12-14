# 🚀 Quick Start Guide - Bank Appointment Booking

## ✅ Server Status
The Express server is **NOW RUNNING** on port 3000!

## 🌐 Access the Application

### In Codespaces
Click on the **Ports** tab at the bottom of your VS Code and you should see port 3000 listed.
- Click on **Open in Browser** next to port 3000, OR
- Click the globe icon to open in a new tab

### From Command Line
```bash
# If running locally
http://localhost:3000

# If running in Codespaces (auto-forwarded)
https://[your-codespace-url]:3000
```

## 📋 What to Do

1. **Open the booking app** in your browser (see above)
2. **Search for a customer** by typing a name:
   - Try: "James" or "Maria" or "David"
   - Or use full names like "James Anderson"
3. **Select a customer** from the results
4. **Choose appointment date and time**
   - Date must be at least 1 day in the future
   - Times available: 9:00 AM - 4:00 PM
5. **Confirm and book**
   - Review all details
   - Click "Confirm & Book Appointment"
   - Get confirmation with appointment ID

## 🔧 API Endpoints (For Testing)

### Test in Browser or with curl:

**Health Check**
```bash
curl http://localhost:3000/api/health
```

**Search Customers**
```bash
curl "http://localhost:3000/api/customers/search?name=james"
```

**Get All Branches**
```bash
curl http://localhost:3000/api/branches
```

**Get Specific Customer**
```bash
curl http://localhost:3000/api/customers/1
```

## 📊 Sample Customer Names to Try

| Name | Branch | Phone |
|------|--------|-------|
| James Anderson | Main Downtown Branch | (212) 555-0101 |
| Maria Garcia | Main Downtown Branch | (212) 555-0102 |
| David Chen | Main Downtown Branch | (212) 555-0103 |
| Sarah Johnson | Main Downtown Branch | (212) 555-0104 |
| Brandon King | Midtown Office | (212) 555-0201 |
| Caleb Evans | Brooklyn Heights Branch | (718) 555-0301 |
| Oliver Banfield | Westchester Branch | (914) 555-0901 |

(150 total customers available across all 10 branches)

## 🗂️ Database Info

**Database File**: `bank.db`
- Tables: BRANCH (10 rows), CUSTOMER (150 rows), APPOINTMENT (dynamic)
- All data pre-populated and ready to use

## ⚡ Features

✓ **Real-time customer search** - Find by partial name match
✓ **Branch information** - See location and address
✓ **Date/time picker** - Select convenient appointment slot
✓ **Appointment confirmation** - Get confirmation ID immediately
✓ **Responsive design** - Works on desktop and mobile
✓ **Beautiful UI** - Modern gradient theme with smooth animations

## 🛑 Troubleshooting

**Server not running?**
```bash
cd /workspaces/codespaces-blank
npm start
```

**Can't connect?**
- Make sure port 3000 is forwarded in Codespaces
- Check the Ports tab at the bottom of VS Code
- Verify server is running: `curl http://localhost:3000/api/health`

**Customer not found?**
- Database has 150 customers in total
- Try different names or partial matches
- Check exact spelling (e.g., "Maria" not "Maria")

**Time slots not available?**
- Appointment date must be at least 1 day from today
- Available times: 9:00 AM to 4:00 PM (30-minute intervals)

## 📂 Project Files

```
/workspaces/codespaces-blank/
├── bank.db                     # SQLite database (10 branches, 150 customers)
├── server.js                   # Express backend server
├── public/index.html           # Interactive frontend (open this in browser!)
├── package.json                # Node dependencies
├── QUICKSTART.md              # This file
└── README_APPOINTMENT.md       # Full documentation
```

## 📱 Browser Tips

- Use **Ctrl+Shift+I** (Windows/Linux) or **Cmd+Shift+I** (Mac) to open Developer Console
- Check the **Console** tab if you see any errors
- Clear browser cache if styling looks odd
- The app works best in modern browsers (Chrome, Firefox, Safari, Edge)

## 🎯 Next Steps

1. ✅ Open the app in browser
2. ✅ Search for a customer
3. ✅ Book an appointment
4. ✅ Check the success message
5. ✅ Try booking another appointment

---

**Server**: Running ✓
**Database**: Connected ✓
**Ready to Book**: Yes ✓

Enjoy using the Bank Appointment Booking System! 🏦
