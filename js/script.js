
/* ==========================================
   TEHRAN RUNNING - INTERACTIVE JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Elements
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const searchBtn = document.getElementById("searchBtn");
    const cartBtn = document.querySelector(".cart-btn");
    const cartCount = document.getElementById("cartCount");
    const productGrid = document.getElementById("productGrid");
    const emptyMessage = document.getElementById("emptyMessage");
    const showAllBtn = document.getElementById("showAllProducts");

    // Data
    let cart = JSON.parse(localStorage.getItem("trCart")) || [];
    let favorites = JSON.parse(localStorage.getItem("trFavorites")) || [];

    let currentFilter = "all";

    // Save data
    function saveData() {
        localStorage.setItem("trCart", JSON.stringify(cart));
        localStorage.setItem("trFavorites", JSON.stringify(favorites));
    }

    // Update cart count
    function updateCartCount() {
        const total = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = total;
    }

    // Toast notification
    function showToast(message) {
        const oldToast = document.querySelector(".tr-toast");
        if (oldToast) oldToast.remove();

        const toast = document.createElement("div");
        toast.className = "tr-toast";
        toast.textContent = message;

        document.body.appendChild(toast);

        requestAnimationFrame(() => toast.classList.add("show"));

        setTimeout(() => {
            toast.classList.remove("show");
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    // Modal
    function openModal(content) {
        closeModal();

        const overlay = document.createElement("div");
        overlay.className = "tr-modal-overlay";

        overlay.innerHTML = `
            <div class="tr-modal">
                <button class="tr-close" aria-label="بستن">×</button>
                ${content}
            </div>
        `;

        document.body.appendChild(overlay);

        requestAnimationFrame(() => overlay.classList.add("show"));

        overlay.addEventListener("click", function (event) {
            if (
                event.target === overlay ||
                event.target.closest(".tr-close")
            ) {
                closeModal();
            }
        });

        return overlay;
    }

    function closeModal() {
        const overlay = document.querySelector(".tr-modal-overlay");

        if (overlay) overlay.remove();
    }

    // Mobile menu
    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("show");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "×" : "☰";

        });

        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", function () {

                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.textContent = "☰";

            });

        });
    }

    // Active navigation
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", function () {

            document.querySelectorAll(".nav-links a")
                .forEach(item => item.classList.remove("active"));

            this.classList.add("active");

        });

    });

    // Get products
    function getProducts() {

        return [...document.querySelectorAll(".product-card")].map(card => {

            const name = card.querySelector("h3").textContent.trim();

            const priceText = card.querySelector(".product-bottom strong")
                .textContent.trim();

            const price = Number(
                priceText.replace(/[^\d]/g, "")
            );

            return {
                name,
                price,
                category: card.dataset.category,
                image: card.querySelector("img").getAttribute("src"),
                card
            };

        });
    }

    // Category filtering
    function filterProducts(category) {

        currentFilter = category;

        const products = getProducts();

        let visibleCount = 0;

        products.forEach(product => {

            const shouldShow =
                category === "all" ||
                product.category === category;

            product.card.style.display = shouldShow ? "" : "none";

            if (shouldShow) visibleCount++;

        });

        emptyMessage.hidden = visibleCount !== 0;

    }

    document.querySelectorAll(".category-card").forEach(button => {

        button.addEventListener("click", function () {

            const category = this.dataset.filter;

            filterProducts(category);

            document.getElementById("products")
                .scrollIntoView({ behavior: "smooth" });

        });

    });

    // Show all products
    if (showAllBtn) {

        showAllBtn.addEventListener("click", function (event) {

            event.preventDefault();

            filterProducts("all");

            document.getElementById("products")
                .scrollIntoView({ behavior: "smooth" });

        });

    }

    // Add product to cart
    function addToCart(product) {

        const existing = cart.find(item => item.name === product.name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        saveData();
        updateCartCount();

        showToast("محصول به سبد خرید اضافه شد");

    }

    document.querySelectorAll(".add-cart").forEach(button => {

        button.addEventListener("click", function () {

            const card = this.closest(".product-card");

            const product = getProducts().find(
                item => item.card === card
            );

            if (product) addToCart(product);

        });

    });

    // Favorites
    document.querySelectorAll(".favorite-btn").forEach(button => {

        const card = button.closest(".product-card");
        const name = card.querySelector("h3").textContent.trim();

        if (favorites.includes(name)) {
            button.classList.add("liked");
            button.textContent = "♥";
        }

        button.addEventListener("click", function () {

            if (favorites.includes(name)) {

                favorites = favorites.filter(item => item !== name);

                button.classList.remove("liked");
                button.textContent = "♡";

                showToast("از علاقه‌مندی‌ها حذف شد");

            } else {

                favorites.push(name);

                button.classList.add("liked");
                button.textContent = "♥";

                showToast("به علاقه‌مندی‌ها اضافه شد");

            }

            saveData();

        });

    });

    // Cart modal
    function renderCart() {

        let content = `
            <h2>سبد خرید شما</h2>
            <p class="modal-subtitle">محصولات انتخاب‌شده</p>
        `;

        if (cart.length === 0) {

            content += `
                <div class="cart-empty">
                    <div>🛒</div>
                    <h3>سبد خرید شما خالی است</h3>
                    <p>هنوز محصولی انتخاب نکرده‌اید.</p>
                </div>
            `;

        } else {

            content += `<div class="cart-items">`;

            cart.forEach((item, index) => {

                content += `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${item.name}">

                        <div class="cart-item-info">
                            <h3>${item.name}</h3>

                            <strong>
                                ${item.price.toLocaleString("fa-IR")}
                                تومان
                            </strong>

                            <div class="quantity-controls">

                                <button data-action="increase"
                                        data-index="${index}">+</button>

                                <span>${item.quantity}</span>

                                <button data-action="decrease"
                                        data-index="${index}">−</button>

                            </div>
                        </div>

                        <button class="remove-item"
                                data-action="remove"
                                data-index="${index}">
                            حذف
                        </button>
                    </div>
                `;

            });

            content += `</div>`;

            const total = cart.reduce(
                (sum, item) => sum + item.price * item.quantity,
                0
            );

            content += `
                <div class="cart-total">
                    <span>مجموع خرید:</span>
                    <strong>${total.toLocaleString("fa-IR")} تومان</strong>
                </div>

                <button class="checkout-btn">
                    ادامه فرایند خرید
                </button>
            `;

        }

        const overlay = openModal(content);

        // Cart actions
        overlay.querySelectorAll("[data-action]").forEach(button => {

            button.addEventListener("click", function () {

                const index = Number(this.dataset.index);
                const action = this.dataset.action;

                if (action === "increase") {
                    cart[index].quantity++;
                }

                if (action === "decrease") {

                    cart[index].quantity--;

                    if (cart[index].quantity <= 0) {
                        cart.splice(index, 1);
                    }

                }

                if (action === "remove") {
                    cart.splice(index, 1);
                }

                saveData();
                updateCartCount();
                renderCart();

            });

        });

        // Checkout
        const checkout = overlay.querySelector(".checkout-btn");

        if (checkout) {

            checkout.addEventListener("click", function () {

                showToast("اتصال به درگاه پرداخت هنوز راه‌اندازی نشده است.");

            });

        }

    }

    // Open cart
    if (cartBtn) {

        cartBtn.addEventListener("click", function () {
            renderCart();
        });

    }

    // Search
    if (searchBtn) {

        searchBtn.addEventListener("click", function () {

            const overlay = openModal(`
                <h2>جستجوی محصولات</h2>

                <p class="modal-subtitle">
                    نام کتونی موردنظر خود را وارد کنید.
                </p>

                <input
                    type="search"
                    class="search-input"
                    placeholder="مثلاً کتونی سفید..."
                    autofocus
                >

                <div class="search-results"></div>
            `);

            const input = overlay.querySelector(".search-input");
            const results = overlay.querySelector(".search-results");

            input.focus();

            input.addEventListener("input", function () {

                const query = this.value.trim().toLowerCase();

                results.innerHTML = "";

                if (!query) return;

                const matches = getProducts().filter(product =>
                    product.name.toLowerCase().includes(query)
                );

                if (matches.length === 0) {

                    results.innerHTML = `
                        <p class="no-results">
                            محصولی پیدا نشد.
                        </p>
                    `;

                    return;

                }

                matches.forEach(product => {

                    const item = document.createElement("button");

                    item.className = "search-result";
                    item.textContent = product.name;

                    item.addEventListener("click", function () {

                        closeModal();

                        filterProducts("all");

                        product.card.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    });

                    results.appendChild(item);

                });

            });

        });

    }

    // Account
    const accountBtn = document.querySelector(
        '.icon-btn[aria-label="حساب کاربری"]'
    );

    if (accountBtn) {

        accountBtn.addEventListener("click", function () {

            const overlay = openModal(`
                <h2>ورود به حساب کاربری</h2>

                <p class="modal-subtitle">
                    برای ادامه، اطلاعات خود را وارد کنید.
                </p>

                <form class="account-form">

                    <label>شماره موبایل</label>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="09xxxxxxxxx"
                        pattern="09[0-9]{9}"
                        maxlength="11"
                        required
                    >

                    <button type="submit" class="checkout-btn">
                        ادامه
                    </button>

                </form>
            `);

            const form = overlay.querySelector(".account-form");

            form.addEventListener("submit", function (event) {

                event.preventDefault();

                showToast("سیستم ورود واقعی نیازمند بک‌اند است.");

                closeModal();

            });

        });

    }

    // Close modal with Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeModal();
        }

    });

    // Initial state
    updateCartCount();

    console.log("Tehran Running is ready!");

});
