// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }

    // Notification Button
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            // Add notification logic here
            console.log('Notifications clicked');
        });
    }

    // Profile Button
    const profileBtn = document.querySelector('.profile-btn');
    if (profileBtn) {
        profileBtn.addEventListener('click', function() {
            // Add profile dropdown logic here
            console.log('Profile clicked');
        });
    }

    // Chart Filter
    const chartSelect = document.querySelector('.chart-card select');
    if (chartSelect) {
        chartSelect.addEventListener('change', function() {
            // Add chart update logic here
            console.log('Chart filter changed:', this.value);
        });
    }

    // Table Row Hover Effect
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('click', function() {
            // Add row click logic here
            console.log('Row clicked');
        });
    });

    // Sidebar Navigation Active State
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Real-time Data Simulation (Demo)
    function updateStats() {
        const stats = document.querySelectorAll('.stat-value');
        stats.forEach(stat => {
            const currentValue = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
            const change = Math.floor(Math.random() * 100) - 50;
            const newValue = currentValue + change;
            
            if (!isNaN(newValue)) {
                // Format based on context
                if (stat.textContent.includes('$')) {
                    stat.textContent = '$' + newValue.toLocaleString();
                } else {
                    stat.textContent = newValue.toLocaleString();
                }
            }
        });
    }

    // Uncomment to enable auto-updating stats
    // setInterval(updateStats, 30000);

    console.log('📊 Dashboard Loaded');
});
