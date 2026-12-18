// ShopEase – E-Commerce website using the Fake Store API
// Uses fetch() + async/await and the array methods map(), filter(), reduce() and sort().

const API_URL = "https://fakestoreapi.com/products";
const PAGE_SIZE = 8;
const CART_KEY = "shopEaseCart";

let allProducts = [];
let visibleCount = PAGE_SIZE;
let activeCategory = "all";
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

const grid = document.getElementById("productGrid");
const statusBox = document.getElementById("status");
const showing = document.getElementById("showing");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const categoriesBox = document.getElementById("categories");
const loadMoreBtn = document.getElementById("loadMore");
const toast = document.getElementById("toast");

// ---------------- Fetch products ----------------
async function loadProducts() {
    showStatus("loading", "⏳ Loading products...");
    grid.innerHTML = "";
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("HTTP " + response.status);
        allProducts = await response.json();
        hideStatus();
        buildCategories();
        render();
    } catch (error) {
        showStatus("error", "Failed to load products. Please check your internet connection.", true);
        showing.textContent = "";
        loadMoreBtn.classList.add("hidden");
    }
}

function showStatus(type, text, withRetry = false) {
    statusBox.className = "status " + type;
    statusBox.innerHTML = text + (withRetry ? '<button id="retryBtn">Try Again</button>' : "");
    if (withRetry) document.getElementById("retryBtn").addEventListener("click", loadProducts);
}

function hideStatus() {
    statusBox.className = "status hidden";
}

// ---------------- Categories ----------------
function buildCategories() {
    const categories = [...new Set(allProducts.map((p) => p.category))];
    categoriesBox.innerHTML =
        '<button class="cat-btn active" data-category="all">All</button>' +
        categories.map((c) => `<button class="cat-btn" data-category="${c}">${c}</button>`).join("");
}

categoriesBox.addEventListener("click", (e) => {
    if (!e.target.classList.contains("cat-btn")) return;
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
    e.target.classList.add("active");
    activeCategory = e.target.dataset.category;
    visibleCount = PAGE_SIZE;
    render();
});

// ---------------- Filter + sort + render ----------------
function getFilteredProducts() {
    const term = searchInput.value.trim().toLowerCase();

    let list = allProducts
        .filter((p) => activeCategory === "all" || p.category === activeCategory)
        .filter((p) => p.title.toLowerCase().includes(term));

    switch (sortSelect.value) {
        case "price-asc":
            list = [...list].sort((a, b) => a.price - b.price);
            break;
        case "price-desc":
            list = [...list].sort((a, b) => b.price - a.price);
            break;
        case "name-asc":
            list = [...list].sort((a, b) => a.title.localeCompare(b.title));
            break;
    }
    return list;
}

function render() {
    const list = getFilteredProducts();
    const pageItems = list.slice(0, visibleCount);

    if (list.length === 0) {
        grid.innerHTML = "";
        showing.textContent = "";
        showStatus("empty", "No products found. Try a different search or category.");
        loadMoreBtn.classList.add("hidden");
        return;
    }

    hideStatus();
    showing.textContent = `Showing ${pageItems.length} of ${list.length} products`;

    grid.innerHTML = pageItems.map((p) => {
        const inCart = cart.some((item) => item.id === p.id);
        return `
        <div class="card">
            <img src="${p.image}" alt="${p.title}" loading="lazy">
            <p class="category">${p.category}</p>
            <h3 class="title" title="${p.title}">${p.title}</h3>
            <p class="price">$${p.price.toFixed(2)}</p>
            <button class="add-btn ${inCart ? "added" : ""}" data-id="${p.id}">
                ${inCart ? "Added ✓ (add more)" : "Add to Cart"}
            </button>
        </div>`;
    }).join("");

    loadMoreBtn.classList.toggle("hidden", visibleCount >= list.length);
}

searchInput.addEventListener("input", () => {
    visibleCount = PAGE_SIZE;
    render();
});

sortSelect.addEventListener("change", render);

loadMoreBtn.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    render();
});

grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if (btn) addToCart(Number(btn.dataset.id));
});

// ---------------- Cart ----------------
function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartUI();
}

function addToCart(id) {
    const product = allProducts.find((p) => p.id === id);
    const existing = cart.find((item) => item.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: product.id, title: product.title, price: product.price, image: product.image, qty: 1 });
    }
    saveCart();
    render();
    showToast(`Added to cart: ${product.title.slice(0, 40)}...`);
}

function changeQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    saveCart();
    render();
}

function removeFromCart(id) {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    render();
}

function updateCartUI() {
    // reduce() for item count and total price
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    document.getElementById("cartCount").textContent = count;
    document.getElementById("cartTotalHeader").textContent = "$" + total.toFixed(2);
    document.getElementById("drawerCount").textContent = count;
    document.getElementById("drawerTotal").textContent = "$" + total.toFixed(2);

    const box = document.getElementById("cartItems");
    if (cart.length === 0) {
        box.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        return;
    }
    box.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="info">
                <p>${item.title}</p>
                <p><strong>$${item.price.toFixed(2)}</strong> × ${item.qty} = $${(item.price * item.qty).toFixed(2)}</p>
                <div class="qty">
                    <button onclick="changeQty(${item.id}, -1)">−</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>`).join("");
}

// Drawer open / close
const drawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

function openCart() {
    drawer.classList.add("open");
    overlay.classList.remove("hidden");
}

function closeCart() {
    drawer.classList.remove("open");
    overlay.classList.add("hidden");
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.getElementById("clearCart").addEventListener("click", () => {
    cart = [];
    saveCart();
    render();
});

// ---------------- Toast ----------------
let toastTimer;
function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

updateCartUI();
loadProducts();
