const express = require('express');
const router = express.Router();

// Mock dashboard data
const dashboardData = {
    stats: {
        totalUsers: 12345,
        revenue: 45678,
        orders: 1234,
        subscribers: 8901,
        userGrowth: 12.5,
        revenueGrowth: 8.2,
        ordersGrowth: 15.3,
        subscriberGrowth: -2.1
    },
    revenue: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [4000, 6500, 4500, 8000, 5500, 7000, 9000]
    },
    recentOrders: [
        { id: '#ORD-001', customer: 'John Doe', product: 'Pro Plan', amount: 49, status: 'completed', date: 'Mar 15, 2026' },
        { id: '#ORD-002', customer: 'Sarah Kim', product: 'Enterprise Plan', amount: 199, status: 'pending', date: 'Mar 15, 2026' },
        { id: '#ORD-003', customer: 'Alex Martinez', product: 'Basic Plan', amount: 29, status: 'completed', date: 'Mar 14, 2026' },
        { id: '#ORD-004', customer: 'Rahul Johnson', product: 'Pro Plan', amount: 49, status: 'failed', date: 'Mar 14, 2026' }
    ],
    recentActivity: [
        { type: 'user', message: 'New user registered', time: '2 minutes ago' },
        { type: 'order', message: 'New order placed', time: '15 minutes ago' },
        { type: 'payment', message: 'Payment received', time: '1 hour ago' },
        { type: 'subscription', message: 'New subscription', time: '2 hours ago' }
    ]
};

// Get dashboard stats
router.get('/stats', (req, res) => {
    res.json({
        success: true,
        stats: dashboardData.stats
    });
});

// Get revenue data
router.get('/revenue', (req, res) => {
    res.json({
        success: true,
        revenue: dashboardData.revenue
    });
});

// Get recent orders
router.get('/orders', (req, res) => {
    res.json({
        success: true,
        orders: dashboardData.recentOrders
    });
});

// Get recent activity
router.get('/activity', (req, res) => {
    res.json({
        success: true,
        activity: dashboardData.recentActivity
    });
});

// Get full dashboard data
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: dashboardData
    });
});

module.exports = router;
