import type { HealthStatus } from '../../types/health.js'
import { pingDatabase } from './health.repository.js'

export function getServerHealth(): HealthStatus {
  return {
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  }
}

export async function getDatabaseHealth(): Promise<HealthStatus> {
  await pingDatabase()

  return {
    status: 'ok',
    message: 'Database connection is working',
    timestamp: new Date().toISOString(),
  }
}
