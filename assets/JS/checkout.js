const SHIPPING_COST = 20;

function loadCheckoutItems() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const checkoutItems = document.getElementById('checkout_items');
    const subtotalEl = document.querySelector('.subtotal_checkout');
    const totalEl = document.querySelector('.total_checkout');
    const headerCount = document.querySelector('.count_item_header');

    let subtotal = 0;
    let itemCount = 0;
    checkoutItems.innerHTML = '';

    if (cart.length === 0) {
        checkoutItems.innerHTML = '<p class="empty_cart_msg">Your cart is empty.</p>';
        subtotalEl.textContent = '$0.00';
        totalEl.textContent = `$${SHIPPING_COST}.00`;
        if (headerCount) headerCount.textContent = '0';
        return;
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        itemCount += item.quantity;

        checkoutItems.innerHTML += `
        <div class="item_cart">
            <div class="image_name">
                <img src="${item.img}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <div class="quantity_control">
                        <span>${item.quantity}x</span>
                    </div>
                </div>
            </div>
            <span>$${itemTotal.toFixed(2)}</span>
        </div>`;
    });

    const total = subtotal + SHIPPING_COST;
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
    if (headerCount) headerCount.textContent = itemCount;

    // populate hidden fields
    document.getElementById('items').value = JSON.stringify(cart.map(i => `${i.name} x${i.quantity}`));
    document.getElementById('total_Price').value = `$${total.toFixed(2)}`;
    document.getElementById('count_Items').value = itemCount;
}

loadCheckoutItems();

// Form submission to Google Apps Script
const scriptURL = 'https://script.google.com/macros/s/AKfycbxJgEIAszL-cBrGuC3ikzvRcVwFGtQHgcX8mZ-QKAbV7bR4eHH5azfk03MIx6_-MDVS/exec';
let form = document.getElementById("form_contact");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Placing order...';
    submitBtn.disabled = true;

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form),
    })
    .then(() => {
        submitBtn.textContent = 'Order placed!';
        localStorage.removeItem("cart");
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 2000);
    })
    .catch((error) => {
        console.error("Error!", error.message);
        submitBtn.textContent = 'Place order';
        submitBtn.disabled = false;
        alert('Something went wrong. Please try again.');
    });
});