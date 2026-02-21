const fs = require('fs')
const path = require('path')
const db = require('./db')

async function run() {
  try {
    const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'schema.sql'), 'utf8')
    console.log('Running schema.sql...')
    await db.query(sql)
    console.log('Schema applied')
  } catch (err) {
    console.error('Migration failed', err.stack || err)
    process.exit(1)
  } finally {
    process.exit(0)
  }
}

run()
