// ================= MOBILE NAVBAR =================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});


// ================= ADD TO CART =================

const buyButtons = document.querySelectorAll(".buy-btn");
const cartCount = document.getElementById("cart-count");


// ambil data cart dari localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];


// update angka cart
cartCount.innerText = cart.length;


// tombol add to cart
buyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productCard = button.parentElement;

        const productName =
            productCard.querySelector("h3").innerText;

        const productPrice =
            productCard.querySelector(".price").innerText;

        const productImage =
            productCard.querySelector("img").src;


        // object product
        const product = {
            name: productName,
            price: productPrice,
            image: productImage
        };

        // masukin ke cart
        cart.push(product);

        // simpan ke localStorage
        localStorage.setItem("cart", JSON.stringify(cart));

        // update angka
        cartCount.innerText = cart.length;

        // animasi button
        button.innerText = "Menambahkan ✅";

        setTimeout(() => {
            button.innerText = "Tambahkan Keranjang";
        }, 1500);

    });

});