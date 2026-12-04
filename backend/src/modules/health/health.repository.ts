import { pool } from '../../config/database.js'

export async function pingDatabase(): Promise<void> {
  await pool.query('SELECT 1')
}
