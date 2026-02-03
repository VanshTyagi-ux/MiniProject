// ==============================================
// PART 1: DATA & INITIALIZATION
// ==============================================

// 1. FULL PRODUCT DATABASE
const defaultData = [
    // --- GROCERY ---
    { id: 101, category: "grocery", name: "Fresh Milk (1L)", price: 60, img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500", desc: "Farm fresh organic milk delivered cold.", offer: "10% OFF", seller: "ShopSphere" },
    { id: 103, category: "grocery", name: "Whole Wheat Flour (5kg)", price: 350, img: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?w=500", desc: "100% natural whole wheat chakki atta.", offer: "", seller: "ShopSphere" },
    { id: 105, category: "grocery", name: "Cola Soft Drink", price: 40, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500", desc: "Chilled refreshing carbonated drink.", offer: "", seller: "ShopSphere" },
    { id: 106, category: "grocery", name: "Salted Potato Chips", price: 20, img: "https://www.bbassets.com/media/uploads/p/l/102741_19-lays-potato-chips-simple-classic-salted.jpg", desc: "Classic salted crunchy chips.", offer: "BOGO", seller: "ShopSphere" },
    { id: 109, category: "grocery", name: "Basmati Rice (1kg)", price: 120, img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500", desc: "Premium long grain aromatic rice.", offer: "", seller: "ShopSphere" },
    { id: 110, category: "grocery", name: "Sunflower Oil (1L)", price: 180, img: "https://m.media-amazon.com/images/I/81FbVYZJYyL.jpg", desc: "Healthy refined cooking oil.", offer: "₹20 OFF", seller: "ShopSphere" },
    // --- ELECTRONICS ---
    { id: 102, category: "electronics", name: "Pro Gaming Headset", price: 1500, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500", desc: "Noise cancelling over-ear headphones.", offer: "HOT DEAL", seller: "TechWorld" },
    { id: 104, category: "electronics", name: "Smart Watch Series 5", price: 2999, img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500", desc: "Track heart rate, steps and sleep.", offer: "₹500 OFF", seller: "TechWorld" },
    { id: 111, category: "electronics", name: "Wireless Earbuds", price: 999, img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500", desc: "20 hours battery life with case.", offer: "", seller: "TechWorld" },
    { id: 112, category: "electronics", name: "Power Bank 10000mAh", price: 899, img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500", desc: "Fast charging portable charger.", offer: "", seller: "TechWorld" },
    { id: 113, category: "electronics", name: "USB-C Data Cable", price: 299, img: "https://m.media-amazon.com/images/I/71cPa3L9RoL.jpg", desc: "Braided durable fast charging cable.", offer: "Buy 2 Get 1", seller: "TechWorld" },
    // --- FASHION ---
    { id: 107, category: "fashion", name: "Men's Black T-Shirt", price: 499, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", desc: "Cotton regular fit, breathable.", offer: "", seller: "StyleHub" },
    { id: 114, category: "fashion", name: "Classic Blue Jeans", price: 1299, img: "https://theclothingfactory.in/cdn/shop/files/TCF17-10-2472966CINES092.jpg?v=1730703048", desc: "Slim fit stretchable denim.", offer: "30% OFF", seller: "StyleHub" },
    { id: 115, category: "fashion", name: "Running Shoes", price: 899, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", desc: "Lightweight sport shoes in red.", offer: "", seller: "StyleHub" },
    { id: 116, category: "fashion", name: "Polarized Sunglasses", price: 699, img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500", desc: "UV protection stylish wayfarers.", offer: "", seller: "StyleHub" },
    // --- BEAUTY ---
    { id: 108, category: "beauty", name: "Herbal Face Wash", price: 199, img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500", desc: "Deep cleansing natural face wash.", offer: "BESTSELLER", seller: "GlowStore" },
    { id: 117, category: "beauty", name: "Sunscreen SPF 50", price: 450, img: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=500", desc: "Matte finish, non-oily protection.", offer: "", seller: "GlowStore" },
    { id: 118, category: "beauty", name: "Organic Aloe Gel", price: 250, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500", desc: "Pure organic gel for skin & hair.", offer: "15% OFF", seller: "GlowStore" },
    // --- HOME ---
    { id: 119, category: "home", name: "Non-Stick Frying Pan", price: 899, img: "https://blackmagnum.in/cdn/shop/files/webedit_5c0a19b0-039b-4404-b105-bb386a1c85.png?v=1749627537", desc: "Induction friendly cooking pan.", offer: "", seller: "HomeDepot" },
    { id: 120, category: "home", name: "Steel Water Bottle", price: 299, img: "https://images.unsplash.com/photo-1602143407151-0111419516eb?w=500", desc: "Insulated bottle, keeps water cold.", offer: "", seller: "HomeDepot" },
    { id: 121, category: "home", name: "Cotton Bed Sheet", price: 699, img: "https://lushfabjaipur.com/cdn/shop/products/LF-REDFLOW.jpg?v=1626766759", desc: "Double bed premium cotton sheet.", offer: "Clearance", seller: "HomeDepot" },
    { id: 129, category: "home", name: "Wall Clock", price: 399, img: "https://images.unsplash.com/photo-1563861826100-9cb868c06c74?w=500", desc: "Modern silent wall clock.", offer: "", seller: "HomeDepot" },
    // --- SPORTS ---
    { id: 122, category: "sports", name: "Cricket Gear Set", price: 1200, img: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=500", desc: "Complete kit for beginners.", offer: "", seller: "FitLife" },
    { id: 123, category: "sports", name: "Football Size 5", price: 599, img: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?w=500", desc: "Standard size match ball.", offer: "", seller: "FitLife" },
    { id: 124, category: "sports", name: "Yoga Mat", price: 499, img: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500", desc: "Anti-slip texture, 6mm thickness.", offer: "", seller: "FitLife" },
    { id: 130, category: "sports", name: "Badminton Racket", price: 799, img: "https://images.unsplash.com/photo-1626224583764-847890e0e999?w=500", desc: "Lightweight graphite racket.", offer: "", seller: "FitLife" },
    // --- TOYS ---
    { id: 125, category: "toys", name: "RC Monster Truck", price: 799, img: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=500", desc: "Rechargeable off-road car.", offer: "", seller: "KidzZone" },
    { id: 126, category: "toys", name: "Plush Teddy Bear", price: 399, img: "https://m.media-amazon.com/images/I/91gbfULvW0L._AC_UF1000,1000_QL80_.jpg", desc: "Soft and cuddly gift toy.", offer: "Gift Idea", seller: "KidzZone" },
    // --- BOOKS ---
    { id: 127, category: "books", name: "Spiral Notebooks", price: 250, img: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=500", desc: "Pack of 3, ruled pages.", offer: "", seller: "BookWorm" },
    { id: 128, category: "books", name: "Color Marker Set", price: 100, img: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500", desc: "12 vibrant colors for art.", offer: "", seller: "BookWorm" }
];

// 2. Load Products
let products = JSON.parse(localStorage.getItem('shopProducts'));
if (!products || products.length === 0) {
    products = defaultData;
    localStorage.setItem('shopProducts', JSON.stringify(products));
}

// 3. MOCK DATA (UPDATED WITH DYNAMIC DATES)
// We calculate "2 days ago" dynamically so ID 102 always triggers "Wait 5 Days"
const twoDaysAgo = new Date(Date.now() - (2 * 24 * 60 * 60 * 1000)).toISOString().split('T')[0];

const userOrders = [
    { productId: 101, date: "2025-10-12", status: "Order Placed" }, 
    // UPDATED: This order is always 2 days old, so it has 5 days remaining in the 7-day policy.
    { productId: 102, date: twoDaysAgo, status: "Arriving in 30 mins" }, 
    { productId: 112, date: "2025-01-12", status: "Delivered" }            
];

const defaultAddresses = [{ id: 1, type: "Home", text: "Ghaziabad, ABES Engineering College" }];
const initialReviews = [{ productId: 101, user: "Rahul K.", rating: 5, text: "Fresh milk!", date: "2023-10-12" }];


// 4. MAIN CONTROLLER
document.addEventListener('DOMContentLoaded', () => {
    updateBadge();

    // --- DARK MODE INIT LOGIC ---
    const savedTheme = localStorage.getItem('theme');
    const isDark = savedTheme === 'dark';
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
    updateThemeIcon(isDark);
    // ---------------------------

    checkLoginState();

    const path = window.location.pathname;
    const urlParams = new URLSearchParams(window.location.search);

    if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
        initHomePage();
    } else if (path.includes('product.html')) {
        let productId = urlParams.get('id');
        if (productId) loadProductDetails(productId);
    } else if (path.includes('cart.html')) {
        renderCartPage();
    } else if (path.includes('category.html')) {
        renderCategoryPage();
    } 
    setupSearch();
});

// ==============================================
// PART 2: SHOPPING, CART & CHECKOUT
// ==============================================

function initHomePage() {
    if (document.getElementById('product-list')) {
        renderProductGrid(products.slice(0, 8), 'product-list');
        renderSpecialOffers();
        renderRecentlyViewed();
    }
}

function renderProductGrid(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    
    if (items.length === 0) { container.innerHTML = '<p style="text-align:center; color:#888;">No products found.</p>'; return; }

    items.forEach(p => {
        let offerTag = p.offer ? `<span class="offer-tag">${p.offer}</span>` : '';
        const isSoldOut = (p.qty !== undefined && p.qty <= 0);
        let actionButtons = isSoldOut ? 
            `<button disabled style="width:100%; padding:8px; background:#ccc; color:#666; border:none; border-radius:6px;">SOLD OUT</button>` :
            `<div style="display:flex; gap:5px; width:100%;">
                <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id})">ADD</button>
                <button class="buy-btn" onclick="event.stopPropagation(); buyNow(${p.id})">BUY</button>
             </div>`;

        container.innerHTML += `
            <div class="product-card" onclick="window.location.href='product.html?id=${p.id}'" style="${isSoldOut ? 'opacity:0.7;' : ''}">
                ${offerTag}<img src="${p.img}" alt="${p.name}" style="${isSoldOut ? 'filter:grayscale(100%);' : ''}">
                <h4>${p.name}</h4><p class="price">₹${p.price}</p>${actionButtons}
            </div>`;
    });
}

function setupSearch() {
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase().trim();
            const productList = document.getElementById('product-list');
            if (productList) {
                const title = document.querySelector('.section-title:nth-of-type(3)');
                const otherSections = document.querySelectorAll('.section-title, .product-scroll-row, .category-grid, .hero-banner');
                if (term.length > 0) {
                    otherSections.forEach(el => { if(el !== productList && el !== title) el.classList.add('hidden'); });
                    const filtered = products.filter(p => p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term));
                    if (title) title.innerText = `Search Results (${filtered.length})`;
                    renderProductGrid(filtered, 'product-list');
                } else {
                    otherSections.forEach(el => el.classList.remove('hidden'));
                    if (title) title.innerText = "Trending Near You";
                    renderProductGrid(products.slice(0, 8), 'product-list');
                }
            }
        });
    }
}
function renderSpecialOffers() { renderProductGrid(products.filter(p => p.offer !== ""), 'special-offers-list'); }
function renderRecentlyViewed() {
    const recentIds = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
    if(document.getElementById('recent-list')) renderProductGrid(products.filter(p => recentIds.includes(p.id)), 'recent-list');
}

// --- CART ---
function updateBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const badge = document.getElementById('cart-badge');
    if (badge) badge.innerText = cart.reduce((acc, item) => acc + item.qty, 0);
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === id);
    if (product && product.qty !== undefined && product.qty <= 0) { alert("Out of Stock!"); return; }

    const existing = cart.find(item => item.id === id);
    if (existing) {
        if(product.qty !== undefined && existing.qty >= product.qty) { alert(`Only ${product.qty} units available!`); return; }
        existing.qty++;
    } else { cart.push({ id: id, qty: 1 }); }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadge(); alert("Added to cart!");
}

function buyNow(id) { addToCart(id); window.location.href = 'cart.html'; }
function addToCartFromPage() { const id = parseInt(new URLSearchParams(window.location.search).get('id')); if(id) addToCart(id); }

function renderCartPage() {
    const cartArea = document.getElementById('cart-items-area');
    if (!cartArea) return;
    const selectedAddrId = localStorage.getItem('selectedAddressId') || 1;
    let addresses = JSON.parse(localStorage.getItem('addresses')) || defaultAddresses;
    let currentAddr = addresses.find(a => a.id == selectedAddrId) || addresses[0];
    const addrBox = document.getElementById('active-address-text');
    if(addrBox) addrBox.innerHTML = `<strong>Deliver to: ${currentAddr.type}</strong><br>${currentAddr.text}`;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        document.querySelector('.empty-cart-msg').classList.remove('hidden');
        if(document.getElementById('bill-section')) document.getElementById('bill-section').classList.add('hidden');
        if(document.getElementById('pay-footer')) document.getElementById('pay-footer').classList.add('hidden');
        cartArea.innerHTML = ''; return;
    }

    cartArea.innerHTML = '';
    let itemTotal = 0;
    cart.forEach((item, index) => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            itemTotal += product.price * item.qty;
            cartArea.innerHTML += `<div class="cart-item"><img src="${product.img}"><div class="item-info"><h4>${product.name}</h4><span class="price">₹${product.price * item.qty}</span></div><div class="qty-controls"><button class="qty-btn" onclick="changeQty(${index}, -1)">-</button><span class="qty-count">${item.qty}</span><button class="qty-btn" onclick="changeQty(${index}, 1)">+</button></div></div>`;
        }
    });
    cartArea.innerHTML += `<button onclick="window.location.href='index.html'" style="width:100%; padding:12px; background:white; border:1px dashed #ff5200; color:#ff5200; font-weight:bold; border-radius:8px; margin-bottom:15px; cursor:pointer;">+ Add More Items</button>`;
    
    document.getElementById('bill-item-total').innerText = "₹" + itemTotal;
    document.getElementById('bill-final-total').innerText = "₹" + (itemTotal + 5);
    document.getElementById('footer-total').innerText = "₹" + (itemTotal + 5);
    document.getElementById('bill-section').classList.remove('hidden');
    document.getElementById('pay-footer').classList.remove('hidden');
    document.querySelector('.empty-cart-msg').classList.add('hidden');
}

function changeQty(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].qty += change;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCartPage(); updateBadge();
}

function processCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) { alert("Cart is empty!"); return; }
    const paymentMethod = document.querySelector('input[name="payment"]:checked');
    if (!paymentMethod) { alert("Select a payment method."); return; }
    
    const type = paymentMethod.value;
    if (type === 'upi') {
        const upiId = document.getElementById('upi-id').value;
        if (!upiId.includes("@")) { alert("Invalid UPI ID"); return; }
    } else if (type === 'card') {
        if (document.getElementById('card-num').value.length < 16) { alert("Invalid Card Number"); return; }
        if (document.getElementById('card-cvv').value.length < 3) { alert("Invalid CVV"); return; }
    }

    let allProducts = JSON.parse(localStorage.getItem('shopProducts')) || products;
    let soldItemsDB = JSON.parse(localStorage.getItem('soldItemsDB')) || [];
    let orderHistory = JSON.parse(localStorage.getItem('myOrderHistory')) || [];

    const newOrder = { orderId: Date.now(), date: new Date().toISOString(), status: "Arriving in 30 mins", items: [], payment: type.toUpperCase() };
    
    cart.forEach(cartItem => {
        const product = allProducts.find(p => p.id === cartItem.id);
        if (product) {
            newOrder.items.push({ name: product.name, price: product.price, qty: cartItem.qty, img: product.img });
            soldItemsDB.unshift({ id: Date.now(), itemName: product.name, itemPrice: product.price * cartItem.qty, date: new Date().toLocaleDateString(), seller: product.seller });
            if (product.seller !== "ShopSphere") product.qty = Math.max(0, product.qty - cartItem.qty);
        }
    });

    localStorage.setItem('shopProducts', JSON.stringify(allProducts));
    localStorage.setItem('soldItemsDB', JSON.stringify(soldItemsDB));
    orderHistory.unshift(newOrder);
    localStorage.setItem('myOrderHistory', JSON.stringify(orderHistory));
    localStorage.removeItem('cart');
    document.getElementById('success-modal').classList.remove('hidden');
    updateBadge();
}

function showPaymentInput(type) {
    document.querySelectorAll('#input-upi, #input-card').forEach(e => e.classList.add('hidden'));
    document.getElementById('radio-' + type).checked = true;
    if(type === 'upi') document.getElementById('input-upi').classList.remove('hidden');
    if(type === 'card') document.getElementById('input-card').classList.remove('hidden');
}

// ==============================================
// PART 3: ACCOUNT, SELLER TOOLS & ADDRESSES
// ==============================================

function openAddressModal() {
    const modal = document.getElementById('address-modal');
    if(modal) modal.classList.remove('hidden');
    
    let addresses = JSON.parse(localStorage.getItem('addresses')) || defaultAddresses;
    const list = document.getElementById('address-list'); 
    
    if(!list) return;
    list.innerHTML = '';
    
    const selectedId = localStorage.getItem('selectedAddressId');

    if(addresses.length === 0) {
        list.innerHTML = "<p style='text-align:center; color:#999; margin: 20px 0;'>No addresses found.</p>";
    }

    addresses.forEach(addr => { 
        const isSelected = (selectedId == addr.id);
        const activeStyle = isSelected ? 'border: 1px solid #ff5200; background: #fffbf8;' : 'border: 1px solid transparent;';
        const typeText = isSelected ? `<b>${addr.type} (Selected)</b>` : `<b>${addr.type}</b>`;

        list.innerHTML += `
        <div class="address-option" style="display: flex; justify-content: space-between; align-items: center; background: white; padding: 15px; border-radius: 12px; margin-bottom: 12px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); ${activeStyle}">
            
            <div onclick="selectAddress(${addr.id})" style="display: flex; align-items: flex-start; gap: 15px; flex-grow: 1; cursor: pointer;">
                <div style="color: #ff5200; background: #fff5f0; padding: 10px; border-radius: 50%;">
                    <i class="fa-solid fa-location-dot"></i>
                </div>
                <div style="display: flex; flex-direction: column;">
                    <span style="font-size: 0.95rem; color: #333;">${typeText}</span>
                    <span style="font-size: 0.85rem; color: #666; margin-top: 2px;">${addr.text}</span>
                </div>
            </div>
            
            <div style="display: flex; gap: 8px; margin-left: 10px; border-left: 1px solid #eee; padding-left: 10px;">
                <button onclick="editAddress(${addr.id})" style="border: none; background: #f4f6f8; width: 32px; height: 32px; border-radius: 8px; color: #2874f0; cursor: pointer;">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button onclick="deleteAddress(${addr.id})" style="border: none; background: #f4f6f8; width: 32px; height: 32px; border-radius: 8px; color: #d32f2f; cursor: pointer;">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>`; 
    });
}

function closeAddressModal() { 
    const modal = document.getElementById('address-modal');
    if(modal) modal.classList.add('hidden'); 
}

function addNewAddress() { 
    const type = prompt("Enter Address Label (e.g. Home, Office, Work):", "Home");
    if(!type) return;

    const txt = prompt("Enter full address details:");
    
    if(txt && txt.trim() !== "") { 
        let a = JSON.parse(localStorage.getItem('addresses')) || defaultAddresses; 
        a.push({ id: Date.now(), type: type, text: txt }); 
        localStorage.setItem('addresses', JSON.stringify(a)); 
        openAddressModal(); 
    }
}

function editAddress(id) {
    let addresses = JSON.parse(localStorage.getItem('addresses')) || defaultAddresses;
    const index = addresses.findIndex(a => a.id === id);
    if (index > -1) {
        const newText = prompt("Update Address:", addresses[index].text);
        if (newText !== null && newText.trim() !== "") {
            addresses[index].text = newText;
            localStorage.setItem('addresses', JSON.stringify(addresses));
            openAddressModal();
            if (localStorage.getItem('selectedAddressId') == id) renderCartPage();
        }
    }
}

function deleteAddress(id) {
    if(!confirm("Delete this address?")) return;
    let addresses = JSON.parse(localStorage.getItem('addresses')) || defaultAddresses;
    addresses = addresses.filter(a => a.id !== id);
    localStorage.setItem('addresses', JSON.stringify(addresses));
    
    if(localStorage.getItem('selectedAddressId') == id) {
        localStorage.removeItem('selectedAddressId');
        renderCartPage();
    }
    openAddressModal();
}

function selectAddress(id) { 
    localStorage.setItem('selectedAddressId', id); 
    closeAddressModal(); 
    renderCartPage(); 
}

function checkLoginState() {
    const activeUser = JSON.parse(localStorage.getItem('activeUser'));
    const accountLinks = document.querySelectorAll('a[href="account.html"]');
    if (!activeUser) {
        accountLinks.forEach(link => link.href = "login.html");
    } else {
        const nameElement = document.querySelector('.profile-card h3');
        if (nameElement) {
            nameElement.innerText = activeUser.name;
            if(activeUser.role === 'seller') {
                nameElement.innerHTML += ` <span style="font-size:0.7rem; background:#333; color:white; padding:2px 6px; border-radius:4px; margin-left: 8px;">SELLER</span>`;
            } else {
                nameElement.innerHTML += ` <span style="font-size:0.7rem; background:#007bff; color:white; padding:2px 6px; border-radius:4px; margin-left: 8px;">BUYER</span>`;
            }
        }
        if (activeUser.role === 'seller') {
            if(document.getElementById('seller-menu-item')) document.getElementById('seller-menu-item').classList.remove('hidden');
            if(document.getElementById('inventory-menu-item')) document.getElementById('inventory-menu-item').classList.remove('hidden');
        }
    }
}
function handleLogout() { localStorage.removeItem('activeUser'); alert("Logged out."); window.location.href = "login.html"; }

// --- SELLER ---
function addNewProduct(name, price, qty, status, offer, category, img, desc) {
    const activeUser = JSON.parse(localStorage.getItem('activeUser'));
    products.unshift({ id: Date.now(), category, name, price: parseInt(price), qty: parseInt(qty), status, offer: offer||"", img: img||"https://cdn-icons-png.flaticon.com/512/2748/2748558.png", desc, seller: activeUser?activeUser.name:"You" });
    localStorage.setItem('shopProducts', JSON.stringify(products)); alert("Listed!"); window.location.href = "account.html";
}
function openInventory() {
    document.getElementById('main-account-view').classList.add('hidden');
    document.getElementById('inventory-view').classList.remove('hidden');
    document.getElementById('account-back-btn').classList.remove('hidden');
    document.getElementById('account-title').innerText = "My Inventory";
    const list = document.getElementById('inventory-list');
    const activeUser = JSON.parse(localStorage.getItem('activeUser'));
    if (!activeUser || !list) return;
    list.innerHTML = '';
    const myItems = products.filter(p => p.seller === activeUser.name || p.seller === "You");
    list.innerHTML += `<h3 style="margin:10px 0; color:#555;">📦 Stock</h3>`;
    if (myItems.length === 0) list.innerHTML += "<p style='color:#888;'>No active listings.</p>";
    else {
        myItems.forEach(item => {
            let badge = "", border = "5px solid green";
            if (item.status === "Coming Soon") { badge="COMING SOON"; border="5px solid blue"; }
            else if (item.qty <= 0) { badge="SOLD OUT"; border="5px solid red"; }
            list.innerHTML += `<div class="order-card" style="border-left:${border};"><div class="order-header"><span>${badge}</span><span>Qty: ${item.qty}</span></div><div class="order-item"><img src="${item.img}" style="width:50px;"><div><b>${item.name}</b><br><small onclick="editProduct(${item.id})" style="color:blue; cursor:pointer;">Edit</small> | <small onclick="deleteProduct(${item.id})" style="color:red; cursor:pointer;">Delete</small></div></div></div>`;
        });
    }
    renderSoldHistory(list, activeUser);
}
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    const newDesc = prompt("Update Description:", product.desc);
    if (newDesc) { product.desc = newDesc; localStorage.setItem('shopProducts', JSON.stringify(products)); openInventory(); }
}
function deleteProduct(id) { if(confirm("Delete item?")) { products = products.filter(p => p.id !== id); localStorage.setItem('shopProducts', JSON.stringify(products)); openInventory(); }}
function renderSoldHistory(list, activeUser) {
    const soldDB = JSON.parse(localStorage.getItem('soldItemsDB')) || [];
    const mySales = soldDB.filter(s => s.seller === activeUser.name);
    const total = mySales.reduce((sum, item) => sum + item.itemPrice, 0);
    list.innerHTML += `<hr><h3>💰 Sold History (Total: ₹${total})</h3>`;
    if(mySales.length === 0) list.innerHTML += `<p>No sales yet.</p>`;
    mySales.forEach(s => list.innerHTML += `<div class="order-card" style="background:#f9f9f9;"><b>${s.itemName}</b> + ₹${s.itemPrice}</div>`);
    list.innerHTML += `<button onclick="window.location.href='sell.html'" style="position:fixed; bottom:20px; right:20px; background:#ff5200; color:white; padding:15px; border-radius:50%; font-size:1.5rem; border:none;">+</button>`;
}

// --- ACCOUNT VIEW HELPERS ---
function showMainAccount() {
    document.getElementById('main-account-view').classList.remove('hidden');
    ['inventory-view', 'orders-view', 'support-view'].forEach(id => document.getElementById(id).classList.add('hidden'));
    document.getElementById('account-nav').classList.remove('hidden');
    document.getElementById('account-back-btn').classList.add('hidden');
    document.getElementById('account-title').innerText = "Profile";
}

function openOrders() {
    document.getElementById('main-account-view').classList.add('hidden');
    document.getElementById('orders-view').classList.remove('hidden');
    document.getElementById('account-back-btn').classList.remove('hidden');
    document.getElementById('account-title').innerText = "Track Order"; 
    
    const list = document.getElementById('orders-list'); 
    list.innerHTML = '';
    
    let history = JSON.parse(localStorage.getItem('myOrderHistory')) || [];
    let allProducts = JSON.parse(localStorage.getItem('shopProducts')) || products;

    let allOrders = [...history]; 
    
    if (userOrders && userOrders.length > 0) {
        userOrders.forEach(mock => {
            const product = allProducts.find(p => p.id === mock.productId);
            if(product) {
                allOrders.push({
                    orderId: "MOCK-" + mock.productId,
                    status: mock.status,
                    date: mock.date,
                    items: [{ name: product.name, price: product.price, qty: 1, img: product.img }]
                });
            }
        });
    }

    if(allOrders.length === 0) {
        list.innerHTML = "<p style='text-align:center; margin-top:20px; color:#888;'>No orders yet.</p>";
        return;
    }

    allOrders.forEach(order => {
        let progressWidth = "0%";
        let s1="", s2="", s3="";
        
        if(order.status.includes("Placed")) {
            progressWidth = "10%"; 
            s1 = "active";
        } else if (order.status.includes("Arriving") || order.status.includes("Shipped")) {
            progressWidth = "50%";
            s1 = "active"; s2 = "active";
        } else if (order.status.includes("Delivered")) {
            progressWidth = "100%";
            s1 = "active"; s2 = "active"; s3 = "active";
        }

        let firstItem = order.items[0];
        let imgSrc = firstItem.img;
        if (!imgSrc) {
            const foundProduct = allProducts.find(p => p.name === firstItem.name);
            if (foundProduct) imgSrc = foundProduct.img;
        }
        if (!imgSrc) imgSrc = "https://cdn-icons-png.flaticon.com/512/1524/1524539.png";

        list.innerHTML += `
        <div class="order-card-new">
            <div class="order-header-row">
                <span><b>Order #${order.orderId}</b></span>
                <span class="order-status-text">${order.status}</span>
            </div>
            <div class="order-product-row">
                <img src="${imgSrc}" class="order-thumb" alt="Product">
                <div class="order-details">
                    <h4>${firstItem.name}</h4>
                    <div class="price">Price: ₹${firstItem.price}</div>
                </div>
            </div>
            
            <div class="track-bar">
                <div class="track-line"><div class="track-line-fill" style="width: ${progressWidth};"></div></div>
                <div class="track-step ${s1}">
                    <div class="dot"></div>Placed
                </div>
                <div class="track-step ${s2}">
                    <div class="dot"></div>Shipped
                </div>
                <div class="track-step ${s3}">
                    <div class="dot"></div>Delivered
                </div>
            </div>
        </div>`;
    });
}

function openSupport() {
    document.getElementById('main-account-view').classList.add('hidden');
    document.getElementById('support-view').classList.remove('hidden');
    document.getElementById('account-back-btn').classList.remove('hidden');
    document.getElementById('account-title').innerText = "Support Chat";
}
function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;
    const box = document.getElementById('chat-box');
    box.innerHTML += `<div class="msg user">${text}</div>`; input.value = '';
    setTimeout(() => { box.innerHTML += `<div class="msg bot">Support: Checking...</div>`; box.scrollTop = box.scrollHeight; }, 1000);
}

// --- UPDATED DARK MODE TOGGLE ---
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
}

function updateThemeIcon(isDark) {
    const icon = document.getElementById('theme-toggle-btn');
    if (icon) {
        if (isDark) {
            icon.classList.remove('fa-toggle-off');
            icon.classList.add('fa-toggle-on');
            icon.style.color = '#ff5200';
        } else {
            icon.classList.remove('fa-toggle-on');
            icon.classList.add('fa-toggle-off');
            icon.style.color = '#ccc';
        }
    }
}

// ==============================================
// PART 4: PRODUCT DETAILS & REVIEWS (UPDATED)
// ==============================================

function loadProductDetails(id) {
    const product = products.find(p => p.id === parseInt(id));
    if (product) {
        document.getElementById('p-name').innerText = product.name;
        document.getElementById('p-price').innerText = "₹" + product.price;
        document.getElementById('p-desc').innerText = product.desc;
        if(document.getElementById('p-image')) document.getElementById('p-image').src = product.img;
        
        let recent = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        if (!recent.includes(product.id)) { recent.unshift(product.id); localStorage.setItem('recentlyViewed', JSON.stringify(recent)); }

        const btn = document.querySelector('.add-to-cart-btn-lg');
        const buyBtn = document.getElementById('detail-buy-btn');
        if(product.qty !== undefined && product.qty <= 0) {
            btn.innerText = "OUT OF STOCK"; btn.disabled = true; btn.style.background = "#ccc"; buyBtn.style.display = 'none';
        } else {
            btn.innerText = "ADD TO CART"; btn.onclick = () => addToCart(product.id);
            buyBtn.style.display = 'block'; buyBtn.onclick = () => buyNow(product.id);
        }
        checkReviewStatus(product.id);
        renderReviews(product.id);
    }
}

// --- UPDATED REVIEW STATUS LOGIC ---
function checkReviewStatus(pid) {
    const order = userOrders.find(o => o.productId === pid);
    const box = document.getElementById('review-status-box');
    const form = document.getElementById('review-form');
    
    if(form) form.classList.add('hidden');
    if(!box) return;

    if (!order) {
        // Not Ordered yet
        box.innerHTML = `<div class="status-error" style="background:#ffebee; color:#d32f2f; padding:12px; border-radius: 8px; font-weight: bold; text-align: center;">Purchase Required to Review</div>`;
    } else {
        // Calculate difference properly using Date objects
        const orderDate = new Date(order.date);
        const currentDate = new Date();
        const diffTime = Math.abs(currentDate - orderDate);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)); 

        if (diffDays < 7) {
            // Waiting Period (Orange Box)
            const daysLeft = 7 - diffDays;
            box.innerHTML = `<div class="status-wait" style="background:#fff3e0; color:#ef6c00; padding:12px; border-radius: 8px; font-weight: bold;">Wait ${daysLeft} Days</div>`;
        } else {
            // Eligible (Green Box)
            box.innerHTML = `<div class="status-success" style="background:#e8f5e9; color:#2e7d32; padding:12px; border-radius: 8px; font-weight: bold;">Eligible to Review!</div>`;
            if(form) form.classList.remove('hidden');
        }
    }
}

function setRating(val) {
    document.getElementById('selected-rating').value = val;
    document.querySelectorAll('#star-container i').forEach((s, i) => {
        s.className = i < val ? 'fa-solid fa-star filled' : 'fa-regular fa-star';
    });
}
function submitReview() {
    const rating = document.getElementById('selected-rating').value;
    const text = document.getElementById('review-text').value;
    const pid = parseInt(new URLSearchParams(window.location.search).get('id'));
    if (rating == 0 || text.trim() === "") { alert("Write a review."); return; }
    let reviews = JSON.parse(localStorage.getItem('shopReviews')) || initialReviews;
    reviews.unshift({ productId: pid, user: "You", rating, text, date: new Date().toLocaleDateString() });
    localStorage.setItem('shopReviews', JSON.stringify(reviews));
    alert("Submitted!"); document.getElementById('review-form').classList.add('hidden'); renderReviews(pid);
}
function renderReviews(pid) {
    const list = document.getElementById('reviews-list');
    if(!list) return;
    let reviews = JSON.parse(localStorage.getItem('shopReviews')) || initialReviews;
    const productReviews = reviews.filter(r => r.productId === pid);
    list.innerHTML = productReviews.length ? '' : '<p>No reviews yet.</p>';
    productReviews.forEach(r => list.innerHTML += `<div class="review-card"><b>${r.user}</b> (${r.rating}★)<br>${r.text}</div>`);
}
function renderCategoryPage() {
    const type = new URLSearchParams(window.location.search).get('type');
    if(document.getElementById('page-title') && type) {
        document.getElementById('page-title').innerText = type.toUpperCase();
        renderProductGrid(products.filter(p => p.category === type), 'category-product-list');
    }
}
function filterSort(type) {
    const cat = new URLSearchParams(window.location.search).get('type');
    let filtered = products.filter(p => p.category === cat);
    if (type === 'low') filtered.sort((a, b) => a.price - b.price);
    if (type === 'high') filtered.sort((a, b) => b.price - a.price);
    renderProductGrid(filtered, 'category-product-list');
}