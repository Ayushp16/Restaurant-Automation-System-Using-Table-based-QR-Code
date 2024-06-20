/**
 * Restaurant Admin Panel JavaScript
 * Handles dashboard functionality and admin operations
 */

const API_BASE = '../api/';

// Application state
const admin = {
    currentSection: 'dashboard',
    allOrders: [],
    allTables: [],
    settings: {}
};

// DOM Elements
const elements = {
    sections: document.querySelectorAll('.section'),
    navItems: document.querySelectorAll('.nav-item'),
    pageTitle: document.getElementById('pageTitle'),
    dashboardSection: document.getElementById('dashboard-section'),
    ordersSection: document.getElementById('orders-section'),
    menuSection: document.getElementById('menu-section'),
    tablesSection: document.getElementById('tables-section'),
    settingsSection: document.getElementById('settings-section')
};

// ========== Initialization ==========

/**
 * Initialize admin panel
 */
async function initAdmin() {
    try {
        setupEventListeners();
        await loadDashboardData();
        showSection('dashboard');
    } catch (error) {
        console.error('Error initializing admin panel:', error);
    }
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        if (!item.classList.contains('logout-btn')) {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.currentTarget.dataset.section;
                showSection(section);
            });
        }
    });

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const status = e.target.dataset.status;
            loadOrders(status);
        });
    });

    // Add item button
    if (document.getElementById('addItemBtn')) {
        document.getElementById('addItemBtn').addEventListener('click', openAddItemModal);
    }

    // Generate QR codes button
    if (document.getElementById('generateQRBtn')) {
        document.getElementById('generateQRBtn').addEventListener('click', generateQRCodes);
    }

    // Save settings button
    if (document.getElementById('saveSettingsBtn')) {
        document.getElementById('saveSettingsBtn').addEventListener('click', saveSettings);
    }

    // Modal close buttons
    document.getElementById('closeOrderModal').addEventListener('click', () => {
        document.getElementById('orderDetailModal').classList.remove('show');
    });

    document.getElementById('closeQRModal').addEventListener('click', () => {
        document.getElementById('qrModal').classList.remove('show');
    });
}

// ========== Section Navigation ==========

/**
 * Show specific section
 */
function showSection(sectionName) {
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === sectionName) {
            item.classList.add('active');
        }
    });

    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const section = document.getElementById(`${sectionName}-section`);
    if (section) {
        section.classList.add('active');
        document.getElementById('pageTitle').textContent = 
            sectionName.charAt(0).toUpperCase() + sectionName.slice(1);

        // Load data based on section
        switch (sectionName) {
            case 'orders':
                loadOrders();
                break;
            case 'menu':
                loadMenuItems();
                break;
            case 'tables':
                loadTables();
                break;
            case 'settings':
                loadSettings();
                break;
        }
    }

    admin.currentSection = sectionName;
}

// ========== Dashboard ==========

/**
 * Load dashboard data
 */
async function loadDashboardData() {
    try {
        const response = await fetch(`${API_BASE}admin.php?action=dashboard`);
        const data = await response.json();

        if (data.success) {
            const dashData = data.data;
            document.getElementById('totalOrders').textContent = dashData.total_orders;
            document.getElementById('totalRevenue').textContent = `₹${parseFloat(dashData.total_revenue).toFixed(2)}`;
            document.getElementById('pendingOrders').textContent = dashData.pending_orders;
            document.getElementById('availableTables').textContent = dashData.table_status.available || 0;

            // Load recent orders
            await loadRecentOrders();

            // Load table status
            await loadTableStatus();
        }
    } catch (error) {
        console.error('Error loading dashboard:', error);
    }
}

/**
 * Load recent orders
 */
