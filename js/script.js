// Cart count
// Get all Add to Cart buttons
// Select all Add to Cart buttons
const buttons = document.querySelectorAll(".add-to-cart");

// Load existing cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add event listener to every button
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const product = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        // Add product to cart
        cart.push(product);

        // Save cart
        localStorage.setItem("cart", JSON.stringify(cart));

        // Confirmation message
        alert(product.name + " added to cart!");

    });

});
function updateCartCount() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if(cartCount){

        cartCount.textContent = cart.length;

    }

}

updateCartCount();
const search = document.getElementById("search");

if(search){

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase();

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

const name=card.querySelector("h3").textContent.toLowerCase();

if(name.includes(value)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

}