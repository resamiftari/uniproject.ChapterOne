/*
   CHAPTERONE - GENERAL FUNCTIONS
 */

const CART_KEY = "chapterOneCart";

function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    document.querySelectorAll("#cart-count").forEach(element => {
        element.textContent = totalItems;
    });
}

/* 
   ADD TO CART
 */

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function () {
        const id = this.dataset.id;
        const title = this.dataset.title;
        const price = Number(this.dataset.price);

        let cart = getCart();

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: id,
                title: title,
                price: price,
                quantity: 1
            });
        }

        saveCart(cart);

        const originalText = this.textContent;
        this.textContent = "Added!";

        setTimeout(() => {
            this.textContent = originalText;
        }, 1000);
    });
});
/* 
   CART PAGE
 */

function displayCart() {
    const cartItemsContainer = document.getElementById("cart-items");

    if (!cartItemsContainer) {
        return;
    }

    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-message">
                <h2>Your cart is empty.</h2>
                <p>Explore our books and lifestyle products.</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div>
                    <h3>${item.title}</h3>
                    <p>€${item.price.toFixed(2)} each</p>

                    <div class="cart-item-actions">
                        <button class="quantity-btn decrease-btn"
                            data-id="${item.id}">−</button>

                        <span>${item.quantity}</span>

                        <button class="quantity-btn increase-btn"
                            data-id="${item.id}">+</button>

                        <button class="remove-btn"
                            data-id="${item.id}">Remove</button>
                    </div>
                </div>

                <p class="cart-item-price">
                    €${(item.price * item.quantity).toFixed(2)}
                </p>
            `;

            cartItemsContainer.appendChild(cartItem);
        });
    }

    updateCartTotal();
    updateCartCount();
}

function updateCartTotal() {
    const totalElement = document.getElementById("cart-total");

    if (!totalElement) {
        return;
    }

    const cart = getCart();

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    totalElement.textContent = `€${total.toFixed(2)}`;
}

const cartItemsContainer = document.getElementById("cart-items");

if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", function (event) {
        const id = event.target.dataset.id;

        if (!id) {
            return;
        }

        let cart = getCart();

        if (event.target.classList.contains("increase-btn")) {
            const item = cart.find(item => item.id === id);

            if (item) {
                item.quantity++;
            }
        }

        if (event.target.classList.contains("decrease-btn")) {
            const item = cart.find(item => item.id === id);

            if (item) {
                item.quantity--;

                if (item.quantity <= 0) {
                    cart = cart.filter(item => item.id !== id);
                }
            }
        }

        if (event.target.classList.contains("remove-btn")) {
            cart = cart.filter(item => item.id !== id);
        }

        saveCart(cart);
        displayCart();
    });
}

/* 
   CHECKOUT BUTTON
 */

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
        const cart = getCart();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert("Thank you! Your order has been prepared.");

        localStorage.removeItem(CART_KEY);

        displayCart();
        updateCartCount();
    });
}

/* 
   BOOK SEARCH
 */

const bookSearch = document.getElementById("search-book");

if (bookSearch) {
    bookSearch.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase();

        const books = document.querySelectorAll(".book-card");
        let visibleBooks = 0;

        books.forEach(book => {
            const title = book.querySelector("h2, h3")?.textContent.toLowerCase() || "";
            const author = book.querySelector(".author")?.textContent.toLowerCase() || "";

            const matches =
                title.includes(searchValue) ||
                author.includes(searchValue);

            book.style.display = matches ? "" : "none";

            if (matches) {
                visibleBooks++;
            }
        });

        const noBooks = document.getElementById("no-books");

        if (noBooks) {
            noBooks.classList.toggle("hidden", visibleBooks !== 0);
        }
    });
}

/* 
   SHOP SEARCH AND CATEGORY FILTER
 */

const shopSearch = document.getElementById("shop-search");
const shopCategory = document.getElementById("shop-category");

function filterShopProducts() {
    const searchValue = shopSearch ? shopSearch.value.toLowerCase() : "";
    const selectedCategory = shopCategory ? shopCategory.value : "all";

    const products = document.querySelectorAll(".product-card");

    let visibleProducts = 0;

    products.forEach(product => {
        const title = product.querySelector("h2, h3")?.textContent.toLowerCase() || "";
        const category = product.dataset.category;

        const matchesSearch = title.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        const shouldShow = matchesSearch && matchesCategory;

        product.style.display = shouldShow ? "" : "none";

        if (shouldShow) {
            visibleProducts++;
        }
    });

    const noProducts = document.getElementById("no-products");

    if (noProducts) {
        noProducts.classList.toggle("hidden", visibleProducts !== 0);
    }
}

if (shopSearch) {
    shopSearch.addEventListener("input", filterShopProducts);
}

if (shopCategory) {
    shopCategory.addEventListener("change", filterShopProducts);
}

/* 
   HOME PAGE SLIDER
*/

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        slides[index].classList.add("active");
    }

    const nextButton = document.getElementById("next-slide");
    const previousButton = document.getElementById("prev-slide");

    if (nextButton) {
        nextButton.addEventListener("click", function () {
            currentSlide++;

            if (currentSlide >= slides.length) {
                currentSlide = 0;
            }

            showSlide(currentSlide);
        });
    }

    if (previousButton) {
        previousButton.addEventListener("click", function () {
            currentSlide--;

            if (currentSlide < 0) {
                currentSlide = slides.length - 1;
            }

            showSlide(currentSlide);
        });
    }
}

/* 
   REGISTER
*/

const registerForm = document.getElementById("register-form");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("register-name").value.trim();
        const email = document.getElementById("register-email").value.trim().toLowerCase();
        const password = document.getElementById("register-password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const message = document.getElementById("register-message");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "#A33B32";
            return;
        }

        let users = JSON.parse(localStorage.getItem("chapterOneUsers")) || [];

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            message.textContent = "This email is already registered.";
            message.style.color = "#A33B32";
            return;
        }

        users.push({
            name: name,
            email: email,
            password: password
        });

        localStorage.setItem("chapterOneUsers", JSON.stringify(users));

        message.textContent = "Account created successfully! You can now login.";
        message.style.color = "#47734A";

        registerForm.reset();
    });
}


/* 
   LOGIN
 */

const loginForm = document.getElementById("login-form");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;
        const message = document.getElementById("login-message");

        const users = JSON.parse(localStorage.getItem("chapterOneUsers")) || [];

        const foundUser = users.find(user => {
            return user.email === email && user.password === password;
        });

        if (foundUser) {
            message.textContent = `Welcome, ${foundUser.name}!`;
            message.style.color = "#47734A";
        } else {
            message.textContent = "Incorrect email or password.";
            message.style.color = "#A33B32";
        }
    });
}

/* =====================================
   INITIALIZE WEBSITE
===================================== */

updateCartCount();
displayCart();

