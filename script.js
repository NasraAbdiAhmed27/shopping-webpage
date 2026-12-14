let cartCount = 0;

function addToCart() {
    cartCount++;

    document.getElementById("message").innerHTML =
        "You have " + cartCount + " item(s) in your cart.";
} 