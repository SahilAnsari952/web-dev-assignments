// Product cards generated dynamically from a JavaScript array (DOM manipulation)

const products = [
    {
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        rating: 4.5,
        image: "images/headphones.jpg",
        description: "Over-ear Bluetooth headphones with deep bass and 30 hours of battery life."
    },
    {
        name: "Smart Watch",
        category: "Electronics",
        price: 3999,
        rating: 4.2,
        image: "images/smartwatch.jpg",
        description: "Track your fitness, heart rate and notifications right from your wrist."
    },
    {
        name: "Running Shoes",
        category: "Fashion",
        price: 1899,
        rating: 4.0,
        image: "images/shoes.jpg",
        description: "Lightweight, breathable running shoes with cushioned soles for daily runs."
    },
    {
        name: "Leather Backpack",
        category: "Bags",
        price: 2199,
        rating: 4.3,
        image: "images/backpack.jpg",
        description: "Stylish backpack with a padded laptop pocket, ideal for college and travel."
    },
    {
        name: "Coffee Beans",
        category: "Grocery",
        price: 599,
        rating: 4.7,
        image: "images/coffee.jpg",
        description: "Freshly roasted Arabica coffee beans with a rich and smooth flavour."
    },
    {
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 1299,
        rating: 4.1,
        image: "images/speaker.jpg",
        description: "Portable, water-resistant speaker with powerful sound and 12-hour playback."
    }
];

// Build a star string like ★★★★½ from a rating
function getStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - (half ? 1 : 0));
}

const container = document.getElementById("productContainer");

products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;

    const body = document.createElement("div");
    body.className = "card-body";

    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = product.category;

    const title = document.createElement("h2");
    title.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "₹" + product.price.toLocaleString("en-IN");

    const rating = document.createElement("p");
    rating.className = "rating";
    rating.innerHTML = `${getStars(product.rating)} <span>(${product.rating})</span>`;

    const desc = document.createElement("p");
    desc.className = "description";
    desc.textContent = product.description;

    const button = document.createElement("button");
    button.className = "buy-btn";
    button.textContent = "Buy Now";
    button.addEventListener("click", () => alert(`You selected: ${product.name}`));

    body.append(badge, title, price, rating, desc, button);
    card.append(img, body);
    container.appendChild(card);
});
