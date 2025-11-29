const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');

// Simple .env parser
const envPath = path.join(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = envContent.split('\n').reduce((acc, line) => {
  const [key, value] = line.split('=');
  if (key && value) {
    acc[key.trim()] = value.trim();
  }
  return acc;
}, {});

const connectionString = envVars.DATABASE_URL;

if (!connectionString) {
  console.error('DATABASE_URL not found in .env');
  process.exit(1);
}

const pool = new Pool({
  connectionString,
  ssl: true,
});

async function seed() {
  const client = await pool.connect();
  try {
    console.log('Creating users table...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        username TEXT NOT NULL,
        role TEXT NOT NULL,
        data TEXT NOT NULL
      );
    `);

    console.log('Clearing existing data...');
    await client.query('DELETE FROM users');

    console.log('Inserting seed data...');
    const users = [
      { username: 'admin', role: 'admin', data: 'FLAG{SQL_INJECTION_MASTER_2025}' },
      { username: 'guest', role: 'user', data: 'Welcome guest user.' },
      { username: 'dosen', role: 'user', data: 'Grade data is restricted.' },
    ];

    for (const user of users) {
      await client.query(
        'INSERT INTO users (username, role, data) VALUES ($1, $2, $3)',
        [user.username, user.role, user.data]
      );
    }

    console.log('Seeding complete!');
  } catch (err) {
    console.error('Error seeding database:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
