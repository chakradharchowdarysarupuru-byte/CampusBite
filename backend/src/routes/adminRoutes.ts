import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/dashboard", async (_req, res) => {
  try {
    const orders = await Order.find();
    const products = await Product.find().sort({ stock: 1 });

const recentOrders = await Order.find()
  .sort({ createdAt: -1 })
  .limit(5)
  .select("_id pickupCode status totalAmount");

    const totalOrders = orders.length;

    const pendingOrders = orders.filter(
      (order) => order.status === "Pending"
    ).length;

    const completedOrders = orders.filter(
      (order) => order.status === "Completed"
    ).length;

    const totalRevenue = orders.reduce(
  (sum, order) => sum + order.totalAmount,
  0
);

const now = new Date();

const todayRevenue = orders
  .filter((order) => {
    const d = new Date(order.createdAt);
    return d.toDateString() === now.toDateString();
  })
  .reduce((sum, order) => sum + order.totalAmount, 0);

const weekStart = new Date(now);
weekStart.setDate(now.getDate() - now.getDay());

const weeklyRevenue = orders
  .filter((order) => new Date(order.createdAt) >= weekStart)
  .reduce((sum, order) => sum + order.totalAmount, 0);

const monthlyRevenue = orders
  .filter((order) => {
    const d = new Date(order.createdAt);
    return (
      d.getMonth() === now.getMonth() &&
      d.getFullYear() === now.getFullYear()
    );
  })
  .reduce((sum, order) => sum + order.totalAmount, 0);

const yearlyRevenue = orders
  .filter(
    (order) =>
      new Date(order.createdAt).getFullYear() ===
      now.getFullYear()
  )
  .reduce((sum, order) => sum + order.totalAmount, 0);

    const statusCounts = {
  Pending: 0,
  Preparing: 0,
  "Ready for Pickup": 0,
  Completed: 0,
};

orders.forEach((order) => {
  if (statusCounts.hasOwnProperty(order.status)) {
    statusCounts[
      order.status as keyof typeof statusCounts
    ]++;
  }
});

    const averageOrder =
      totalOrders > 0
        ? Math.round(totalRevenue / totalOrders)
        : 0;

    res.json({
  success: true,

  dashboard: {
  totalOrders,
  pendingOrders,
  completedOrders,
  totalRevenue,

  todayRevenue,
  weeklyRevenue,
  monthlyRevenue,
  yearlyRevenue,

  averageOrder,
  totalProducts: products.length,
  preparingOrders: statusCounts.Preparing,
  readyOrders: statusCounts["Ready for Pickup"],
},

  recentOrders,

topProducts: products
  .slice(0, 5)
  .map((product) => ({
    _id: product._id,
    name: product.name,
    price: product.price,
    stock: product.stock,
  })),
});
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to load dashboard",
    });
  }
});

export default router;