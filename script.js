
// LAPTOP PRODUCT DATA

const products = [
    {
        id: 1,
        name: "Dell Inspiron 15",
        brand: "Dell",
        price: 45000,
        oldPrice: 52000,
        rating: 4.5,
        description: "Intel Core i5, 8GB RAM, 512GB SSD",
        img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
    },
    {
        id: 2,
        name: "HP Pavilion 15",
        brand: "HP",
        price: 52000,
        oldPrice: 59000,
        rating: 4.6,
        description: "Intel Core i5, 16GB RAM, 512GB SSD",
        img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
    },
    {
        id: 3,
        name: "Lenovo ThinkPad E14",
        brand: "Lenovo",
        price: 60000,
        oldPrice: 68000,
        rating: 4.8,
        description: "Intel Core i7, 16GB RAM, 512GB SSD",
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 4,
        name: "Apple MacBook Air",
        brand: "Apple",
        price: 89900,
        oldPrice: 99900,
        rating: 4.9,
        description: "Apple M2, 8GB RAM, 256GB SSD",
        img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
    },
    {
        id: 5,
        name: "ASUS VivoBook 15",
        brand: "Asus",
        price: 48000,
        oldPrice: 55000,
        rating: 4.4,
        description: "Intel Core i5, 8GB RAM, 512GB SSD",
        img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
    },
    {
        id: 6,
        name: "Acer Aspire 7",
        brand: "Acer",
        price: 55000,
        oldPrice: 62000,
        rating: 4.5,
        description: "AMD Ryzen 5, 16GB RAM, 512GB SSD",
        img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600"
    }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");

const formatPrice = price =>
    "₹" + price.toLocaleString("en-IN");


// DISPLAY PRODUCTS

function displayProducts(list = products) {

    productList.innerHTML = "";

    document.getElementById("noProducts").style.display =
        list.length ? "none" : "block";

    list.forEach((product, index) => {

        const card = document.createElement("div");
        card.className = "product";
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.img}"
                     alt="${product.name}"
                     loading="lazy"
                     onerror="this.onerror=null;this.src='https://placehold.co/600x400/eaf0ff/2563eb?text=Laptop'">
            </div>

            <span class="brand">${product.brand}</span>

            <h3>${product.name}</h3>

            <div class="rating">
                ★★★★★ (${product.rating})
            </div>

            <p class="description">${product.description}</p>

            <div class="price">
                ${formatPrice(product.price)}
                <span class="old-price">
                    ${formatPrice(product.oldPrice)}
                </span>
            </div>

            <button class="add-btn"
                    onclick="addToCart(${product.id})">
                + Add To Cart
            </button>
        `;

        productList.appendChild(card);
    });
}


// ADD TO CART

function addToCart(id) {

    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to your cart!");
}


// UPDATE CART

function updateCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your cart is empty. Start shopping!
            </p>
        `;

    }

    cart.forEach(item => {

        subtotal += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>${formatPrice(item.price)} each</p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${item.id}, -1)">
                    -
                </button>

                <strong>${item.quantity}</strong>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

                <strong>
                    ${formatPrice(item.price * item.quantity)}
                </strong>

                <button class="remove-btn"
                        onclick="removeItem(${item.id})">
                    ✕
                </button>

            </div>
        `;

        cartItems.appendChild(div);

    });

    const delivery = subtotal > 0 ? 500 : 0;

    document.getElementById("cartCount").innerText = count;

    document.getElementById("subtotal").innerText =
        formatPrice(subtotal);

    document.getElementById("delivery").innerText =
        formatPrice(delivery);

    document.getElementById("totalPrice").innerText =
        formatPrice(subtotal + delivery);

}


// CHANGE QUANTITY

function changeQuantity(id, amount) {

    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    updateCart();
}


// REMOVE ITEM

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// SEARCH PRODUCTS

document.getElementById("searchInput")
    .addEventListener("input", filterProducts);


// FILTER BY BRAND

document.getElementById("brandFilter")
    .addEventListener("change", filterProducts);


// SORT PRODUCTS

document.getElementById("sortFilter")
    .addEventListener("change", filterProducts);


function filterProducts() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const brand = document.getElementById("brandFilter").value;

    const sort = document.getElementById("sortFilter").value;

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        const matchesBrand =
            brand === "all" || product.brand === brand;

        return matchesSearch && matchesBrand;

    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);

}


// SCROLL TO CART

function scrollToCart() {

    document.getElementById("cart")
        .scrollIntoView({ behavior: "smooth" });

}


// CHECKOUT BUTTON

document.getElementById("checkoutBtn")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty! Please add a laptop first.");

            return;
        }

        document.getElementById("checkout")
            .scrollIntoView({ behavior: "smooth" });

    });


// MOBILE MENU

function toggleMenu() {

    document.getElementById("navLinks")
        .classList.toggle("active");

}


// CLOSE MOBILE MENU WHEN LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});


// PLACE ORDER

document.getElementById("orderForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;
        }

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const city = document.getElementById("city").value.trim();

        const address = document.getElementById("address").value.trim();

        if (!name || !email || !phone || !city || !address) {

            alert("Please fill all required details.");

            return;
        }

        if (!/^[6-9][0-9]{9}$/.test(phone)) {

            alert("Please enter a valid 10-digit Indian mobile number.");

            return;
        }

        const orderId = "LAP" + Date.now().toString().slice(-8);

        document.getElementById("orderNumber").innerText =
            "Your Order ID: " + orderId;

        document.getElementById("successModal")
            .classList.add("show");

        // Reset cart and form

        cart = [];

        updateCart();

        this.reset();

    });


// CLOSE SUCCESS MODAL

function closeModal() {

    document.getElementById("successModal")
        .classList.remove("show");

    document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });

}


// INITIALIZE WEBSITE

displayProducts();

updateCart();



// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".feature, .product, .about-content, .about-image, .contact-cards div, .cart-box, .checkout-form"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
});

