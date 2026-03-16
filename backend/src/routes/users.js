const express = require('express');
const router = express.Router();

// Mock user data
const mockUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin', createdAt: '2026-01-15' },
    { id: 2, name: 'Sarah Kim', email: 'sarah@example.com', role: 'user', createdAt: '2026-02-01' },
    { id: 3, name: 'Alex Martinez', email: 'alex@example.com', role: 'user', createdAt: '2026-02-15' },
    { id: 4, name: 'Emma Wilson', email: 'emma@example.com', role: 'user', createdAt: '2026-03-01' },
    { id: 5, name: 'Michael Brown', email: 'michael@example.com', role: 'user', createdAt: '2026-03-10' }
];

// Get all users
router.get('/', (req, res) => {
    res.json({
        success: true,
        users: mockUsers,
        total: mockUsers.length
    });
});

// Get user by ID
router.get('/:id', (req, res) => {
    const user = mockUsers.find(u => u.id === parseInt(req.params.id));
    
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    
    res.json({ success: true, user });
});

// Create user
router.post('/', (req, res) => {
    const newUser = {
        id: mockUsers.length + 1,
        ...req.body,
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    mockUsers.push(newUser);
    
    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: newUser
    });
});

// Update user
router.put('/:id', (req, res) => {
    const index = mockUsers.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }
    
    mockUsers[index] = { ...mockUsers[index], ...req.body };
    
    res.json({
        success: true,
        message: 'User updated successfully',
        user: mockUsers[index]
    });
});

// Delete user
router.delete('/:id', (req, res) => {
    const index = mockUsers.findIndex(u => u.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ message: 'User not found' });
    }
    
    mockUsers.splice(index, 1);
    
    res.json({
        success: true,
        message: 'User deleted successfully'
    });
});

module.exports = router;
