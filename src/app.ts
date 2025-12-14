// Creation and configuration of the Express APP
import express, { type Request, type Response, type NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'

const app = express()

// Security middleware
app.use(helmet())

// Body parsing middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// CORS
app.use(cors())

// Route configuration
import usersRoutes from './routes/users.routes.js'
app.use('/api/users', usersRoutes)

// 404 handler
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404).json({
    message: 'Not found'
  })
})

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ message: err.message })
})

export default app