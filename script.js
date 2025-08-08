const bar = document.getElementById('bar');
const close = document.getElementById('close');
const nav = document.getElementById('navbar');

if(bar){
    bar.addEventListener('click',()=>
    {
        nav.classList.add("active");
    })
}

if(close)
{
    close.addEventListener('click',() =>
    {
        nav.classList.remove("active");
    })
}

// cart total

  // Function to update subtotal and total
  function updateCart() {
    const rows = document.querySelectorAll("#cart tbody tr");
    let total = 0;

    rows.forEach(row => {
      const price = parseFloat(row.querySelector("td:nth-child(4)").innerText.replace("$", ""));
      const qtyInput = row.querySelector("input[type='number']");
      const qty = parseInt(qtyInput.value);
      const subtotalCell = row.querySelector("td:nth-child(6)");

      const subtotal = price * qty;
      subtotalCell.innerText = "$" + subtotal.toFixed(2);

      total += subtotal;
    });

    // Update the cart total
    document.querySelector("#subtotal table tr:nth-child(1) td:nth-child(2)").innerText = "$" + total.toFixed(2);
    document.querySelector("#subtotal table tr:nth-child(3) td:nth-child(2)").innerText = "$" + total.toFixed(2);
  }

  // Initialize on DOM load
  document.addEventListener("DOMContentLoaded", () => {
    // Quantity change handler
    document.querySelectorAll("#cart input[type='number']").forEach(input => {
      input.addEventListener("change", () => {
        if (input.value < 1) input.value = 1;
        updateCart();
      });
    });

    // Remove item handler
    document.querySelectorAll("#cart .fa-times-circle").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const row = btn.closest("tr");
        row.remove();
        updateCart();
      });
    });

    // Initial calculation
    updateCart();


    
    // COD Logic
    const proceedBtn = document.getElementById('proceed-btn');
    const codSection = document.getElementById('cod-section');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const orderSuccess = document.getElementById('order-success');

    if (localStorage.getItem("isLoggedIn") === "true") {
      codSection.style.display = "block";
      proceedBtn.style.display = "none";
    }

    proceedBtn.addEventListener("click", () => {
      localStorage.setItem("returnToCart", "true");
      window.location.href = "login.html";
    });

    placeOrderBtn.addEventListener("click", () => {
      codSection.style.display = "none";
      orderSuccess.style.display = "block";
      // Optional: clear cart items from DOM or localStorage here
    });
  });


// Remove item from cart
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// Update quantity
function updateQty(index, newQty) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart[index].quantity = parseInt(newQty);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

window.onload = loadCart;


