
// ==============================
// TEHRAN RUNNING PRODUCTS
// ==============================

const products = [

    {
        id: 1,
        name: "کتونی رانینگ مدل سفید",
        category: "running",
        price: 3590000,
        rating: 4.9,
        sales: 120,
        rank: 1,
        image: "images/shoe-1.jpg",
        badge: "جدید"
    },

    {
        id: 2,
        name: "کتونی اسپرت مشکی",
        category: "sport",
        price: 3990000,
        rating: 4.8,
        sales: 95,
        rank: 2,
        image: "images/shoe-2.jpg",
        badge: "پرفروش"
    },

    {
        id: 3,
        name: "کتونی روزمره سفید",
        category: "daily",
        price: 2990000,
        rating: 4.6,
        sales: 80,
        rank: 3,
        image: "images/shoe-3.jpg",
        badge: "تخفیف ویژه"
    },

    {
        id: 4,
        name: "کتونی کالکشن خاص",
        category: "special",
        price: 4290000,
        rating: 4.7,
        sales: 65,
        rank: 4,
        image: "images/shoe-4.jpg",
        badge: "جدید"
    }

];

let activeFilter = "all";
let searchText = "";

const grid = document.getElementById("allProductsGrid");
const searchInput = document.getElementById("productSearch");
const sortSelect = document.getElementById("sortProducts");
const countText = document.getElementById("productCount");
const emptyMessage = document.getElementById("shopEmpty");

let cartCount = 0;

// FORMAT PRICE

function formatPrice(price) {
    return price.toLocaleString("fa-IR") + " تومان";
}

// DISPLAY PRODUCTS

function displayProducts() {

    let filteredProducts = products.filter(function(product) {

        const categoryMatch =
            activeFilter === "all" ||
            product.category === activeFilter;

        const searchMatch =
            product.name.includes(searchText);

        return categoryMatch && searchMatch;
    });

    // SORT PRODUCTS

    const sortValue = sortSelect.value;

    if (sortValue === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    else if (sortValue === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    else if (sortValue === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    else if (sortValue === "popular") {
        filteredProducts.sort((a, b) => b.sales - a.sales);
    }

    else if (sortValue === "newest") {
        filteredProducts.sort((a, b) => b.id - a.id);
    }

    countText.textContent =
        filteredProducts.length.toLocaleString("fa-IR") +
        " محصول";

    grid.innerHTML = "";

    if (filteredProducts.length === 0) {
        emptyMessage.hidden = false;
        return;
    }

    emptyMessage.hidden = true;

    // CREATE PRODUCT CARDS

    filteredProducts.forEach(function(product, index) {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">

                <span class="product-badge">
                    ${product.badge}
                </span>

                <button class="favorite-btn"
                    aria-label="افزودن به علاقه‌مندی‌ها">
                    ♡
                </button>

                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

            </div>

            <div class="product-info">

                <span class="product-rank">
                    رتبه ${index + 1}
                </span>

                <div class="product-rating">

                    <span class="rating-stars">★★★★★</span>

                    <span class="rating-number">
                        ${product.rating.toLocaleString("fa-IR")}
                    </span>

                </div>

                <span class="product-category">
                    ${product.category.toUpperCase()} COLLECTION
                </span>

                <h3>${product.name}</h3>

                <div class="product-bottom">

                    <strong>
                        ${formatPrice(product.price)}
                    </strong>

                    <button class="add-cart"
                        data-id="${product.id}"
                        aria-label="افزودن به سبد خرید">
                        +
                    </button>

                </div>

            </div>
        `;

        grid.appendChild(card);

    });

}

// FILTER BUTTONS

document.querySelectorAll(".filter-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll(".filter-btn").forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        activeFilter = this.dataset.filter;

        displayProducts();

    });

});

// SEARCH

searchInput.addEventListener("input", function() {

    searchText = this.value.trim();

    displayProducts();

});

// SORT

sortSelect.addEventListener("change", displayProducts);

// CART

grid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-cart");

    if (button) {

        cartCount++;

        document.getElementById("cartCount").textContent =
            cartCount.toLocaleString("fa-IR");

        button.textContent = "✓";

        setTimeout(function() {
            button.textContent = "+";
        }, 700);

    }

});

// FAVORITES

grid.addEventListener("click", function(event) {

    const button = event.target.closest(".favorite-btn");

    if (button) {
        button.classList.toggle("liked");

        button.textContent =
            button.classList.contains("liked") ? "♥" : "♡";
    }

});

// INITIAL DISPLAY

displayProducts();
