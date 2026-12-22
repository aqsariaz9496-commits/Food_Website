

// SELECT HTML ELEMENTS

const addButtons = document.querySelectorAll(".add-btn");
const buyButtons = document.querySelectorAll(".buy-btn");

const cartBtn = document.getElementById("cartBtn");
const cartCount = document.getElementById("cartCount");

const cartModal = document.getElementById("cartModal");
const checkoutModal = document.getElementById("checkoutModal");

const closeCart = document.getElementById("closeCart");
const closeCheckout = document.getElementById("closeCheckout");

const cartItemsContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutForm = document.getElementById("checkoutForm");

let cart = [];


// ADD FOOD TO CART

function addToCart(name, price) {

    const existingItem = cart.find(function(item) {
        return item.name === name;
    });

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();

}


// ADD BUTTONS

addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addToCart(name, price);

        alert(name + " added to your cart!");

    });

});


// BUY NOW BUTTONS

buyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addToCart(name, price);

        openCheckout();

    });

});


// UPDATE CART

function updateCart() {

    let totalQuantity = 0;
    let totalPrice = 0;

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';

    }

    cart.forEach(function(item, index) {

        totalQuantity += item.quantity;

        totalPrice += item.price * item.quantity;

        const itemElement = document.createElement("div");

        itemElement.classList.add("cart-item");

        itemElement.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
            </div>

            <div class="quantity-controls">
                <button class="minus-btn" data-index="${index}">-</button>

                <span>${item.quantity}</span>

                <button class="plus-btn" data-index="${index}">+</button>

                <button class="remove-btn" data-index="${index}">×</button>
            </div>
        `;

        cartItemsContainer.appendChild(itemElement);

    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = "$" + totalPrice.toFixed(2);

    checkoutTotal.textContent = "$" + totalPrice.toFixed(2);

}


// CART QUANTITY CONTROLS

cartItemsContainer.addEventListener("click", function(event) {

    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("plus-btn")) {

        cart[index].quantity++;

    }

    else if (event.target.classList.contains("minus-btn")) {

        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

    }

    else if (event.target.classList.contains("remove-btn")) {

        cart.splice(index, 1);

    }

    else {
        return;
    }

    updateCart();

});


// OPEN CART

cartBtn.addEventListener("click", function() {

    cartModal.classList.add("show");

    updateCart();

});


// CLOSE CART

closeCart.addEventListener("click", function() {

    cartModal.classList.remove("show");

});


// OPEN CHECKOUT

function openCheckout() {

    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    cartModal.classList.remove("show");

    checkoutModal.classList.add("show");

    updateCart();

}


// CHECKOUT BUTTON

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    openCheckout();

});


// CLOSE CHECKOUT

closeCheckout.addEventListener("click", function() {

    checkoutModal.classList.remove("show");

});


// PLACE ORDER

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        checkoutModal.classList.remove("show");
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const customerEmail =
        document.getElementById("customerEmail").value.trim();

    const customerAddress =
        document.getElementById("customerAddress").value.trim();

    if (!customerName || !customerEmail || !customerAddress) {
        alert("Please fill in all fields!");
        return;
    }

    alert(
        "Thank you, " + customerName +
        "!\nYour order has been placed successfully."
    );

    cart = [];

    updateCart();

    checkoutForm.reset();

    checkoutModal.classList.remove("show");

});


// SEARCH FOOD

const searchInput = document.getElementById("searchInput");

const foodCards = document.querySelectorAll(".food-card");

const noResults = document.getElementById("noResults");

let selectedCategory = "All";

function filterFood() {

    const searchValue = searchInput.value.toLowerCase();

    let visibleCount = 0;

    foodCards.forEach(function(card) {

        const foodName = card.querySelector("h3").textContent.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = foodName.includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "block";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";

}

searchInput.addEventListener("input", filterFood);


// CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterFood();

    });

});


// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});

navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});


// CLOSE MODALS WHEN CLICKING OUTSIDE

cartModal.addEventListener("click", function(event) {

    if (event.target === cartModal) {
        cartModal.classList.remove("show");
    }

});

checkoutModal.addEventListener("click", function(event) {

    if (event.target === checkoutModal) {
        checkoutModal.classList.remove("show");
    }

});
