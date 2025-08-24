 // =============================
// 1. COUNTDOWN TIMER
// =============================
function startCountdown(endTime, displayElementId) {
    const display = document.getElementById(displayElementId);
    if (!display) return;

    function updateCountdown() {
        const now = Date.now();
        const timeLeft = endTime - now;

        if (timeLeft <= 0) {
            display.textContent = "Sale Ended!";
            clearInterval(timerInterval);
            return;
        }

        const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
        const seconds = Math.floor((timeLeft / 1000) % 60);

        display.textContent = `${hours}h ${minutes}m ${seconds}s`;
    }

    updateCountdown();
    const timerInterval = setInterval(updateCountdown, 1000);
}

// Start countdown (2 hours from now)
startCountdown(Date.now() + 2 * 60 * 60 * 1000, "countdown-timer");


// =============================
// 2. HORIZONTAL SCROLL BUTTONS
// =============================
function setupHorizontalScroll(containerId, leftBtnId, rightBtnId) {
    const container = document.getElementById(containerId);
    const btnLeft = document.getElementById(leftBtnId);
    const btnRight = document.getElementById(rightBtnId);

    if (!container || !btnLeft || !btnRight) return;

    btnLeft.addEventListener("click", () => {
        container.scrollBy({ left: -250, behavior: "smooth" });
    });

    btnRight.addEventListener("click", () => {
        container.scrollBy({ left: 250, behavior: "smooth" });
    });
}

// Attach to sections
setupHorizontalScroll("crazy-deals-container", "crazy-left", "crazy-right");
setupHorizontalScroll("trending-container", "trending-left", "trending-right");


// =============================
// 3. NEWSLETTER SUBSCRIPTION
// =============================
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletter-email");
        const email = emailInput.value.trim();

        if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            const savedEmails = JSON.parse(localStorage.getItem("subscribedEmails")) || [];
            if (!savedEmails.includes(email)) {
                savedEmails.push(email);
                localStorage.setItem("subscribedEmails", JSON.stringify(savedEmails));
                alert("Thanks for subscribing!");
            } else {
                alert("You are already subscribed!");
            }
            emailInput.value = "";
        } else {
            alert("Please enter a valid email address.");
        }
    });
}


// =============================
// 4. PRODUCT CLICK HANDLER
// =============================
document.querySelectorAll(".sh-card, .sh-pcard, .sh-cat, .sh-mini").forEach(item => {
    item.addEventListener("click", () => {
        const name = item.querySelector("h3, p")?.textContent || "Product";
        alert(`You clicked on ${name}`);
    });
});


// =============================
// 5. MOBILE NAV TOGGLE
// =============================
const navToggleBtn = document.getElementById("mobile-nav-toggle");
const navMenu = document.querySelector(".sh-nav");

if (navToggleBtn && navMenu) {
    navToggleBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}


// =============================
// 6. FOOTER YEAR AUTO-UPDATE
// =============================
const yearSpan = document.getElementById("footer-year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}


// =============================
// 7. SCROLL TO TOP BUTTON
// =============================
const scrollTopBtn = document.getElementById("scroll-top-btn");
if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
        scrollTopBtn.style.display = window.scrollY > 400 ? "block" : "none";
    });

    scrollTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

 // =============================
// 8. HERO BANNER SLIDER (Auto only)
// =============================
const slidesWrapper = document.querySelector(".hero-banner .slides");
const slides = document.querySelectorAll(".hero-banner .slide");
let index = 0;

function showSlide(i) {
  index = (i + slides.length) % slides.length;
  slidesWrapper.style.transform = `translateX(-${index * 100}%)`;
}

// Auto slide
setInterval(() => showSlide(index + 1), 4000);

// Init
showSlide(index);

// =============================
// 11. CRAZY DEAL REDIRECT
// =============================
document.querySelectorAll(".sh-deal").forEach(card => {
  card.addEventListener("click", () => {
    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: card.dataset.price,
      image: card.dataset.image
    };

    // Save clicked product to localStorage
    localStorage.setItem("selectedProduct", JSON.stringify(product));

    // Redirect to product page
    window.location.href = "product.html";
  });
});

// =============================
// 12. SHOP BY CATEGORY REDIRECT
// =============================
document.querySelectorAll(".sh-cat").forEach(card => {
  card.addEventListener("click", () => {
    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: card.dataset.price,
      image: card.dataset.image
    };
    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product.html";
  });
});

// =============================
// 13. LIMITED TIME OFFER REDIRECT
// =============================
document.querySelectorAll(".sh-mini").forEach(card => {
  card.addEventListener("click", () => {
    const product = {
      id: card.dataset.id,
      name: card.dataset.name,
      price: card.dataset.price,
      image: card.dataset.image
    };
    localStorage.setItem("selectedProduct", JSON.stringify(product));
    window.location.href = "product.html";
  });
});

// =============================
// 14. BRANDS YOU LOVE REDIRECT
// =============================
document.querySelectorAll(".sh-brand").forEach(card => {
  card.addEventListener("click", () => {
    const brand = card.dataset.brand;
    localStorage.setItem("selectedBrand", brand);
    window.location.href = "brand.html";
  });
});
