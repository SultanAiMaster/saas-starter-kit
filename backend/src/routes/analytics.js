const express = require('express');
const router = express.Router();

// Mock analytics data
const analyticsData = {
    overview: {
        pageViews: 125678,
        uniqueVisitors: 45678,
        bounceRate: 35.2,
        avgSessionDuration: '4m 32s'
    },
    traffic: {
        sources: [
            { source: 'Organic Search', percentage: 45, visitors: 20505 },
            { source: 'Direct', percentage: 25, visitors: 11419 },
            { source: 'Social Media', percentage: 18, visitors: 8222 },
            { source: 'Referral', percentage: 8, visitors: 3654 },
            { source: 'Email', percentage: 4, visitors: 1827 }
        ],
        countries: [
            { country: 'United States', visitors: 35000, percentage: 30 },
            { country: 'India', visitors: 25000, percentage: 22 },
            { country: 'United Kingdom', visitors: 15000, percentage: 13 },
            { country: 'Germany', visitors: 10000, percentage: 9 },
            { country: 'Canada', visitors: 8000, percentage: 7 }
        ]
    },
    devices: {
        desktop: 55,
        mobile: 38,
        tablet: 7
    },
    topPages: [
        { page: '/', views: 45000 },
        { page: '/pricing', views: 28000 },
        { page: '/features', views: 22000 },
        { page: '/dashboard', views: 18000 },
        { page: '/contact', views: 12000 }
    ],
    trends: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        pageViews: [15000, 18000, 22000, 25000, 28000, 32000],
        uniqueVisitors: [5000, 6000, 7500, 8500, 9500, 11000]
    }
};

// Get overview
router.get('/overview', (req, res) => {
    res.json({
        success: true,
        overview: analyticsData.overview
    });
});

// Get traffic sources
router.get('/traffic', (req, res) => {
    res.json({
        success: true,
        traffic: analyticsData.traffic
    });
});

// Get device stats
router.get('/devices', (req, res) => {
    res.json({
        success: true,
        devices: analyticsData.devices
    });
});

// Get top pages
router.get('/pages', (req, res) => {
    res.json({
        success: true,
        pages: analyticsData.topPages
    });
});

// Get trends
router.get('/trends', (req, res) => {
    res.json({
        success: true,
        trends: analyticsData.trends
    });
});

// Get full analytics
router.get('/', (req, res) => {
    res.json({
        success: true,
        data: analyticsData
    });
});

module.exports = router;
