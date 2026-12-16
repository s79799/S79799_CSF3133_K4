document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = new bootstrap.Toast(toastEl);

  // Update badge counter, modal item list, and total price
  function renderCart() {
    cartBadge.firstChild.textContent = cart.length;

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
      cartTotal.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cartItemsList.innerHTML = "";

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span class="fw-semibold">RM ${item.price.toFixed(2)}</span>`;
      cartItemsList.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
  }

  // Attach click events to all "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);

      cart.push({ name, price });
      renderCart();

      toastBody.textContent = `${name} added to your cart!`;
      cartToast.show();
    });
  });

  // Clear cart button inside modal
  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });

  // Switch .active class on navigation links when clicked
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // Contact form feedback
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    toastBody.textContent = "Thank you! Your message has been sent.";
    cartToast.show();
    contactForm.reset();
  });
});
