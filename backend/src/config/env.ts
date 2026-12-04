import 'dotenv/config'

function toPositiveNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback
}

export const env = {
  port: toPositiveNumber(process.env.PORT, 4000),
  db: {
    host: process.env.DB_HOST ?? 'localhost',
    port: toPositiveNumber(process.env.DB_PORT, 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
} as const
