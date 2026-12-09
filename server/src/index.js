import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import mongoose from 'mongoose'
import { Order, Product, User } from './models.js'

const app = express()
const port = Number(process.env.PORT) || 4000
const jwtSecret = process.env.JWT_SECRET

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '20kb' }))

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ error: 'Sign in to continue.' })
  try { req.userId = jwt.verify(token, jwtSecret).sub; next() }
  catch { return res.status(401).json({ error: 'Your session is invalid or expired.' }) }
}
const issueToken = (user) => jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: '2h' })

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.get('/api/products', asyncRoute(async (_req, res) => {
  const { category, q, sort } = _req.query
  const filter = {}
  if (['Cleanse', 'Treat', 'Moisturise'].includes(category)) filter.category = category
  if (typeof q === 'string' && q.trim()) filter.$or = [{ name: new RegExp(escapeRegex(q.trim()), 'i') }, { category: new RegExp(escapeRegex(q.trim()), 'i') }]
  const order = sort === 'price-low' ? { price: 1 } : sort === 'price-high' ? { price: -1 } : { createdAt: -1 }
  res.json(await Product.find(filter).sort(order).lean())
}))
function escapeRegex(value) { return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') }

app.post('/api/auth/register', asyncRoute(async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  const password = typeof req.body.password === 'string' ? req.body.password : ''
  if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 10) return res.status(400).json({ error: 'Enter a valid email and a password of at least 10 characters.' })
  if (await User.exists({ email })) return res.status(409).json({ error: 'An account with that email already exists.' })
  const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 12) })
  res.status(201).json({ token: issueToken(user), user: { id: user.id, email: user.email } })
}))

app.post('/api/auth/login', asyncRoute(async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : ''
  const password = typeof req.body.password === 'string' ? req.body.password : ''
  const user = await User.findOne({ email }).select('+passwordHash')
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) return res.status(401).json({ error: 'Email or password is incorrect.' })
  res.json({ token: issueToken(user), user: { id: user.id, email: user.email } })
}))

app.get('/api/cart', requireAuth, asyncRoute(async (req, res) => {
  const user = await User.findById(req.userId).populate('cart.product', 'name price size image')
  if (!user) return res.status(401).json({ error: 'Account not found.' })
  res.json(user.cart)
}))
app.put('/api/cart', requireAuth, asyncRoute(async (req, res) => {
  const input = req.body.items
  if (!Array.isArray(input) || input.length > 100 || input.some((item) => !mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 50)) return res.status(400).json({ error: 'Cart items are not valid.' })
  const user = await User.findByIdAndUpdate(req.userId, { cart: input.map((item) => ({ product: item.productId, quantity: item.quantity })) }, { new: true }).populate('cart.product', 'name price size image')
  if (!user) return res.status(401).json({ error: 'Account not found.' })
  res.json(user.cart)
}))

app.get('/api/orders', requireAuth, asyncRoute(async (req, res) => {
  res.json(await Order.find({ user: req.userId }).sort({ createdAt: -1 }).lean())
}))
app.post('/api/orders', requireAuth, asyncRoute(async (req, res) => {
  const user = await User.findById(req.userId).populate('cart.product', 'name price')
  if (!user) return res.status(401).json({ error: 'Account not found.' })
  if (!user.cart.length || user.cart.some((line) => !line.product)) return res.status(400).json({ error: 'Your cart is empty or contains an unavailable item.' })
  const items = user.cart.map((line) => ({ product: line.product.id, name: line.product.name, unitPrice: line.product.price, quantity: line.quantity }))
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const order = await Order.create({ user: user.id, items, subtotal, status: 'pending' })
  user.cart = []
  await user.save()
  res.status(201).json(order)
}))

app.use((error, _req, res, _next) => {
  if (error?.code === 11000) return res.status(409).json({ error: 'That value is already in use.' })
  console.error(error)
  res.status(500).json({ error: 'Something went wrong. Please try again.' })
})

if (!jwtSecret) throw new Error('JWT_SECRET is required. Copy .env.example to .env and set a secret.')
await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lumi')
app.listen(port, () => console.log(`LUMI API listening on http://localhost:${port}`))
