import dotenv from 'dotenv'
import connectDB from '../config/db.js'
import Product from '../models/Product.js'

dotenv.config()

const products = [
  {
    name: 'Crispy Samosa',
    description: 'Hot and crispy canteen classic',
    price: 20,
    category: 'Snacks',
    emoji: '🥟',
    rating: 4.8,
    time: '2 min',
    available: true,
    popular: true,
    stock: 50,
  },
  {
    name: 'Veg Sandwich',
    description: 'Fresh vegetables with a toasted finish',
    price: 50,
    category: 'Quick Bites',
    emoji: '🥪',
    rating: 4.7,
    time: '5 min',
    available: true,
    popular: true,
    stock: 30,
  },
  {
    name: 'Cold Coffee',
    description: 'Chilled, creamy and refreshing',
    price: 40,
    category: 'Drinks',
    emoji: '🥤',
    rating: 4.9,
    time: '3 min',
    available: true,
    popular: false,
    stock: 40,
  },
  {
    name: 'Veg Noodles',
    description: 'Hot noodles tossed with vegetables',
    price: 60,
    category: 'Meals',
    emoji: '🍜',
    rating: 4.6,
    time: '8 min',
    available: true,
    popular: false,
    stock: 25,
  },
  {
    name: 'Tea',
    description: 'Fresh hot campus chai',
    price: 15,
    category: 'Drinks',
    emoji: '☕',
    rating: 4.7,
    time: '2 min',
    available: true,
    popular: false,
    stock: 60,
  },
  {
    name: 'Veg Puff',
    description: 'Flaky puff filled with spiced vegetables',
    price: 25,
    category: 'Snacks',
    emoji: '🥐',
    rating: 4.5,
    time: '2 min',
    available: false,
    popular: false,
    stock: 0,
  },
]

const seedProducts = async () => {
  try {
    await connectDB()

    await Product.deleteMany({})
    console.log('🗑️ Old products removed')

    await Product.insertMany(products)
    console.log('✅ CampusBite products seeded successfully')

    process.exit(0)
  } catch (error) {
    console.error('❌ Product seeding failed:', error)
    process.exit(1)
  }
}

seedProducts()