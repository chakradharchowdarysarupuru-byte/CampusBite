import express from 'express'
import Order from '../models/Order.js'
import Product from '../models/Product.js'

const router = express.Router()

router.post('/', async (req, res) => {
  try {
    const { items } = req.body

    // Check whether cart contains items
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty',
      })
    }

    const orderItems = []
    let totalAmount = 0

    // Validate every product
    for (const item of items) {
      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found',
        })
      }

      if (!product.available) {
        return res.status(400).json({
          success: false,
          message: `${product.name} is currently unavailable`,
        })
      }

      if (
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          success: false,
          message: `Invalid quantity for ${product.name}`,
        })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Not enough stock for ${product.name}`,
        })
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      })

      totalAmount += product.price * item.quantity
    }

    // Generate pickup code
    const pickupCode =
      `CB-${Date.now().toString().slice(-6)}`

    // Create order
    const order = await Order.create({
      items: orderItems,
      totalAmount,
      status: 'Pending',
      paymentStatus: 'Pending',
      pickupCode,
    })

    // Reduce product stock
    for (const item of items) {
      const product = await Product.findById(item.productId)

      if (!product) {
        continue
      }

      product.stock -= item.quantity

      // Automatically mark product sold out
      if (product.stock <= 0) {
        product.stock = 0
        product.available = false
      }

      await product.save()
    }

    // Send successful response
    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order,
    })
  } catch (error) {
    console.error('Error creating order:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to create order',
    })
  }
})
router.get('/', async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    })
  } catch (error) {
    console.error('Error fetching orders:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders',
    })
  }
})

router.get('/:pickupCode', async (req, res) => {
  try {
    const { pickupCode } = req.params

    const order = await Order.findOne({ pickupCode })

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      order,
    })
  } catch (error) {
    console.error('Error fetching order:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to fetch order',
    })
  }
})

router.patch('/:pickupCode/status', async (req, res) => {
  try {
    const { pickupCode } = req.params
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Preparing',
      'Ready for Pickup',
      'Completed',
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order status',
      })
    }

    const order = await Order.findOneAndUpdate(
      { pickupCode },
      { status },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated successfully',
      order,
    })
  } catch (error) {
    console.error('Error updating order status:', error)

    res.status(500).json({
      success: false,
      message: 'Failed to update order status',
    })
  }
})

// Dashboard Statistics
router.get('/dashboard/stats', async (_req, res) => {
  try {
    const orders = await Order.find()
    const products = await Product.find()

    const totalOrders = orders.length

    const totalRevenue = orders.reduce(
      (sum, order) => sum + order.totalAmount,
      0
    )

    const pendingOrders = orders.filter(
      (order) => order.status === 'Pending'
    ).length

    const totalProducts = products.length

    res.json({
      success: true,
      stats: {
        totalOrders,
        totalRevenue,
        pendingOrders,
        totalProducts,
      },
    })
  } catch (error) {
    console.error(error)

    res.status(500).json({
      success: false,
      message: 'Failed to load dashboard statistics',
    })
  }
})

export default router