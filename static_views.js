// --- Static Pages ---

function renderThankYou() {
    return `
        <div class="page-header" style="padding: 120px 0;">
            <div class="container text-center" style="max-width: 600px;">
                <i data-lucide="check-circle" style="width: 80px; height: 80px; color: var(--gold); margin-bottom: 20px;"></i>
                <h1 class="serif" style="font-size: 3rem; margin-bottom: 20px;">Thank You for Choosing MJK Fragrance!</h1>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 10px;">Your order has been successfully placed.</p>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 15px;">Our team is carefully preparing your Signature Perfume.</p>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 30px;">We appreciate your trust and promise to deliver excellence to your doorstep.</p>
                
                <p style="font-size: 1.2rem; font-family: var(--font-serif); color: var(--gold); margin-bottom: 40px; font-style: italic;">Stay confident. Stay unforgettable.</p>
                
                <button class="btn-primary" onclick="navigateTo('#shop')">Continue Shopping</button>
            </div>
        </div>
    `;
}

function renderAbout() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">About Us</h1>
            </div>
        </div>
        <section class="section-padding container content-wrapper text-center">
            <i data-lucide="gem" style="width: 60px; height: 60px; color: var(--gold); margin-bottom: 30px;"></i>
            
            <p style="font-size: 1.2rem; line-height: 1.8; margin-bottom: 20px;">
                At <strong>MJK Fragrance – Signature Perfume</strong>, we believe fragrance is identity, confidence, and presence.
            </p>
            <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 20px;">
                Our perfumes are crafted to deliver long-lasting performance with premium fragrance notes designed for modern men and women in Pakistan.
            </p>
            <p style="font-size: 1.1rem; line-height: 1.8; margin-bottom: 40px;">
                Each bottle represents elegance, power, and individuality.
            </p>
            
            <h2 class="serif" style="font-size: 2rem; color: var(--gold); margin-top: 20px;">MJK Fragrance &ndash; Where Luxury Meets Identity.</h2>
        </section>
    `;
}

function renderContact() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">Contact Us</h1>
                <p style="color: var(--text-muted);">We'd love to hear from you.</p>
            </div>
        </div>
        <section class="section-padding container" style="display: grid; grid-template-columns: 1fr 1.5fr; gap: 50px;">
            <div style="background: var(--bg-secondary); padding: 40px; border: 1px solid var(--border-color);">
                <h3 class="serif" style="font-size: 1.8rem; margin-bottom: 30px; color: var(--gold);">Get In Touch</h3>
                
                <div style="display: flex; gap: 15px; margin-bottom: 25px; align-items: flex-start;">
                    <i data-lucide="map-pin" style="color: var(--gold); min-width: 24px;"></i>
                    <div>
                        <h4 style="margin-bottom: 5px;">Our Office</h4>
                        <p style="color: var(--text-muted);">MJK Towers, Main Boulevard<br>Lahore, Pakistan</p>
                    </div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-bottom: 25px; align-items: flex-start;">
                    <i data-lucide="phone" style="color: var(--gold); min-width: 24px;"></i>
                    <div>
                        <h4 style="margin-bottom: 5px;">Phone / WhatsApp</h4>
                        <p style="color: var(--text-muted);">+92 300 1234567</p>
                    </div>
                </div>
                
                <div style="display: flex; gap: 15px; margin-bottom: 25px; align-items: flex-start;">
                    <i data-lucide="mail" style="color: var(--gold); min-width: 24px;"></i>
                    <div>
                        <h4 style="margin-bottom: 5px;">Email Support</h4>
                        <p style="color: var(--text-muted);">support@mjkfragrance.pk</p>
                    </div>
                </div>
            </div>
            
            <div>
                <h2 class="serif" style="margin-bottom: 30px; font-size: 1.8rem;">Send a Message</h2>
                <form class="form-grid" onsubmit="event.preventDefault(); alert('Message sent successfully. We will get back to you soon!'); this.reset();">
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
                        <label class="form-label">Message</label>
                        <textarea class="form-control" rows="6" required></textarea>
                    </div>
                    <div class="form-group full">
                        <button type="submit" class="btn-primary">Send Message</button>
                    </div>
                </form>
            </div>
        </section>
    `;
}

