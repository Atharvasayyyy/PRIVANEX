import crypto from 'node:crypto'
import { Router } from 'express'
import DailyVisit from '../models/DailyVisit.js'

const router = Router()

function indiaDateKey() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())

  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]))
  return `${values.year}-${values.month}-${values.day}`
}

function visitorKey(request) {
  const forwardedFor = request.headers['x-forwarded-for']
  const ip = typeof forwardedFor === 'string'
    ? forwardedFor.split(',')[0].trim()
    : request.socket.remoteAddress || 'unknown'
  const userAgent = request.headers['user-agent'] || 'unknown'

  return crypto.createHash('sha256').update(`${ip}|${userAgent}`).digest('hex')
}

router.post('/', async (request, response, next) => {
  try {
    const date = indiaDateKey()
    const visit = await DailyVisit.findOneAndUpdate(
      { date },
      { $addToSet: { visitors: visitorKey(request) } },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    )

    const count = visit.visitors.length
    console.log(`[Daily visitors] ${date}: ${count}`)
    response.json({ date, visitors: count })
  } catch (error) {
    next(error)
  }
})

export { indiaDateKey }
export default router
