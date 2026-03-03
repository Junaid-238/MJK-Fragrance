// --- Render Views ---

function renderHome() {
    return `
        <section class="hero" id="home" style="background-image: url('C:/Users/icz/.gemini/antigravity/brain/9d7ad4a9-f3a2-4484-beb9-e60a95d5cfca/v3_hero_banner_1772431011569.png'); background-size: cover; background-position: center; border-radius: 0 0 50px 50px; margin-bottom: 60px;">
            <div class="hero-content" style="margin-top: 80px;">
                <h1 class="hero-title" style="color: #fff; text-shadow: 0 4px 15px rgba(0,0,0,0.4); text-transform: uppercase; font-size: 3.5rem;">Unveil Your True Aura</h1>
                <p class="hero-subtitle" style="color: #fdfdfd; text-shadow: 0 2px 10px rgba(0,0,0,0.4);">Elevate every moment with notes crafted for the extraordinary.</p>
                <div class="hero-actions" style="margin-top: 30px;">
                    <button class="btn-primary" style="background-color: #fff; color: #222; border-radius: 30px; padding: 15px 45px; font-weight: bold; letter-spacing: 2px; border: none; box-shadow: 0 10px 20px rgba(0,0,0,0.2);" onclick="navigateTo('#shop')">DISCOVER NOW</button>
                </div>
            </div>
        </section>

        <!-- Trending 2024 (Replaces Best Sellers) -->
        <section class="section-padding container">
            <div class="section-header" style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-family: var(--font-sans); font-size: 1rem; letter-spacing: 4px; text-transform: uppercase; font-weight: 600; color: var(--text-color);">TRENDING 2024</h2>
                <div style="width: 100px; height: 1px; background-color: var(--gold); margin: 20px auto;"></div>
                <div class="filter-tabs" style="justify-content: center; border: none; font-size: 0.85rem; margin-top: 20px;">
                    <a href="#shop?category=men" style="color: var(--text-muted); text-decoration: none; text-transform: uppercase; padding: 0 15px; border-right: 1px solid #ccc;">MEN</a>
                    <a href="#shop?category=women" style="color: var(--text-muted); text-decoration: none; text-transform: uppercase; padding: 0 15px; border-right: 1px solid #ccc;">WOMEN</a>
                    <a href="#shop?category=unisex" style="color: var(--text-muted); text-decoration: none; text-transform: uppercase; padding: 0 15px;">UNISEX</a>
                </div>
            </div>
            
            <div class="product-grid" style="grid-template-columns: repeat(4, 1fr); gap: 20px; border-top: 1px solid #eee; padding-top: 40px;">
                ${products.slice(0, 4).map(product => renderProductCard(product)).join('')}
            </div>
            <div class="text-center" style="margin-top: 50px;">
                <button class="btn-secondary" style="border: 1px solid var(--text-color); color: var(--text-color); padding: 12px 30px; letter-spacing: 2px; font-weight: 500; font-family: var(--font-sans);" onclick="navigateTo('#shop')">VIEW ALL</button>
            </div>
        </section>

        <!-- Banner Section 1 -->
        <section style="margin: 60px 0;">
            <div style="width: 100%; max-height: 500px; overflow: hidden; position: relative;">
                <img src="C:/Users/icz/.gemini/antigravity/brain/9d7ad4a9-f3a2-4484-beb9-e60a95d5cfca/v3_middle_banner_1772431315920.png" alt="MJK Fragrance Collection" style="width: 100%; object-fit: cover; object-position: center 20%; display: block;">
                <div style="position: absolute; bottom: 40px; right: 40px; color: #fff; text-align: right; text-shadow: 0 2px 10px rgba(0,0,0,0.5);">
                    <h2 style="font-family: var(--font-serif); font-size: 2.5rem; margin-bottom: 10px; font-style: italic;">Let's rule forever</h2>
                </div>
            </div>
        </section>

        <!-- Product Grid 2 (Discover Collection) -->
        <section class="section-padding container" style="padding-top: 20px;">
            <div class="section-header" style="text-align: center; margin-bottom: 40px;">
                <h2 style="font-family: var(--font-serif); font-size: 2rem; color: var(--text-color);">Explore Our Collections</h2>
                <p style="color: var(--text-muted); font-size: 0.95rem; margin-top: 10px;">A symphony of scents created for your extraordinary moments.</p>
            </div>
            
            <div class="product-grid" style="grid-template-columns: repeat(3, 1fr); gap: 30px;">
                <div style="text-align: center; cursor: pointer;" onclick="navigateTo('#shop?category=men')">
                    <img src="C:/Users/icz/.gemini/antigravity/brain/9d7ad4a9-f3a2-4484-beb9-e60a95d5cfca/ocean_mist_1772426493413.png" alt="Cloud Nine Collection" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); margin-bottom: 15px; background: #eef2f5;">
                    <h3 style="font-family: var(--font-sans); font-size: 1.1rem; font-weight: 500;">Ocean Mist (Aqua Marine)</h3>
                </div>
                <div style="text-align: center; cursor: pointer;" onclick="navigateTo('#shop?category=unisex')">
                    <img src="C:/Users/icz/.gemini/antigravity/brain/9d7ad4a9-f3a2-4484-beb9-e60a95d5cfca/velvet_desire_1772426478354.png" alt="Desert Oud" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); margin-bottom: 15px; background: #fdf5e6;">
                    <h3 style="font-family: var(--font-sans); font-size: 1.1rem; font-weight: 500;">Desert Oud (Gold)</h3>
                </div>
                <div style="text-align: center; cursor: pointer;" onclick="navigateTo('#shop?category=women')">
                    <img src="C:/Users/icz/.gemini/antigravity/brain/9d7ad4a9-f3a2-4484-beb9-e60a95d5cfca/pink_aura_1772426508087.png" alt="Ruby" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.05); margin-bottom: 15px; background: #fff0f5;">
                    <h3 style="font-family: var(--font-sans); font-size: 1.1rem; font-weight: 500;">Ruby (Floral Passion)</h3>
                </div>
            </div>
        </section>

        <!-- Customer Reviews -->
        <section class="section-padding container">
            <div class="section-header">
                <h2 class="section-title">What They Say</h2>
                <p style="color: var(--text-muted); margin-top: 15px;">Over 5,000+ happy customers across Pakistan</p>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
                ${renderReview("Ahmed R.", "Midnight Oud is absolutely incredible. It lasts all day and I get compliments everywhere I go. True luxury.")}
                ${renderReview("Sara A.", "I bought Royal Bloom for my wedding. The projection is elegant and it stays on my clothes even after washing. Highly recommended!")}
                ${renderReview("Zain M.", "Ocean Mist is my daily driver for the office. Fresh, sharp, and very sophisticated without being overpowering.")}
            </div>
        </section>
    `;
}

