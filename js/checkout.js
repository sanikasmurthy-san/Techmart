document.getElementById("checkout-form").addEventListener("submit", function(event){

event.preventDefault();

const address={

name:document.getElementById("name").value,

phone:document.getElementById("phone").value,

email:document.getElementById("email").value,

street:document.getElementById("street").value,

city:document.getElementById("city").value,

state:document.getElementById("state").value,

pincode:document.getElementById("pincode").value,

payment:document.querySelector('input[name="payment"]:checked').value

};

localStorage.setItem("deliveryAddress",JSON.stringify(address));

alert("🎉 Order Placed Successfully!");

localStorage.removeItem("cart");

window.location.href="index.html";

});