async function loadRecentOrders() {
    try {
        const response = await fetch(`${API_BASE}admin.php?action=all_orders`);
        const data = await response.json();

        if (data.success) {
            admin.allOrders = data.data;
            const recentOrders = data.data.slice(0, 5);
            const container = document.getElementById('recentOrdersContainer');
            
            if (recentOrders.length === 0) {
                container.innerHTML = '<p class="text-center">No orders yet</p>';
                return;
            }

            container.innerHTML = recentOrders.map(order => `
                <div class="order-item" onclick="viewOrderDetail(${order.id})">
                    <div class="order-left">
                        <div class="order-number">${escapeHtml(order.order_number)}</div>
                        <div class="order-table">Table ${order.table_number}</div>
                    </div>
                    <div class="order-right">
                        <div class="order-amount">₹${parseFloat(order.total_amount).toFixed(2)}</div>
                        <div class="order-status status-${order.status}">${capitalizeFirst(order.status)}</div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading recent orders:', error);
    }
}

/**
 * Load table status
 */
async function loadTableStatus() {
    try {
        const response = await fetch(`${API_BASE}tables.php?action=all`);
        const data = await response.json();

        if (data.success) {
            admin.allTables = data.data;
            const container = document.getElementById('tableStatusContainer');
            
            container.innerHTML = data.data.map(table => `
                <div class="table-card ${table.status}">
                    <div class="table-number">🪑 ${table.table_number}</div>
                    <div class="table-capacity">Capacity: ${table.capacity}</div>
                    <span class="table-status-badge status-${table.status}-badge">${capitalizeFirst(table.status)}</span>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading table status:', error);
    }
}

// ========== Orders Management ==========

/**
 * Load orders
 */
async function loadOrders(status = '') {
    try {
        const url = status ? `${API_BASE}admin.php?action=all_orders&status=${status}` : `${API_BASE}admin.php?action=all_orders`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.success) {
            admin.allOrders = data.data;
            const container = document.getElementById('ordersContainer');
            
            if (data.data.length === 0) {
                container.innerHTML = '<p class="text-center">No orders found</p>';
                return;
            }

            container.innerHTML = data.data.map(order => `
                <div class="order-item" onclick="viewOrderDetail(${order.id})">
                    <div class="order-left">
                        <div class="order-number">${escapeHtml(order.order_number)}</div>
                        <div class="order-table">Table ${order.table_number} • ${new Date(order.created_at).toLocaleString()}</div>
                    </div>
                    <div class="order-right">
                        <div class="order-amount">₹${parseFloat(order.total_amount).toFixed(2)}</div>
                        <div class="order-status status-${order.status}">${capitalizeFirst(order.status)}</div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading orders:', error);
    }
}

/**
 * View order detail
 */
async function viewOrderDetail(orderId) {
    try {
        const response = await fetch(`${API_BASE}orders.php?action=detail&id=${orderId}`);
        const data = await response.json();

        if (data.success) {
            const order = data.data;
            const content = document.getElementById('orderDetailContent');
            
            const itemsHTML = order.items.map(item => `
                <div class="order-item-detail">
                    <div>
                        <strong>${escapeHtml(item.name)}</strong><br/>
                        Qty: ${item.quantity}
                    </div>
                    <div>₹${(item.unit_price * item.quantity).toFixed(2)}</div>
                </div>
            `).join('');

            content.innerHTML = `
                <div class="order-detail-header">
                    <div>
                        <h3>${escapeHtml(order.order_number)}</h3>
                        <p>Table ${order.table_number}</p>
                        <p>${new Date(order.created_at).toLocaleString()}</p>
                    </div>
                    <div style="text-align: right;">
                        <div class="order-status status-${order.status}" style="display: inline-block;">
                            ${capitalizeFirst(order.status)}
                        </div>
                    </div>
                </div>

                <div class="order-items-list">
                    <h4>Items:</h4>
                    ${itemsHTML}
                </div>

                <div style="padding: 1rem; background: #f5f5f5; border-radius: 6px;">
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                        <span>Subtotal:</span>
                        <span>₹${parseFloat(order.total_amount * 100 / 118).toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; border-bottom: 1px solid #ddd; padding-bottom: 0.5rem;">
                        <span>Tax (18%):</span>
                        <span>₹${(parseFloat(order.total_amount) - parseFloat(order.total_amount * 100 / 118)).toFixed(2)}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; font-weight: 700; font-size: 1.1rem; color: #ff6b35;">
                        <span>Total:</span>
                        <span>₹${parseFloat(order.total_amount).toFixed(2)}</span>
                    </div>
                </div>

                <div class="status-update-form">
                    <label>Update Status:</label>
                    <select id="statusSelect" onchange="updateOrderStatus(${order.id}, this.value)">
                        <option value="">Select new status...</option>
                        <option value="confirmed" ${order.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
                        <option value="preparing" ${order.status === 'preparing' ? 'selected' : ''}>Preparing</option>
                        <option value="served" ${order.status === 'served' ? 'selected' : ''}>Served</option>
                        <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                        <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                </div>
            `;

            document.getElementById('orderDetailModal').classList.add('show');
        }
    } catch (error) {
        console.error('Error loading order detail:', error);
    }
}

/**
 * Update order status
 */
async function updateOrderStatus(orderId, newStatus) {
    if (!newStatus) return;

    try {
        const response = await fetch(`${API_BASE}orders.php?action=update_status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                order_id: orderId,
                status: newStatus
            })
        });

        const data = await response.json();

        if (data.success) {
            alert('Order status updated successfully');
            document.getElementById('orderDetailModal').classList.remove('show');
            loadDashboardData();
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Error updating order status:', error);
        alert('Error updating status');
    }
}

// ========== Menu Management ==========

/**
 * Load menu items
 */
async function loadMenuItems() {
    try {
        const response = await fetch(`${API_BASE}menu.php?action=items`);
        const data = await response.json();

        if (data.success) {
            const container = document.getElementById('menuContainer');
            
            if (data.data.length === 0) {
                container.innerHTML = '<p class="text-center">No menu items</p>';
                return;
            }

            // Group by category
            const grouped = {};
            data.data.forEach(item => {
                if (!grouped[item.category_name]) {
                    grouped[item.category_name] = [];
                }
                grouped[item.category_name].push(item);
            });

            let html = '';
            for (const [category, items] of Object.entries(grouped)) {
                html += `<h3>${category}</h3>`;
                html += items.map(item => `
                    <div class="menu-item-card">
                        <div class="menu-item-header">🍽️</div>
                        <div class="menu-item-content">
                            <div class="menu-item-name">${escapeHtml(item.name)}</div>
                            <div class="menu-item-category">${escapeHtml(item.description.substring(0, 40))}...</div>
                            <div class="menu-item-price">₹${parseFloat(item.price).toFixed(2)}</div>
                            <div class="menu-item-actions">
                                <button class="edit-btn">Edit</button>
                                <button class="delete-btn" onclick="deleteMenuItem(${item.id})">Delete</button>
                            </div>
                        </div>
                    </div>
                `).join('');
            }

            container.innerHTML = html;
        }
    } catch (error) {
        console.error('Error loading menu items:', error);
    }
}

/**
 * Delete menu item
 */
async function deleteMenuItem(itemId) {
    if (!confirm('Are you sure you want to delete this item?')) return;

    try {
        alert('Delete functionality not yet implemented');
    } catch (error) {
        console.error('Error deleting menu item:', error);
    }
}

// ========== Tables Management ==========

/**
 * Load tables
 */
async function loadTables() {
    try {
        const response = await fetch(`${API_BASE}tables.php?action=all`);
        const data = await response.json();

        if (data.success) {
            admin.allTables = data.data;
            const container = document.getElementById('tablesContainer');
            
            container.innerHTML = data.data.map(table => `
                <div class="table-card ${table.status}">
                    <div class="table-number">🪑 ${table.table_number}</div>
                    <div class="table-capacity">Capacity: ${table.capacity}</div>
                    <span class="table-status-badge status-${table.status}-badge">${capitalizeFirst(table.status)}</span>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading tables:', error);
    }
}

/**
 * Generate QR codes
 */
async function generateQRCodes() {
    try {
        const qrContent = document.getElementById('qrContent');
        qrContent.innerHTML = '<p class="loading">Generating QR codes...</p>';

        // Sample QR generation using qr-server API
        const qrItems = admin.allTables.map(table => {
            const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=http://localhost/restaurant/frontend/index.html?table=${table.id}`;
            return `
                <div class="qr-item">
                    <div class="qr-label">Table ${table.table_number}</div>
                    <div class="qr-code">
                        <img src="${qrUrl}" alt="Table ${table.table_number} QR Code">
                    </div>
                    <div class="qr-actions">
                        <button class="print-btn" onclick="printQRCode(${table.table_number})">Print</button>
                    </div>
                </div>
            `;
        }).join('');

        qrContent.innerHTML = qrItems;
        document.getElementById('qrModal').classList.add('show');
    } catch (error) {
        console.error('Error generating QR codes:', error);
        alert('Error generating QR codes');
    }
}

/**
 * Print QR code
 */
function printQRCode(tableNumber) {
    alert(`Print functionality for Table ${tableNumber} - implement print feature`);
}

// ========== Settings ==========

/**
 * Load settings
 */
async function loadSettings() {
    try {
        const response = await fetch(`${API_BASE}admin.php?action=settings`);
        const data = await response.json();

        if (data.success) {
            admin.settings = data.data;
            document.getElementById('restaurantName').value = data.data.restaurant_name || '';
            document.getElementById('restaurantEmail').value = data.data.restaurant_email || '';
            document.getElementById('restaurantPhone').value = data.data.restaurant_phone || '';
            document.getElementById('taxPercentage').value = data.data.tax_percentage || '18';
        }
    } catch (error) {
        console.error('Error loading settings:', error);
    }
}

/**
 * Save settings
 */
async function saveSettings() {
    alert('Settings save functionality - to be implemented');
}

// ========== Logout ==========

/**
 * Logout user
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        sessionStorage.clear();
        window.location.href = 'login.html';
    }
}

// ========== Utility Functions ==========

/**
 * Capitalize first letter
 */
function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ========== Initialize on Page Load ==========

document.addEventListener('DOMContentLoaded', initAdmin);
