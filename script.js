// State
let cart = [];
let wishlist = [];
let currentRoute = '#home';
let hasSeenExitModal = false;

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    loadCart();

    // Handle Routing
    window.addEventListener('hashchange', handleRoute);
    handleRoute(); // Initial load

    // Welcome Modal Logic
    if (!sessionStorage.getItem('mjk_welcome_seen')) {
        setTimeout(() => {
            document.getElementById('welcome-modal').classList.add('open');
            sessionStorage.setItem('mjk_welcome_seen', 'true');
        }, 1500); // Show after 1.5 seconds
    }

    // Exit Intent Logic
    document.addEventListener('mouseleave', (e) => {
        // If mouse leaves top of window (indicating moving to tabs/address bar)
        if (e.clientY < 10 && !hasSeenExitModal) {
            document.getElementById('exit-modal').classList.add('open');
            hasSeenExitModal = true;
        }
    });
});

function closeWelcomeModal() {
    document.getElementById('welcome-modal').classList.remove('open');
}

function closeExitModal() {
    document.getElementById('exit-modal').classList.remove('open');
}

// --- UI Toggles ---
function toggleMenu() {
    document.getElementById('mobile-nav').classList.toggle('open');
}

function toggleSearch() {
    const overlay = document.getElementById('search-overlay');
    overlay.classList.toggle('open');
    if (overlay.classList.contains('open')) {
        setTimeout(() => document.getElementById('search-input').focus(), 100);
    }
}

function toggleCart() {
    document.getElementById('cart-overlay').classList.toggle('open');
    document.getElementById('cart-sidebar').classList.toggle('open');
    renderCart();
}

function navigateTo(hash) {
    window.location.hash = hash;
}

// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();

    // Auto-open Cart sidebar for merged checkout experience
    const sidebar = document.getElementById('cart-sidebar');
    if (!sidebar.classList.contains('open')) {
        toggleCart();
    } else {
        renderCart();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        renderCart();
    }
}

function updateBadges() {
    const cartCount = cart.reduce((acc, item) => acc + item.qty, 0);
    document.getElementById('cart-badge').innerText = cartCount;
}

function saveCart() {
    localStorage.setItem('mjk_cart', JSON.stringify(cart));
    updateBadges();
}

function loadCart() {
    const saved = localStorage.getItem('mjk_cart');
    if (saved) {
        cart = JSON.parse(saved);
        updateBadges();
    }
}

function getCartTotal() {
    return cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    if (cart.length === 0) {
        container.innerHTML = '<p class="text-center" style="color:var(--text-muted); padding:40px 0;">Your cart is empty.</p>';
        document.getElementById('cart-total-price').innerText = 'Rs. 0';
        return;
    }

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${item.name}</h4>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    document.getElementById('cart-total-price').innerText = formatPrice(getCartTotal());
    lucide.createIcons();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    toggleCart();
    window.location.hash = '#checkout';
}

// --- Routing ---
const routes = {
    '#home': renderHome,
    '#shop': renderShop,
    '#about': renderAbout,
    '#contact': renderContact,
    '#checkout': renderCheckout,
    '#thankyou': renderThankYou,
    '#faq': renderFaq,
    '#privacy': renderPrivacy,
    '#returns': renderReturns
};

function handleRoute() {
    let hash = window.location.hash || '#home';
    const cleanHash = hash.split('?')[0]; // simple query param handling

    const renderer = routes[cleanHash] || renderHome;
    const content = document.getElementById('app-content');

    // Fade out
    content.style.opacity = 0;

    setTimeout(() => {
        content.innerHTML = renderer(hash);
        lucide.createIcons();
        window.scrollTo(0, 0);
        content.style.opacity = 1;
        content.style.transition = 'opacity 0.4s ease';
    }, 200);
}
