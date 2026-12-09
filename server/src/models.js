import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ['Cleanse', 'Treat', 'Moisturise'], required: true },
  price: { type: Number, min: 0, required: true },
  size: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true },
}, { timestamps: true })

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false },
  cart: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, quantity: { type: Number, min: 1, default: 1 } }],
}, { timestamps: true })

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, name: String, unitPrice: Number, quantity: Number }],
  subtotal: { type: Number, required: true },
  status: { type: String, enum: ['pending'], default: 'pending' },
}, { timestamps: true })

export const Product = mongoose.model('Product', productSchema)
export const User = mongoose.model('User', userSchema)
export const Order = mongoose.model('Order', orderSchema)
