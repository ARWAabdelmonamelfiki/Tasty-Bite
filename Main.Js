// ================= NAVBAR ACTIVE LINKS =================
document.addEventListener("DOMContentLoaded", function () {

    const links = document.querySelectorAll(".navbar ul li a");

    links.forEach(link => {
        link.addEventListener("click", function () {
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

});


// ================= CART SYSTEM =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.addEventListener("click", function () {

        let name = this.getAttribute("data-name");
        let price = this.getAttribute("data-price");
        let img = this.getAttribute("data-img");

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({
                name,
                price: parseFloat(price),
                img,
                qty: 1
            });
        }

        saveCart();
        alert("Item added to cart 🛒");
    });
});

// SAVE CART
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// RENDER CART
function renderCart() {
    let container = document.querySelector(".cart-container");
    let totalBox = document.querySelector(".cart-total h3");

    if (!container) return;

    container.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.qty;

        container.innerHTML += `
        <div class="cart-item">
            <img src="${item.img}">
            <div>
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
                <div>
                    <button class="minus" data-index="${index}">-</button>
                    <span>${item.qty}</span>
                    <button class="plus" data-index="${index}">+</button>
                </div>
            </div>
            <button class="remove" data-index="${index}">Remove</button>
        </div>
        `;
    });

    if (totalBox) {
        totalBox.innerText = "Total: $" + total.toFixed(2);
    }

    attachCartEvents();
}

// CART EVENTS
function attachCartEvents() {

    document.querySelectorAll(".remove").forEach(btn => {
        btn.onclick = function () {
            let i = this.getAttribute("data-index");
            cart.splice(i, 1);
            saveCart();
            renderCart();
        };
    });

    document.querySelectorAll(".plus").forEach(btn => {
        btn.onclick = function () {
            let i = this.getAttribute("data-index");
            cart[i].qty += 1;
            saveCart();
            renderCart();
        };
    });

    document.querySelectorAll(".minus").forEach(btn => {
        btn.onclick = function () {
            let i = this.getAttribute("data-index");

            if (cart[i].qty > 1) {
                cart[i].qty -= 1;
            } else {
                cart.splice(i, 1);
            }

            saveCart();
            renderCart();
        };
    });
}

// INIT CART
saveCart();
renderCart();


// ================= CONTACT FORM =================
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-right form");

    if (!form) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name");
        const guests = document.getElementById("guests");
        const date = document.getElementById("date");
        const time = document.getElementById("time");
        const phone = document.getElementById("phone");

        if (!name || !guests || !date || !time || !phone) {
            console.log("❌ Missing input");
            return;
        }

        if (!name.value || !guests.value || !date.value || !time.value || !phone.value) {
            alert("⚠️ Please fill all fields first!");
            return;
        }

        alert(`🎉 Table Booked Successfully!
Name: ${name.value}
Guests: ${guests.value}
Date: ${date.value}
Time: ${time.value}`);

        form.reset();
    });

});


// ================= LOGIN SYSTEM =================
document.addEventListener("DOMContentLoaded", function () {

    const emailInput = document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('input[type="password"]');
    const button = document.querySelector(".login-card button");

    if (!button) return;

    button.addEventListener("click", function (e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (email === "" || password === "") {
            alert("⚠️ Please fill in all fields!");
            return;
        }

        if (!email.includes("@")) {
            alert("⚠️ Please enter a valid email!");
            return;
        }

        if (password.length < 4) {
            alert("⚠️ Password must be at least 4 characters");
            return;
        }

        alert("✅ Login successful!");
        window.location.href = "index.html";
    });

});
