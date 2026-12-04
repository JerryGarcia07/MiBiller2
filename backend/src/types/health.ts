export interface HealthStatus {
  status: 'ok' | 'error'
  message: string
  timestamp: string
}
