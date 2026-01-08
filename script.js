// Sample cart data
const cartData = [
    { id: 1, name: 'Wireless Headphones', price: 79.99, image: 'https://via.placeholder.com/100?text=Headphones', quantity: 1, liked: false },
    { id: 2, name: 'Smart Watch', price: 199.99, image: 'https://via.placeholder.com/100?text=Watch', quantity: 2, liked: false },
    { id: 3, name: 'Laptop Stand', price: 49.99, image: 'https://via.placeholder.com/100?text=Stand', quantity: 1, liked: false },
    { id: 4, name: 'USB-C Cable', price: 19.99, image: 'https://via.placeholder.com/100?text=Cable', quantity: 3, liked: false }
];

// Initialize the cart
let cart = [...cartData];

// Render cart items
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
        updateTotal();
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
                <div class="item-total">Item Total: $${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn minus-btn" data-id="${item.id}">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn plus-btn" data-id="${item.id}">+</button>
                </div>
                <button class="like-btn ${item.liked ? 'liked' : ''}" data-id="${item.id}" aria-label="Like item">
                    ${item.liked ? '❤️' : '🤍'}
                </button>
                <button class="delete-btn" data-id="${item.id}">Delete</button>
            </div>
        </div>
    `).join('');
    
    // Attach event listeners
    attachEventListeners();
    
    // Update total
    updateTotal();
}

// Attach event listeners to all interactive elements
function attachEventListeners() {
    // Quantity increase buttons
    document.querySelectorAll('.plus-btn').forEach(btn => {
        btn.addEventListener('click', handleQuantityIncrease);
    });
    
    // Quantity decrease buttons
    document.querySelectorAll('.minus-btn').forEach(btn => {
        btn.addEventListener('click', handleQuantityDecrease);
    });
    
    // Like buttons
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', handleLike);
    });
    
    // Delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', handleDelete);
    });
}

// Handle quantity increase
function handleQuantityIncrease(event) {
    const itemId = parseInt(event.target.dataset.id);
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.quantity += 1;
        renderCart();
    }
}

// Handle quantity decrease
function handleQuantityDecrease(event) {
    const itemId = parseInt(event.target.dataset.id);
    const item = cart.find(item => item.id === itemId);
    
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        renderCart();
    }
}

// Handle like/unlike
function handleLike(event) {
    const itemId = parseInt(event.target.dataset.id);
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.liked = !item.liked;
        renderCart();
    }
}

// Handle delete item
function handleDelete(event) {
    const itemId = parseInt(event.target.dataset.id);
    
    // Remove item from cart
    cart = cart.filter(item => item.id !== itemId);
    renderCart();
}

// Calculate and update total price
function updateTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalPriceElement = document.getElementById('totalPrice');
    totalPriceElement.textContent = `$${total.toFixed(2)}`;
}

// Initialize the cart when the page loads
document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

