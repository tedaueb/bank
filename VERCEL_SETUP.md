# Vercel Deployment - Setup Checklist

## ✅ Files Created

The following files have been prepared for Vercel deployment:

### 1. **vercel.json** (Auto-configuration)
- Configures how Vercel builds and routes your application
- Sets up routing between static files and API endpoints
- Specifies Node runtime and environment variables

### 2. **.vercelignore** (Deployment optimization)
- Excludes unnecessary files from deployment bundle
- Reduces deployment size and cold-start time
- Excludes node_modules, documentation, database schema files

### 3. **config.js** (Environment detection)
- Automatically detects if running on Vercel
- Provides centralized configuration management
- Ready for external database integration

### 4. **package.json** (Updated)
- Added `build` script for Vercel compatibility
- Maintains existing start and dev scripts

## 🚀 Deployment Instructions

### Quick Deploy (Recommended)

```bash
# 1. Install Vercel CLI globally (one-time)
npm install -g vercel

# 2. From your project directory, run:
vercel

# 3. Follow the prompts:
#    - Connect your GitHub account
#    - Select your project
#    - Confirm settings
#    - Your app goes live!
```

### Alternative: GitHub Integration (Auto-deploy)

1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Select your GitHub repository
4. Click "Import"
5. Confirm settings and deploy

**After this, every push to `main` auto-deploys!**

## ⚠️ Important - Database Considerations

### Current Setup (SQLite)

**Working:** ✓ Read-only operations, demos, local testing

**NOT working on Vercel:** ✗ Data persistence, concurrent requests

**Why:** Vercel's filesystem is ephemeral (temporary) - your SQLite database will be reset on every deployment.

### Recommended Actions

#### Option 1: For Demo/Testing Only
- Deploy as-is for demonstration purposes
- Data will reset on each deployment
- Fine for testing the UI and API

#### Option 2: Production-Grade (Recommended)
Migrate to a managed database:

**A. PostgreSQL (Recommended)**
```bash
npm install pg
# Update server.js to use 'pg' package
```

Then add to Vercel environment:
- `DATABASE_URL` → PostgreSQL connection string
- Get free PostgreSQL from: Vercel Postgres, AWS RDS, or Heroku Postgres

**B. MongoDB**
```bash
npm install mongodb
# Update server.js to use MongoDB client
```

Environment variable:
- `MONGODB_URI` → MongoDB Atlas connection string

**C. Supabase (PostgreSQL hosted)**
- Free tier available
- Built-in PostgreSQL database
- Easy Vercel integration

## 📋 Pre-Deployment Checklist

- [ ] Committed all changes: `git add . && git commit -m "Setup Vercel deployment"`
- [ ] Pushed to GitHub: `git push origin main`
- [ ] Installed Vercel CLI: `npm install -g vercel`
- [ ] Decided on database strategy (SQLite demo vs managed DB)
- [ ] Have GitHub and Vercel accounts ready

## 🌐 After Deployment

Your app will be live at:
- **Main:** `https://<your-project>.vercel.app`
- **API:** `https://<your-project>.vercel.app/api`
- **Health Check:** `https://<your-project>.vercel.app/api/health`

### Custom Domain
1. Go to your Vercel project settings
2. Add custom domain
3. Update DNS records per Vercel instructions

### View Logs
```bash
vercel logs <project-name>
```

### Redeploy Latest
```bash
vercel --prod
```

## 🔍 Troubleshooting

### "Cannot read property 'db' is not defined"
- Likely SQLite issue on Vercel
- Use managed database solution instead

### "Module not found: sqlite3"
- Run `npm install` before deploying
- Or use managed database

### CORS Errors
- Already enabled in server.js
- If needed, update `config.js` CORS settings

### Cold Start Slow
- Normal for Vercel's first request (~1-3s)
- Improves after first request
- Optimize by reducing package size (`.vercelignore` helps)

## 📚 Documentation

- Detailed guide: See `VERCEL_DEPLOYMENT.md`
- Vercel docs: https://vercel.com/docs
- Node.js runtime: https://vercel.com/docs/runtimes/node-js

## 🎯 Next Steps

1. **Immediate:** Deploy the app as-is for testing
2. **Short-term:** Set up custom domain if needed
3. **Medium-term:** Migrate to managed database for production
4. **Long-term:** Add monitoring, caching, CDN optimization

---

**Ready to deploy?** Run `vercel` from your terminal!
