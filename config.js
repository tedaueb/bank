/**
 * Vercel Configuration Handler
 * Detects environment (local vs Vercel) and applies appropriate settings
 */

const isVercel = process.env.VERCEL === '1';
const isDevelopment = process.env.NODE_ENV !== 'production';

module.exports = {
  isVercel,
  isDevelopment,
  
  // Database configuration
  database: {
    path: process.env.DATABASE_PATH || './bank.db',
    // For Vercel, consider using an external database via environment variable
    // Example: DATABASE_URL for external Postgres, MongoDB, etc.
    external: process.env.DATABASE_URL || null,
  },

  // Server configuration
  server: {
    port: process.env.PORT || 3000,
    timeout: 30000, // 30 seconds for Vercel's limit
  },

  // CORS configuration - more strict for production
  cors: {
    origin: isDevelopment 
      ? '*' 
      : process.env.CORS_ORIGIN || [
          'https://your-domain.vercel.app',
          'https://your-custom-domain.com'
        ],
    credentials: true,
  },

  // Logging configuration
  logging: {
    verbose: isDevelopment,
  },
};
