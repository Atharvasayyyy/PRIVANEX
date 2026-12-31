import { Router } from 'express'
import EarlyAccessSignup from '../models/EarlyAccessSignup.js'

const router = Router()
const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

router.post('/', async (request, response, next) => {
  const { name, email, phone = '', workspace, otherProductsUpdates = false } = request.body ?? {}

  if (
    typeof name !== 'string' ||
    !name.trim() ||
    name.trim().length > 120 ||
    typeof email !== 'string' ||
    !validEmail.test(email.trim()) ||
    email.trim().length > 254 ||
    typeof phone !== 'string' ||
    phone.length > 32 ||
    !['chatgpt', 'claude', 'gemini'].includes(workspace) ||
    typeof otherProductsUpdates !== 'boolean'
  ) {
    return response.status(400).json({ message: 'Please check the form details and try again.' })
  }

  try {
    const signup = await EarlyAccessSignup.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      workspace,
      otherProductsUpdates,
    })

    return response.status(201).json({ message: 'Early access request received.', id: signup.id })
  } catch (error) {
    if (error?.code === 11000) {
      return response.status(409).json({ message: 'This email is already on the early access list.' })
    }
    return next(error)
  }
})

export default router