function renderReview(name, text) {
    return `
        <div style="padding: 30px; background: var(--bg-secondary); border-left: 3px solid var(--gold);">
            <div style="display: flex; gap: 5px; color: var(--gold); margin-bottom: 15px;">
                <i data-lucide="star" style="fill: var(--gold); width: 18px; height: 18px;"></i>
                <i data-lucide="star" style="fill: var(--gold); width: 18px; height: 18px;"></i>
                <i data-lucide="star" style="fill: var(--gold); width: 18px; height: 18px;"></i>
                <i data-lucide="star" style="fill: var(--gold); width: 18px; height: 18px;"></i>
                <i data-lucide="star" style="fill: var(--gold); width: 18px; height: 18px;"></i>
            </div>
            <p style="color: var(--text-muted); font-style: italic; margin-bottom: 20px;">"${text}"</p>
            <h4 style="font-family: var(--font-serif); font-size: 1.1rem;">- ${name}</h4>
        </div>
    `;
}

function renderProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image-wrap">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-category">${product.category} &bull; ${product.type}</div>
            <h3 class="product-name serif">${product.name}</h3>
            <div class="product-price">${formatPrice(product.price)}</div>
            <button class="product-overlay-action" onclick="addToCart(${product.id}); event.stopPropagation();">
                Add to Cart & Checkout
            </button>
        </div>
    `;
}

function renderShop(hash) {
    const query = hash.split('?')[1];
    let category = 'all';
    if (query) {
        const params = new URLSearchParams(query);
        category = params.get('category') || 'all';
    }

    let filtered = products;
    if (category && category !== 'all' && category !== 'bestsellers') {
        filtered = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    const titleMap = {
        'all': 'Our Collection',
        'men': "Men's Fragrances",
        'women': "Women's Fragrances",
        'unisex': "Unisex Fragrances",
        'bestsellers': "Best Sellers"
    };

    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem; margin-bottom: 15px;">${titleMap[category.toLowerCase()] || 'Shop'}</h1>
                <p style="color: var(--text-muted);">Find your signature scent.</p>
            </div>
        </div>

        <section class="section-padding container">
            <div class="filter-tabs">
                <a href="#shop" class="filter-tab ${category === 'all' ? 'active' : ''}">All</a>
                <a href="#shop?category=men" class="filter-tab ${category === 'men' ? 'active' : ''}">Men</a>
                <a href="#shop?category=women" class="filter-tab ${category === 'women' ? 'active' : ''}">Women</a>
                <a href="#shop?category=unisex" class="filter-tab ${category === 'unisex' ? 'active' : ''}">Unisex</a>
            </div>

            <div class="product-grid">
                ${filtered.map(p => renderProductCard(p)).join('')}
            </div>
        </section>
    `;
}

