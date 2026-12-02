async function getProducts() {
    
    let reponse= await fetch("https://fakestoreapi.com/products?utm_source=chatgpt.com")

    let data = reponse.json()

    let output=""

      data.forEach(function(product) {

        output += `
            <div class="product-card">
                <img src="${product.image}">
                <h3>${product.title}</h3>
                <h5>₹${(product.price)}</h5>
                <button>Add to Cart</button>
            </div>

        `;

    });
       document.getElementById("products").innerHTML = output;
}


let products = [];
let cart = [];


// GET HTML PRODUCTS
function getProducts() {

    let productCards = document.querySelectorAll("#products > div");

    products = Array.from(productCards);

    products.forEach(function(product, index) {

        let button = product.querySelector("button");

        button.onclick = function() {
            addToCart(index);
        };

    });

}


// ADD TO CART
function addToCart(id) {

    let product = products[id];

    cart.push(product);

    document.getElementById("cartCount").innerText = cart.length;

    showCart();
}


// SHOW CART AND TOTAL PRICE
function showCart() {

    let output = "";
    let total = 0;

    cart.forEach(function(product) {

        let priceText = product.querySelector("#price").innerText;

        let price = Number(priceText.replace(/[^0-9.]/g, ""));

        total = total + price;

        output += `
            <div>
                <h3>${product.querySelector("h3").innerText}</h3>
                <h4>₹${price.toFixed(2)}</h4>
            </div>
        `;

    });

    document.getElementById("cartItems").innerHTML = output;

    document.getElementById("total").innerText =
        "Total: ₹" + total.toFixed(2);

}


// SEARCH PRODUCTS
function searchProducts(searchText) {

    let search = searchText.toLowerCase().trim();

    products.forEach(function(product) {

        let name = product.querySelector("h3").innerText.toLowerCase();

        if (search === "" || name.includes(search)) {

            product.style.display = "";

        } else {

            product.style.display = "none";

        }

    });

}


// SEARCH INPUTS
window.addEventListener("DOMContentLoaded", function() {

    getProducts();

    let input1 = document.getElementById("input1");
    let input2 = document.getElementById("input2");

    // NAVBAR SEARCH
    input1.addEventListener("input", function() {

        input2.value = input1.value;

        searchProducts(input1.value);

    });

    // MAIN SEARCH
    input2.addEventListener("input", function() {

        input1.value = input2.value;

        searchProducts(input2.value);

    });

    // ENTER KEY
    input1.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            document.getElementById("parent4").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

    input2.addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            document.getElementById("parent4").scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});




