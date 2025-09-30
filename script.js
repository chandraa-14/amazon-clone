// ------------------------
// SEARCH FUNCTIONALITY
// ------------------------
const searchInput = document.querySelector(".search-input");
const searchButton = document.querySelector(".search-icon");

searchButton.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) {
        alert(`Searching for: "${query}"`);
    } else {
        alert("Please enter a search term.");
    }
});

// ------------------------
// PANEL TOGGLE
// ------------------------
const panelAll = document.querySelector(".panel-all");
const panelOps = document.querySelector(".panel-ops");

panelAll.addEventListener("click", () => {
    panelOps.classList.toggle("show");
});

// ------------------------
// ADD TO CART FUNCTIONALITY
// ------------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".box-content").forEach((box, index) => {
    // Create Add to Cart button dynamically
    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.classList.add("add-to-cart");
    box.appendChild(button);

    button.addEventListener("click", () => {
        const productName = box.querySelector("h2").textContent;
        cart.push({ id: index, name: productName });
        localStorage.setItem("cart", JSON.stringify(cart));
        alert(`${productName} added to cart!`);
        updateCartCount();
    });
});

// Update cart count (optional, shows number of items in cart)
const navCart = document.querySelector(".nav-cart");
function updateCartCount() {
    let count = cart.length;
    navCart.querySelector(".cart-count")?.remove();
    if (count > 0) {
        const span = document.createElement("span");
        span.classList.add("cart-count");
        span.textContent = ` (${count})`;
        navCart.appendChild(span);
    }
}
updateCartCount();

// ------------------------
// STICKY NAVBAR
// ------------------------
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }
});

// ------------------------
// HERO LINK CLICK
// ------------------------
const heroLink = document.querySelector(".hero-section a");
if(heroLink){
    heroLink.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Redirecting to amazon.in (simulation)");
    });
}

// ------------------------
// OPTIONAL: CLEAR CART (for testing)
// ------------------------
const clearCart = () => {
    localStorage.removeItem("cart");
    cart = [];
    updateCartCount();
};
