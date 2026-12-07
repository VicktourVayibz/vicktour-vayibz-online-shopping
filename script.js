// Vicktour Vayibz Online Shopping — Store Logic
const WHATSAPP_NUMBER = "2348062228736";

// Product Catalog (Focused on Female Fashion + Gym Wears, Shoes & Electricals)
const products = [
    { id: 1, name: "Rose Velvet Ruched Bodycon Gown", category: "Female Fashion", price: 18500, icon: "👗", tag: "Best Seller" },
    { id: 2, name: "Chiffon Floral Two-Piece Skirt & Top", category: "Female Fashion", price: 22000, icon: "👚", tag: "Trending" },
    { id: 3, name: "Luxury Silk Dinner Maxi Dress", category: "Female Fashion", price: 28000, icon: "💃", tag: "Hot" },
    { id: 4, name: "High-Waist Corporate Palazzo & Blouse", category: "Female Fashion", price: 19500, icon: "👘", tag: "New" },
    { id: 5, name: "Chic Ladies Mini Handbag & Purse Set", category: "Female Fashion", price: 15000, icon: "👜", tag: "Popular" },
    { id: 6, name: "Casual Denim Jumpsuit for Women", category: "Female Fashion", price: 24500, icon: "👖", tag: "Limited" },
    { id: 7, name: "Seamless High-Waist Gym Leggings & Bra Set", category: "Gym Wears", price: 16500, icon: "🧘‍♀️", tag: "Fitness" },
    { id: 8, name: "Breathable Unisex Workout Tracksuit", category: "Gym Wears", price: 21000, icon: "🏃", tag: "Unisex" },
    { id: 9, name: "Unisex Chunky Air Sneakers (White/Rose)", category: "Shoes", price: 26000, icon: "👟", tag: "Unisex" },
    { id: 10, name: "Ladies Strappy Block Heel Sandals", category: "Shoes", price: 17500, icon: "👠", tag: "Female" },
    { id: 11, name: "Men's Classic Leather Loafers", category: "Shoes", price: 25000, icon: "👞", tag: "Male" },
    { id: 12, name: "Rechargeable Foldable Mini Hand Fan", category: "Electricals", price: 7500, icon: "🪭", tag: "Must Have" },
    { id: 13, name: "20,000mAh Fast-Charging Power Bank", category: "Electricals", price: 19000, icon: "🔋", tag: "Top Rated" },
    { id: 14, name: "Portable LED Ring Light for Creators", category: "Electricals", price: 12500, icon: "💡", tag: "Gadget" }
];

let cart = [];
let selectedCategory = "All";

// Format prices in Nigerian Naira
function formatNaira(amount) {
    return "₦" + amount.toLocaleString("en-NG");
}

// Render products onto the page
function renderProducts(items) {
    const grid = document.getElementById("productGrid");
    const countLabel = document.getElementById("productCountLabel");
    countLabel.textContent = `${items.length} Item${items.length === 1 ? "" : "s"}`;

    if (items.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 32px; color: #6B7280;">No matching products found. Try another keyword!</p>`;
        return;
    }

    grid.innerHTML = items.map(product => `
    <div class="product-card">
      <div class="product-thumb">
        <span class="product-tag">${product.tag}</span>
        <span>${product.icon}</span>
      </div>
      <div class="product-body">
        <span class="product-category">${product.category}</span>
        <h4 class="product-title">${product.name}</h4>
        <div class="product-price">${formatNaira(product.price)}</div>
        <button type="button" class="add-to-cart-btn" onclick="addToCart(${product.id})">
          Add to Cart
        </button>
      </div>
    </div>
  `).join("");
}

// Filter by category and search input
function applyFilters() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const filtered = products.filter(item => {
        const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
        const matchesSearch = item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });
    renderProducts(filtered);
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    updateCartDisplay();
    setCartDrawer(true);
}

// Increase or decrease item quantity
function updateItemQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.qty += change;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    updateCartDisplay();
}

// Refresh cart items, badge count, and total Naira price
function updateCartDisplay() {
    const listEl = document.getElementById("cartItemsList");
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    document.getElementById("cartCount").textContent = totalQty;
    document.getElementById("cartTotalAmount").textContent = formatNaira(totalAmount);

    if (cart.length === 0) {
        listEl.innerHTML = `<p class="empty-cart-msg">Your cart is empty. Add items to get started!</p>`;
        return;
    }

    listEl.innerHTML = cart.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${formatNaira(item.price)} x ${item.qty}</p>
      </div>
      <div class="qty-box">
        <button type="button" class="qty-btn" onclick="updateItemQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button type="button" class="qty-btn" onclick="updateItemQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

// Open or close slide-out cart drawer
function setCartDrawer(isOpen) {
    document.getElementById("cartDrawer").classList.toggle("open", isOpen);
    document.getElementById("cartBackdrop").classList.toggle("open", isOpen);
}

// Send full cart order to WhatsApp (08062228736)
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty! Please add at least one item before ordering.");
        return;
    }

    const name = document.getElementById("customerName").value.trim() || "Customer";
    const address = document.getElementById("customerAddress").value.trim() || "Not specified";
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    let orderText = `Hello Vicktour Vayibz Online Shopping! 🌹🌿\nI want to place an order:\n\n`;
    cart.forEach((item, idx) => {
        orderText += `${idx + 1}. ${item.name} (x${item.qty}) - NGN ${(item.price * item.qty).toLocaleString("en-NG")}\n`;
    });
    orderText += `\nTotal: NGN ${totalAmount.toLocaleString("en-NG")}`;
    orderText += `\nName: ${name}`;
    orderText += `\nDelivery Address: ${address}`;

    const whatsappUrl = `https://whatsapp.com{WHATSAPP_NUMBER}&text=${encodeURIComponent(orderText)}`;
    window.open(whatsappUrl, "_blank");
}

// Set up button and input listeners once page loads
document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);

    // Category buttons
    document.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".cat-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedCategory = btn.getAttribute("data-category");
            document.getElementById("activeCategoryTitle").textContent =
                selectedCategory === "All" ? "Featured Collections" : selectedCategory;
            applyFilters();
        });
    });

    // Search bar
    document.getElementById("searchInput").addEventListener("input", applyFilters);
    document.getElementById("searchBtn").addEventListener("click", applyFilters);

    // Cart drawer controls
    document.getElementById("openCartBtn").addEventListener("click", () => setCartDrawer(true));
    document.getElementById("closeCartBtn").addEventListener("click", () => setCartDrawer(false));
    document.getElementById("cartBackdrop").addEventListener("click", () => setCartDrawer(false));

    // WhatsApp checkout button
    document.getElementById("whatsappOrderBtn").addEventListener("click", sendWhatsAppOrder);
});
