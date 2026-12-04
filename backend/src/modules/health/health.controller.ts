import type { Request, Response } from 'express'
import type { HealthStatus } from '../../types/health.js'
import { getDatabaseHealth, getServerHealth } from './health.service.js'

export function handleServerHealth(_req: Request, res: Response): void {
  res.json(getServerHealth())
}

export async function handleDatabaseHealth(
  _req: Request,
  res: Response,
): Promise<void> {
  try {
    res.json(await getDatabaseHealth())
  } catch (error) {
    console.error(
      'Database health check failed:',
      error instanceof Error ? error.message : error,
    )

    const response: HealthStatus = {
      status: 'error',
      message: 'Database connection failed',
      timestamp: new Date().toISOString(),
    }

    res.status(503).json(response)
  }
}
