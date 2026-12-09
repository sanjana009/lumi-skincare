import type { Product } from '../types'

// A small typed catalogue keeps product details in one place for cards, search and product pages.
export const products: Product[] = [
  { id: 'soft-wash', name: 'Soft Wash', category: 'Cleanse', price: 28, size: '150 ml', description: 'A daily cleanser for a comfortable finish.', image: '/media/products/soft-wash.jpg', tone: 'sand' },
  { id: 'daylight-serum', name: 'Daylight Serum', category: 'Treat', price: 42, size: '30 ml', description: 'A lightweight serum for a simple morning or evening routine.', image: '/media/products/daylight-serum.jpg', tone: 'rose' },
  { id: 'cloud-cream', name: 'Cloud Cream', category: 'Moisturise', price: 36, size: '50 ml', description: 'A face cream with a comfortable finish for daily use.', image: '/media/products/cloud-cream.jpg', tone: 'moss' },
  { id: 'still-oil', name: 'Still Face Oil', category: 'Treat', price: 48, size: '30 ml', description: 'A face oil to finish an evening routine.', image: '/media/products/still-oil.jpg', tone: 'clay' },
]
