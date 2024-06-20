/**
 * Restaurant Menu Application JavaScript
 * Handles menu display, cart management, and order placement
 */

// API Base URL
const API_BASE = '../backend/api/';

// Application state
const app = {
    tableId: null,
    tableNumber: null,
    cart: [],
    categories: [],
    menuItems: [],
    selectedItem: null,
    settings: {
        taxPercentage: 18,
        currencySymbol: '₹'
    }
};

// DOM Elements
const elements = {
    categoriesContainer: document.getElementById('categoriesContainer'),
    menuGrid: document.getElementById('menuGrid'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),
    cartModal: document.getElementById('cartModal'),
    cartItems: document.getElementById('cartItems'),
    cartItemsContainer: document.getElementById('cartItems'),
    subtotal: document.getElementById('subtotal'),
    tax: document.getElementById('tax'),
    total: document.getElementById('total'),
    tableInfo: document.getElementById('tableInfo'),
    itemModal: document.getElementById('itemModal'),
    itemDetail: document.getElementById('itemDetail'),
    successModal: document.getElementById('successModal'),
    loading: document.getElementById('loading'),
    placeOrderBtn: document.getElementById('placeOrderBtn'),
    specialNotes: document.getElementById('specialNotes')
};

// ========== Initialization ==========

/**
 * Initialize the application
 */
async function init() {
    try {
        showLoading(true);

        // Get table ID from URL or session
        const tableId = getTableIdFromURL() || getTableIdFromSession();
        
        if (!tableId) {
            showError('Unable to determine table number. Please scan the QR code.');
            return;
        }

        app.tableId = tableId;

        // Get table information
        await getTableInfo(tableId);

        // Load categories and menu items
        await loadCategories();
        await loadMenuItems();

        // Setup event listeners
        setupEventListeners();

        showLoading(false);
    } catch (error) {
        showError('Failed to initialize application: ' + error.message);
        showLoading(false);
    }
}

/**
 * Get table ID from URL parameters
 */
function getTableIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get('table') ? parseInt(params.get('table')) : null;
}

/**
 * Get table ID from session storage
 */
function getTableIdFromSession() {
    const stored = sessionStorage.getItem('tableId');
    return stored ? parseInt(stored) : null;
}

/**
 * Store table ID in session
 */
function storeTableIdInSession(tableId) {
    sessionStorage.setItem('tableId', tableId);
}

// ========== API Calls ==========

/**
 * Get table information
 */
async function getTableInfo(tableId) {
    try {
        const response = await fetch(`${API_BASE}tables.php?action=info&id=${tableId}`);
        const data = await response.json();

        if (data.success) {
            app.tableNumber = data.data.table_number;
            storeTableIdInSession(tableId);
            updateTableInfo();
        } else {
            throw new Error(data.error || 'Failed to load table info');
        }
    } catch (error) {
        console.error('Error getting table info:', error);
        throw error;
    }
}

/**
 * Load categories
 */
async function loadCategories() {
    try {
        const response = await fetch(`${API_BASE}menu.php?action=categories`);
        const data = await response.json();

        if (data.success) {
            app.categories = data.data;
            renderCategories();
        } else {
            throw new Error(data.error);
        }
    } catch (error) {
        console.error('Error loading categories:', error);
        throw error;
    }
}

/**
 * Load menu items
 */
async function loadMenuItems() {
    try {
        const response = await fetch(`${API_BASE}menu.php?action=items`);
        const data = await response.json();

        if (data.success) {
            app.menuItems = data.data;
            renderMenuItems(app.menuItems);
        } else {
            throw new Error(data.error);
        }
    } catch (error) {
        console.error('Error loading menu items:', error);
        throw error;
    }
}

/**
 * Get menu item details
 */
async function getMenuItemDetail(itemId) {
    try {
        const response = await fetch(`${API_BASE}menu.php?action=item&id=${itemId}`);
        const data = await response.json();

        if (data.success) {
            return data.data;
        } else {
            throw new Error(data.error);
        }
    } catch (error) {
        console.error('Error getting menu item:', error);
        throw error;
    }
}

/**
 * Place order
 */
async function placeOrder() {
    try {
        if (app.cart.length === 0) {
            showError('Cart is empty');
            return;
        }

        showLoading(true);

        // Prepare order data
        const items = app.cart.map(item => ({
            item_id: item.id,
            quantity: item.quantity,
            price: item.price,
            instructions: item.instructions || ''
        }));

        const orderData = {
            table_id: app.tableId,
            items: items,
            notes: elements.specialNotes.value
        };

        const response = await fetch(`${API_BASE}orders.php?action=create`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (data.success) {
            showOrderSuccess(data.data);
            app.cart = [];
            updateCartUI();
            hideCartModal();
            showLoading(false);
        } else {
            throw new Error(data.error || 'Failed to place order');
        }
    } catch (error) {
        showLoading(false);
        showError('Error placing order: ' + error.message);
    }
}

// ========== UI Rendering ==========

/**
 * Render categories
 */
function renderCategories() {
    elements.categoriesContainer.innerHTML = '<button class="category-btn active" data-category="all">All Items</button>';

    app.categories.forEach(category => {
        const btn = document.createElement('button');
        btn.className = 'category-btn';
        btn.textContent = category.name;
        btn.dataset.category = category.id;
        elements.categoriesContainer.appendChild(btn);
    });

    // Add event listeners to category buttons
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', filterByCategory);
    });
}