function renderFaq() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">Frequently Asked Questions</h1>
            </div>
        </div>
        <section class="section-padding container content-wrapper">
            <div style="margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
                <h3 class="serif" style="color: var(--gold); font-size: 1.4rem;">How long does the fragrance last?</h3>
                <p style="margin-top: 10px;">Our perfumes are Extrait de Parfum concentration, designed to last 12+ hours on skin and even longer on fabric.</p>
            </div>
            <div style="margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
                <h3 class="serif" style="color: var(--gold); font-size: 1.4rem;">Do you offer Cash on Delivery (COD)?</h3>
                <p style="margin-top: 10px;">Yes! We offer cash on delivery across all cities in Pakistan. We also accept JazzCash, Easypaisa, and Bank Transfers.</p>
            </div>
            <div style="margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
                <h3 class="serif" style="color: var(--gold); font-size: 1.4rem;">How much is shipping?</h3>
                <p style="margin-top: 10px;">Standard shipping is Rs. 250 nationwide. Orders above Rs. 15,000 qualify for free shipping.</p>
            </div>
            <div style="margin-bottom: 30px; border-bottom: 1px solid var(--border-color); padding-bottom: 20px;">
                <h3 class="serif" style="color: var(--gold); font-size: 1.4rem;">Are your perfumes 100% original?</h3>
                <p style="margin-top: 10px;">Absolutely. MJK Fragrance prides itself on using only authentic, high-quality ingredients imported globally and blended meticulously in our facilities.</p>
            </div>
        </section>
    `;
}

function renderPrivacy() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">Privacy Policy</h1>
            </div>
        </div>
        <section class="section-padding container content-wrapper">
            <p>At MJK Fragrance, your privacy is our priority. We are committed to protecting your personal information and ensuring your shopping experience is secure.</p>
            
            <h3>Information We Collect</h3>
            <p>We collect information such as your name, email address, shipping address, and phone number when you place an order or register on our site. This information is necessary for order fulfillment.</p>
            
            <h3>How We Use Your Information</h3>
            <p>We use your information exclusively to process orders, communicate with you regarding your purchase, and optionally send promotional emails if you subscribe to our newsletter.</p>
            
            <h3>Data Security</h3>
            <p>Your data is stored securely. We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except trusted partners who assist us in operating our website or conducting our business, so long as those parties agree to keep this information confidential.</p>
        </section>
    `;
}

function renderReturns() {
    return `
        <div class="page-header">
            <div class="container">
                <h1 class="serif" style="font-size: 3rem;">Return & Refund Policy</h1>
            </div>
        </div>
        <section class="section-padding container content-wrapper">
            <p>We stand behind the quality of our signature perfumes. However, if you face any issues, our comprehensive return and refund policy is here to help.</p>
            
            <h3>7-Day Return Policy</h3>
            <p>You may return unopened and unused products within 7 days of delivery for a full refund or exchange. The product must be in its original packaging with the cellophane seal intact.</p>
            
            <h3>Damaged Items</h3>
            <p>If you receive a damaged or broken bottle, please contact our support team via WhatsApp or email within 24 hours of delivery. Include photos of the damaged item and packaging. We will send a replacement immediately.</p>
            
            <h3>How to Return</h3>
            <p>Contact our customer support team to initiate a return. Once approved, you will need to ship the item back to our facility. Return shipping costs are the responsibility of the customer unless the item was damaged upon arrival.</p>
            
            <h3>Refunds</h3>
            <p>Once we receive and inspect your return, we will process your refund via Bank Transfer or Easypaisa within 3-5 business days.</p>
        </section>
    `;
}
