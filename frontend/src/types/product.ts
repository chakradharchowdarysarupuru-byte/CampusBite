export type Category =
  | 'All'
  | 'Snacks'
  | 'Drinks'
  | 'Meals'
  | 'Quick Bites'

export type Product = {
  _id: string
  name: string
  description: string
  price: number
  category: Exclude<Category, 'All'>
  emoji: string
  rating: number
  time: string
  available: boolean
  popular?: boolean
  stock: number
}

export type CartItem = Product & {
  quantity: number
}