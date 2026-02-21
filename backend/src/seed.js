const fs = require('fs')
const path = require('path')
const db = require('./db')

async function run() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'seed.sql'), 'utf8')
    console.log('Running seed.sql...')
    await db.query(sql)
    console.log('Seed applied')
  } catch (err) {
    console.error('Seeding failed', err.stack || err)
    process.exit(1)
  } finally {
    process.exit(0)
  }
}

run()
