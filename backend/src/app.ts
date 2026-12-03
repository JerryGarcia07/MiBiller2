import express from 'express'

const app = express()

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  })
})

export default app
