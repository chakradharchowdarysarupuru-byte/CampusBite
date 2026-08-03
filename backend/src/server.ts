import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import productRoutes from './routes/productRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import settingsRoutes from './routes/settingsRoutes.js'

dotenv.config()
connectDB()
const app = express()

const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/settings', settingsRoutes)

// Test route

// Test route
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'CampusBite Backend API is running 🚀',
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CampusBite Server running on port ${PORT}`)
})