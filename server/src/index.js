import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import earlyAccessRouter from './routes/earlyAccess.js'
import visitsRouter, { indiaDateKey } from './routes/visits.js'
import DailyVisit from './models/DailyVisit.js'

const app = express()
const port = Number(process.env.PORT || 3001)
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/privanex'

app.disable('x-powered-by')
app.use(express.json({ limit: '10kb' }))
app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' })
})
app.use('/api/early-access', earlyAccessRouter)
app.use('/api/visits', visitsRouter)
app.use((error, _request, response, _next) => {
  if (error?.type === 'entity.parse.failed') {
    return response.status(400).json({ message: 'Request body must be valid JSON.' })
  }
  if (error?.status === 413) {
    return response.status(413).json({ message: 'Request body is too large.' })
  }
  console.error('API request failed:', error)
  response.status(500).json({ message: 'An unexpected server error occurred.' })
})

try {
  await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 })
  const today = await DailyVisit.findOne({ date: indiaDateKey() })
  console.log(`[Daily visitors] ${indiaDateKey()}: ${today?.visitors.length || 0}`)
  app.listen(port, () => {
    console.log(`Privanex API listening at http://127.0.0.1:${port}`)
  })
} catch (error) {
  console.error('Could not connect to MongoDB:', error)
  process.exitCode = 1
}