function renderCheckout() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">Checkout</h1>
            </div>
        </div>
        <section class="section-padding container" style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 50px;">
            <div>
                <h2 class="serif" style="margin-bottom: 30px; font-size: 1.8rem;">Billing & Shipping</h2>
                <form id="checkout-form" class="form-grid" onsubmit="event.preventDefault(); window.location.hash='#thankyou'; cart=[]; saveCart();">
                    <div class="form-group">
                        <label class="form-label">First Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Last Name</label>
                        <input type="text" class="form-control" required>
                    </div>
                    <div class="form-group full">
                        <label class="form-label">Email Address</label>
                        <input type="email" class="form-control" required>
                    </div>
                    <div class="form-group full">
                        <label class="form-label">Phone Number (For Delivery)</label>
                        <input type="tel" class="form-control" required>
                    </div>
                    <div class="form-group full">
                        <label class="form-label">Complete Address</label>
                        <textarea class="form-control" rows="3" required></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">City</label>
                        <select class="form-control" required>
                            <option value="">Select City</option>
                            <option value="karachi">Karachi</option>
                            <option value="lahore">Lahore</option>
                            <option value="islamabad">Islamabad</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    
                    <h2 class="serif full" style="margin-top: 30px; margin-bottom: 20px; font-size: 1.8rem;">Payment Method</h2>
                    
                    <!-- Simulating Payment Options -->
                    <div class="form-group full" style="display: flex; flex-direction: column; gap: 15px;">
                        <label style="display: flex; align-items: center; gap: 10px; padding: 15px; border: 1px solid var(--border-color); cursor: pointer;">
                            <input type="radio" name="payment" value="cod" checked> Cash on Delivery (COD)
                        </label>
                        <label style="display: flex; align-items: center; gap: 10px; padding: 15px; border: 1px solid var(--border-color); cursor: pointer;">
                            <input type="radio" name="payment" value="jazzcash"> JazzCash <span style="margin-left:auto; color:var(--text-muted); font-size:0.8rem;">(Simulated)</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 10px; padding: 15px; border: 1px solid var(--border-color); cursor: pointer;">
                            <input type="radio" name="payment" value="easypaisa"> Easypaisa <span style="margin-left:auto; color:var(--text-muted); font-size:0.8rem;">(Simulated)</span>
                        </label>
                        <label style="display: flex; align-items: center; gap: 10px; padding: 15px; border: 1px solid var(--border-color); cursor: pointer;">
                            <input type="radio" name="payment" value="card"> Bank Card <span style="margin-left:auto; color:var(--text-muted); font-size:0.8rem;">(Simulated)</span>
                        </label>
                    </div>

                    <div class="form-group full" style="margin-top: 20px;">
                        <button type="submit" class="btn-primary full-width" style="padding: 15px; font-size: 1.1rem;">Place Order</button>
                    </div>
                </form>
            </div>
            
            <div style="background: var(--bg-secondary); padding: 40px; border: 1px solid var(--border-color); align-self: start; position: sticky; top: 100px;">
                <h3 class="serif" style="margin-bottom: 20px; font-size: 1.5rem;">Order Summary</h3>
                <div style="display:flex; flex-direction:column; gap:15px; margin-bottom:20px; padding-bottom:20px; border-bottom:1px solid var(--border-color);">
                    ${cart.map(item => `
                        <div style="display:flex; justify-content:space-between; font-size:0.95rem;">
                            <span>${item.qty}x ${item.name}</span>
                            <span>${formatPrice(item.price * item.qty)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <!-- Discount Code -->
                <div style="display:flex; gap:10px; margin-bottom: 20px;">
                    <input type="text" class="form-control" placeholder="Discount Code">
                    <button class="btn-secondary" onclick="alert('Invalid or expired coupon.')">Apply</button>
                </div>

                <div style="display:flex; justify-content:space-between; margin-bottom: 10px; color:var(--text-muted);">
                    <span>Subtotal</span>
                    <span>${formatPrice(getCartTotal())}</span>
                </div>
                <div style="display:flex; justify-content:space-between; margin-bottom: 20px; color:var(--text-muted);">
                    <span>Standard Shipping</span>
                    <span>Rs. 250</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size: 1.4rem; font-weight: 600; font-family:var(--font-serif); color:var(--gold);">
                    <span>Total</span>
                    <span>${formatPrice(getCartTotal() + 250)}</span>
                </div>
            </div>
        </section>
    `;
}

// Add these to the bottom of script.js
