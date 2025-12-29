// Simple connectivity check for MongoDB Atlas using mongoose
// Loads envs from .env.local
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

// Load .env.local without adding a new dependency if possible
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    if (!line || line.trim().startsWith('#')) continue;
    const idx = line.indexOf('=');
    if (idx > -1) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      if (!(key in process.env)) process.env[key] = val;
    }
  }
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('MONGODB_URI is not set. Check .env.local');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    await mongoose.connection.db.admin().command({ ping: 1 });
    console.log('Pinged your deployment. Successfully connected to MongoDB.');
    process.exit(0);
  } catch (err) {
    console.error('MongoDB connection check failed:\n', err?.message || err);
    process.exit(2);
  } finally {
    try { await mongoose.disconnect(); } catch (_) {}
  }
}

main();