/**
 * Render menu items
 */
function renderMenuItems(items) {
    elements.menuGrid.innerHTML = '';

    if (items.length === 0) {
        elements.menuGrid.innerHTML = '<div class="text-center" style="grid-column: 1/-1; padding: 2rem;">No items available</div>';
        return;
    }

    items.forEach(item => {
        const itemCard = createMenuItemCard(item);
        elements.menuGrid.appendChild(itemCard);
    });
}

/**
 * Create menu item card element
 */
function createMenuItemCard(item) {
    const card = document.createElement('div');
    card.className = 'menu-item';

    let emoji = '🍽️';
    if (item.category_id === 1) emoji = '🥗';
    else if (item.category_id === 2) emoji = '🍗';
    else if (item.category_id === 3) emoji = '🥘';
    else if (item.category_id === 4) emoji = '🍰';
    else if (item.category_id === 5) emoji = '🥤';

    const tags = [];
    if (item.is_vegetarian) tags.push('<span class="tag veg">🌱 Veg</span>');
    if (item.is_spicy) tags.push('<span class="tag spicy">🌶️ Spicy</span>');

    card.innerHTML = `
        <div class="item-image">${emoji}</div>
        <div class="item-content">
            <div class="item-header">
                <div class="item-name">${escapeHtml(item.name)}</div>
            </div>
            ${tags.length > 0 ? `<div class="item-tags">${tags.join('')}</div>` : ''}
            <div class="item-description">${escapeHtml(item.description.substring(0, 60) + '...')}</div>
            <div class="item-price">₹${parseFloat(item.price).toFixed(2)}</div>
            <div class="item-footer">
                <button class="btn-view" onclick="viewItemDetail(${item.id})">View</button>
                <button class="btn-add-cart" onclick="quickAddToCart(${item.id}, '${escapeHtml(item.name)}', ${item.price})">Add</button>
            </div>
        </div>
    `;

    return card;
}

/**
 * View item detail in modal
 */
async function viewItemDetail(itemId) {
    try {
        showLoading(true);
        const item = await getMenuItemDetail(itemId);
        app.selectedItem = item;

        let emoji = '🍽️';
        if (item.category_id === 1) emoji = '🥗';
        else if (item.category_id === 2) emoji = '🍗';
        else if (item.category_id === 3) emoji = '🥘';
        else if (item.category_id === 4) emoji = '🍰';
        else if (item.category_id === 5) emoji = '🥤';

        const tags = [];
        if (item.is_vegetarian) tags.push('<span class="tag veg">🌱 Vegetarian</span>');
        if (item.is_spicy) tags.push('<span class="tag spicy">🌶️ Spicy</span>');

        elements.itemDetail.innerHTML = `
            <div class="detail-image">${emoji}</div>
            <div class="detail-header">
                <div class="detail-name">${escapeHtml(item.name)}</div>
                <div class="detail-category">${escapeHtml(item.category_name)}</div>
                ${tags.length > 0 ? `<div class="item-tags">${tags.join('')}</div>` : ''}
            </div>
            <div class="detail-description">${escapeHtml(item.description)}</div>
            <div class="detail-price">₹${parseFloat(item.price).toFixed(2)}</div>
            <div class="quantity-selector">
                <span class="quantity-label">Quantity:</span>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="decreaseQty()">−</button>
                    <input type="number" class="qty-input" id="qtyInput" value="1" min="1" max="99">
                    <button class="qty-btn" onclick="increaseQty()">+</button>
                </div>
            </div>
            <div class="special-instructions-box">
                <label for="itemInstructions">Special Instructions:</label>
                <textarea id="itemInstructions" placeholder="e.g., Extra salt, No onions, etc."></textarea>
            </div>
            <button class="btn btn-primary full-width" onclick="addToCart(${item.id}, '${escapeHtml(item.name)}', ${item.price})">Add to Cart</button>
        `;

        showItemModal();
        showLoading(false);
    } catch (error) {
        showLoading(false);
        showError('Error loading item details: ' + error.message);
    }
}

/**
 * Update cart UI
 */
