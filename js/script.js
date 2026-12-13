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