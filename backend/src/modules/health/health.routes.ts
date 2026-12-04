import { Router } from 'express'
import {
  handleDatabaseHealth,
  handleServerHealth,
} from './health.controller.js'

export const healthRouter = Router()

healthRouter.get('/', handleServerHealth)
healthRouter.get('/db', handleDatabaseHealth)