function updateCartUI() {
    // Update cart count
    elements.cartCount.textContent = app.cart.reduce((sum, item) => sum + item.quantity, 0);

    // Update cart items display
    if (app.cart.length === 0) {
        elements.cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        elements.placeOrderBtn.disabled = true;
    } else {
        elements.cartItemsContainer.innerHTML = '';
        app.cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${escapeHtml(item.name)}</div>
                    <div class="cart-item-price">₹${parseFloat(item.price).toFixed(2)} × ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    <span>₹${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                </div>
            `;
            elements.cartItemsContainer.appendChild(cartItem);
        });
        elements.placeOrderBtn.disabled = false;
    }

    // Update summary
    updateCartSummary();
}

/**
 * Update cart summary (subtotal, tax, total)
 */
function updateCartSummary() {
    const subtotal = app.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const taxAmount = subtotal * (app.settings.taxPercentage / 100);
    const total = subtotal + taxAmount;

    elements.subtotal.textContent = `₹${subtotal.toFixed(2)}`;
    elements.tax.textContent = `₹${taxAmount.toFixed(2)}`;
    elements.total.textContent = `₹${total.toFixed(2)}`;
}

/**
 * Update table info display
 */
function updateTableInfo() {
    if (app.tableNumber) {
        elements.tableInfo.textContent = `Table: ${app.tableNumber}`;
    }
}

/**
 * Show order success modal
 */
function showOrderSuccess(orderData) {
    document.getElementById('orderNumber').textContent = orderData.order_number;
    document.getElementById('orderTotal').textContent = `₹${parseFloat(orderData.total_amount).toFixed(2)}`;
    
    elements.successModal.classList.add('show');
}

// ========== Cart Management ==========

/**
 * Add item to cart from detail view
 */
function addToCart(itemId, itemName, itemPrice) {
    const quantity = parseInt(document.getElementById('qtyInput').value);
    const instructions = document.getElementById('itemInstructions').value;

    addItemToCart(itemId, itemName, itemPrice, quantity, instructions);
    hideItemModal();
}

/**
 * Quick add to cart (without detail view)
 */
function quickAddToCart(itemId, itemName, itemPrice) {
    addItemToCart(itemId, itemName, itemPrice, 1, '');
    showCartModal();
}

/**
 * Add item to cart (internal function)
 */
function addItemToCart(itemId, itemName, itemPrice, quantity, instructions) {
    const existingItem = app.cart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        app.cart.push({
            id: itemId,
            name: itemName,
            price: itemPrice,
            quantity: quantity,
            instructions: instructions
        });
    }

    updateCartUI();
    showNotification(`Added "${itemName}" to cart`);
}

/**
 * Remove item from cart
 */
function removeFromCart(index) {
    const item = app.cart[index];
    app.cart.splice(index, 1);
    updateCartUI();
    showNotification(`Removed "${item.name}" from cart`);
}

/**
 * Increase quantity
 */
function increaseQty() {
    const input = document.getElementById('qtyInput');
    input.value = Math.min(99, parseInt(input.value) + 1);
}

/**
 * Decrease quantity
 */
function decreaseQty() {
    const input = document.getElementById('qtyInput');
    input.value = Math.max(1, parseInt(input.value) - 1);
}

// ========== Modal Management ==========

/**
 * Show cart modal
 */
function showCartModal() {
    elements.cartModal.classList.add('show');
}

/**
 * Hide cart modal
 */
function hideCartModal() {
    elements.cartModal.classList.remove('show');
}

/**
 * Show item detail modal
 */
function showItemModal() {
    elements.itemModal.classList.add('show');
}

/**
 * Hide item detail modal
 */
function hideItemModal() {
    elements.itemModal.classList.remove('show');
}

/**
 * Filter menu items by category
 */
function filterByCategory(e) {
    const categoryId = e.target.dataset.category;

    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // Filter items
    let filteredItems;
    if (categoryId === 'all') {
        filteredItems = app.menuItems;
    } else {
        filteredItems = app.menuItems.filter(item => item.category_id === parseInt(categoryId));
    }

    renderMenuItems(filteredItems);
}

// ========== Event Listeners ==========

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Cart button
    elements.cartBtn.addEventListener('click', showCartModal);

    // Close cart modal
    document.getElementById('closeCartBtn').addEventListener('click', hideCartModal);

    // Close item modal
    document.getElementById('closeItemBtn').addEventListener('click', hideItemModal);

    // Place order button
    elements.placeOrderBtn.addEventListener('click', placeOrder);

    // Continue browsing button
    document.getElementById('continueBrowsingBtn').addEventListener('click', hideCartModal);

    // New order button (after success)
    document.getElementById('newOrderBtn').addEventListener('click', () => {
        elements.successModal.classList.remove('show');
        elements.specialNotes.value = '';
    });

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === elements.cartModal) {
            hideCartModal();
        }
        if (e.target === elements.itemModal) {
            hideItemModal();
        }
        if (e.target === elements.successModal) {
            elements.successModal.classList.remove('show');
        }
    });
}

// ========== Utility Functions ==========

/**
 * Show loading spinner
 */
function showLoading(show) {
    if (show) {
        elements.loading.classList.add('show');
    } else {
        elements.loading.classList.remove('show');
    }
}

/**
 * Show error notification
 */
function showError(message) {
    alert('Error: ' + message);
}

/**
 * Show notification
 */
function showNotification(message) {
    console.log('Notification:', message);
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

document.addEventListener('DOMContentLoaded', init);
