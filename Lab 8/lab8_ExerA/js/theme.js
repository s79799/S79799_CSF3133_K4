document.addEventListener("DOMContentLoaded", () => {
  // 1. Automatic Footer Year
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Menu Automatically After Tapping a Nav Link
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("mainNavbar");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    let currentSectionId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });

  // 4. Pre-fill Room Type When Clicking "Book" on Any Room Card
  const bookButtons = document.querySelectorAll(".room-book-btn");
  const roomSelect = document.getElementById("roomType");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        successAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        successAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});
