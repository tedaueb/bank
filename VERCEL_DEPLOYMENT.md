# Bank Appointment Booking - Vercel Deployment Guide

This guide explains how to deploy the Bank Appointment Booking application to Vercel.

## Prerequisites

- A Vercel account (free at https://vercel.com)
- A GitHub account with this repository
- Node.js 14+ installed locally

## Deployment Steps

### 1. Push to GitHub

Make sure your code is pushed to GitHub:

```bash
git add .
git commit -m "Prepare app for Vercel deployment"
git push origin main
```

### 2. Deploy to Vercel

You have two options:

#### Option A: Using Vercel CLI (Recommended for first deployment)

```bash
# Install Vercel CLI if not already installed
npm install -g vercel

# Deploy from your project directory
vercel
```

Follow the prompts:
- Select your project
- Confirm deployment settings
- Your app will be live!

#### Option B: Using Vercel Web Dashboard

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Select your GitHub repository
4. Click "Import"
5. Vercel will auto-detect the configuration
6. Click "Deploy"

### 3. Environment Setup

For production use, you may want to add environment variables. Go to your Vercel project settings:

1. Navigate to Settings → Environment Variables
2. Add any configuration needed (optional for this basic setup)

## Important Considerations

### Database

The current app uses SQLite (`bank.db`), which works for local development but has limitations on Vercel:

- **Vercel's filesystem is ephemeral** - any changes to `bank.db` will be lost between deployments
- **Multiple instances cannot share the SQLite database**

**For production, consider:**

1. **Recommended: Use a managed database service**
   - PostgreSQL (Vercel Postgres, AWS RDS, etc.)
   - MongoDB (Atlas, etc.)
   - Any cloud database your prefer

2. **Or use Vercel's recommended approach:**
   - Connect to Vercel Postgres (free tier available)
   - Update the app to use the database driver

**To migrate to PostgreSQL:**
1. Update `server.js` to use `pg` package instead of `sqlite3`
2. Update all database queries to PostgreSQL syntax
3. Add database connection string to Vercel Environment Variables

### Current Limitations

With the current SQLite setup:
- ✓ Works fine for read-only or demo purposes
- ✓ Works with single-instance deployments
- ✗ Data persists only until the next deployment
- ✗ Cannot handle concurrent requests reliably

## Configuration Files

- **vercel.json** - Vercel deployment configuration
- **.vercelignore** - Files to exclude from deployment
- **package.json** - Updated with build script

## Project URLs

After deployment:
- **Main site:** `https://your-project.vercel.app`
- **API base:** `https://your-project.vercel.app/api`
- **Health check:** `https://your-project.vercel.app/api/health`

## Troubleshooting

### "Cannot find module 'sqlite3'"

This is expected if you haven't installed dependencies. Run locally:
```bash
npm install
```

Then deploy again.

### Database changes not persisting

This is expected behavior with SQLite on Vercel. Consider migrating to a cloud database as described above.

### CORS errors

If you encounter CORS issues, the app already has CORS enabled. If you need stricter settings, update `server.js` line:

```javascript
app.use(cors());
```

To:

```javascript
app.use(cors({
  origin: ['https://your-domain.com'],
  credentials: true
}));
```

## Local Development

```bash
npm install
npm run dev
```

The app will run on `http://localhost:3000`

## Next Steps

1. Deploy the app to Vercel using the steps above
2. For production, migrate the database to a managed service
3. Set up custom domain (optional)
4. Configure environment variables as needed

## Support

For Vercel-specific issues, see: https://vercel.com/docs
For this app's API documentation, check the main README.md
