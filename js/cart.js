// Get cart from localStorage
// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const clearCartBtn = document.getElementById("clear-cart");

// Display cart items
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<h2>Your cart is empty.</h2>";
        return;
    }

    let total = 0;

    cart.forEach((product, index) => {

        total += product.price;

        const item = document.createElement("div");

        item.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price.toLocaleString()}</p>
            <button class="remove-btn" data-index="${index}">Remove</button>
            <hr>
        `;

        cartItems.appendChild(item);

    });

    // Display total
    const totalElement = document.createElement("h2");
    totalElement.textContent = "Total: ₹" + total.toLocaleString();
    cartItems.appendChild(totalElement);

    // Add Remove button functionality
    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach(button => {

        button.addEventListener("click", () => {

            const index = button.dataset.index;

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();

        });

    });

}

// Clear Cart button
clearCartBtn.addEventListener("click", () => {

    localStorage.removeItem("cart");

    cart = [];

    displayCart();

});

// Show cart when page loads
displayCart();