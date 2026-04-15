/* =============================================
   VISIT RWANDA – JavaScript
   Interactive Features:
   1. Hamburger / Responsive Nav
   2. Image Slider / Carousel
   3. Form Validation (Contact)
   4. Modal Popups (Service + Gallery)
   5. Real-time Clock
   6. Dark/Light Mode Toggle
   7. Back-to-Top Button
   8. Active Nav Link on Scroll
   9. Navbar scroll shadow
   10. Newsletter Subscribe
   ============================================= */

"use strict";

// ─── 1. HAMBURGER NAV ────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("open");
  });
});

// ─── 2. IMAGE SLIDER / CAROUSEL ──────────────
const slides    = document.querySelectorAll(".slide");
const dots      = document.querySelectorAll(".dot");
const prevBtn   = document.getElementById("prevSlide");
const nextBtn   = document.getElementById("nextSlide");
let currentSlide = 0;
let autoSlide;

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

prevBtn.addEventListener("click", () => {
  clearInterval(autoSlide);
  goToSlide(currentSlide - 1);
  startAutoSlide();
});

nextBtn.addEventListener("click", () => {
  clearInterval(autoSlide);
  goToSlide(currentSlide + 1);
  startAutoSlide();
});

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    clearInterval(autoSlide);
    goToSlide(i);
    startAutoSlide();
  });
});

startAutoSlide();

// ─── 3. FORM VALIDATION ──────────────────────
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

function showError(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.add("error");
  error.textContent = msg;
}

function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.remove("error");
  error.textContent = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  // Validate name
  const name = document.getElementById("name").value.trim();
  if (!name) {
    showError("name", "nameError", "Please enter your full name.");
    valid = false;
  } else if (name.length < 2) {
    showError("name", "nameError", "Name must be at least 2 characters.");
    valid = false;
  } else {
    clearError("name", "nameError");
  }

  // Validate email
  const email = document.getElementById("email").value.trim();
  if (!email) {
    showError("email", "emailError", "Please enter your email address.");
    valid = false;
  } else if (!validateEmail(email)) {
    showError("email", "emailError", "Please enter a valid email address.");
    valid = false;
  } else {
    clearError("email", "emailError");
  }

  // Validate message
  const message = document.getElementById("message").value.trim();
  if (!message) {
    showError("message", "messageError", "Please enter a message.");
    valid = false;
  } else if (message.length < 10) {
    showError("message", "messageError", "Message must be at least 10 characters.");
    valid = false;
  } else {
    clearError("message", "messageError");
  }

  if (valid) {
    // Simulate form submission
    const btn = contactForm.querySelector("button[type='submit']");
    btn.textContent = "Sending…";
    btn.disabled = true;
    setTimeout(() => {
      contactForm.reset();
      formSuccess.style.display = "block";
      btn.textContent = "Send Message ✉️";
      btn.disabled = false;
      setTimeout(() => { formSuccess.style.display = "none"; }, 5000);
    }, 1200);
  }
});

// Clear errors on input
["name", "email", "message"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", () => {
    const errorId = id + "Error";
    if (document.getElementById(errorId)) {
      clearError(id, errorId);
    }
  });
});

// ─── 4A. SERVICE MODAL ───────────────────────
const serviceModal = document.getElementById("serviceModal");
const modalContent = document.getElementById("modalContent");

const serviceData = {
  gorilla: {
    icon: "🦍",
    title: "Gorilla Trekking",
    price: "From $1,500 per person",
    body: "Experience one of Africa's most extraordinary wildlife encounters — trekking through the misty Virunga Mountains to spend a magical hour with mountain gorilla families. Rwanda's Volcanoes National Park is home to over half the world's remaining mountain gorillas.",
    includes: ["Expert ranger and tracker guide", "Park entry permit", "Hiking gear briefing", "Porters available", "Certificate of completion", "Lunch and refreshments"]
  },
  safari: {
    icon: "🦁",
    title: "Wildlife Safari – Akagera",
    price: "From $200 per person",
    body: "Explore Rwanda's only savanna ecosystem in Akagera National Park. Home to lions, leopards, elephants, rhinos, buffalos, hippos, and over 500 bird species, this Big Five destination offers thrilling game drives with expert naturalist guides.",
    includes: ["4x4 safari vehicle", "Experienced naturalist guide", "Park entry fees", "Game drives (morning & evening)", "Sundowner experience", "Photographic tips"]
  },
  culture: {
    icon: "🎭",
    title: "Cultural Immersion Tours",
    price: "From $80 per person",
    body: "Discover Rwanda's vibrant living culture through village visits, traditional Intore dance performances, craft workshops, and guided tours of Kigali's art galleries and community cooperatives. Connect with local families over a shared meal.",
    includes: ["Village and community visit", "Intore dance performance", "Craft workshop (weaving/pottery)", "Local meal with host family", "Kigali art gallery tour", "Cultural guide throughout"]
  },
  lake: {
    icon: "🌊",
    title: "Lake Kivu Retreat",
    price: "From $150 per person",
    body: "Unwind on the shores of Lake Kivu, one of Africa's Great Lakes straddling Rwanda and DRC. Kayak between fishing islands, take sunset boat cruises, enjoy fresh fish at lakeside restaurants in Rubavu or Kibuye, and explore the lake's volcanic islands.",
    includes: ["Kayak rental", "Sunset boat cruise", "Island visit", "Fishing village tour", "Hotel transfers", "Lakeside dinner"]
  },
  birds: {
    icon: "🦜",
    title: "Bird Watching in Nyungwe",
    price: "From $60 per person",
    body: "Nyungwe Forest National Park — one of Africa's oldest rainforests — is a paradise for birdwatchers with 670+ species including 29 Albertine Rift endemics. The canopy walkway offers breathtaking views and rare sightings.",
    includes: ["Expert ornithologist guide", "Park entry fees", "Canopy walkway access", "Binoculars provided", "Species checklist", "Half/full day options"]
  },
  city: {
    icon: "🏙️",
    title: "Kigali City Tour",
    price: "From $50 per person",
    body: "Explore one of Africa's most modern and vibrant capitals. Kigali is renowned for its cleanliness, safety, and dynamic energy. Visit the powerful Kigali Genocide Memorial, browse Kimironko Market, and discover the city's thriving restaurant and arts scene.",
    includes: ["Kigali Genocide Memorial visit", "Kimironko Market tour", "Art gallery stops", "Local lunch", "Inema Arts Center", "Comfortable transport"]
  }
};

function openModal(type) {
  const d = serviceData[type];
  if (!d) return;
  modalContent.innerHTML = `
    <div style="font-size:2.5rem;margin-bottom:8px">${d.icon}</div>
    <h2>${d.title}</h2>
    <p>${d.body}</p>
    <h4 style="margin:16px 0 10px;font-size:0.85rem;letter-spacing:0.08em;text-transform:uppercase;color:var(--clr-text-muted)">What's Included</h4>
    <ul>${d.includes.map(i => `<li>${i}</li>`).join('')}</ul>
    <div class="modal-price">💰 ${d.price}</div>
    <div style="margin-top:20px">
      <a href="#contact" class="btn-primary" onclick="closeModal('serviceModal')">Book This Experience</a>
    </div>
  `;
  serviceModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
  document.body.style.overflow = "";
}

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal("serviceModal");
    closeModal("galleryModal");
  }
});

// ─── 4B. GALLERY MODAL ───────────────────────
const galleryModal    = document.getElementById("galleryModal");
const galleryModalImg = document.getElementById("galleryModalImg");
const galleryModalCap = document.getElementById("galleryModalCaption");

function openGalleryModal(el) {
  const bg  = el.style.backgroundImage;
  const url = bg.replace(/url\(["']?/, "").replace(/["']?\)/, "");
  const cap = el.querySelector(".gallery-overlay span")?.textContent || "";
  galleryModalImg.src = url;
  galleryModalCap.textContent = cap;
  galleryModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

// ─── 5. REAL-TIME CLOCK ──────────────────────
const heroClock = document.getElementById("heroClock");

function updateClock() {
  const now = new Date();
  const options = {
    timeZone: "Africa/Kigali",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hour12: false
  };
  const timeStr = now.toLocaleTimeString("en-GB", options);
  const dateStr = now.toLocaleDateString("en-GB", {
    timeZone: "Africa/Kigali",
    weekday: "short", month: "short", day: "numeric"
  });
  heroClock.innerHTML = `<div>🕐 Kigali Local Time</div><div style="font-size:1rem;font-weight:500;margin-top:2px">${timeStr}</div><div style="font-size:0.75rem;opacity:0.7">${dateStr}</div>`;
}

updateClock();
setInterval(updateClock, 1000);

// ─── 6. DARK / LIGHT MODE TOGGLE ─────────────
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;

// Load saved preference
const savedTheme = localStorage.getItem("rwandaTheme") || "light";
html.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = html.getAttribute("data-theme");
  const next = current === "light" ? "dark" : "light";
  html.setAttribute("data-theme", next);
  themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  localStorage.setItem("rwandaTheme", next);
});

// ─── 7. BACK-TO-TOP BUTTON ───────────────────
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

// ─── 8. ACTIVE NAV LINK ON SCROLL ────────────
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

const observerOptions = {
  root: null,
  rootMargin: "-40% 0px -55% 0px",
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

// ─── 9. NAVBAR SCROLL SHADOW ─────────────────
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}, { passive: true });

// ─── 10. NEWSLETTER SUBSCRIBE ────────────────
function subscribeNewsletter() {
  const input = document.getElementById("newsletterEmail");
  const msg   = document.getElementById("newsletterMsg");
  const email = input.value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.style.color = "#e53935";
    msg.textContent = "Please enter a valid email.";
    return;
  }

  msg.style.color = "#d4a853";
  msg.textContent = "✓ You're subscribed! Welcome aboard.";
  input.value = "";
  setTimeout(() => { msg.textContent = ""; }, 4000);
}

// Also allow pressing Enter in the newsletter input
document.getElementById("newsletterEmail")?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") subscribeNewsletter();
});

// ─── DYNAMIC GREETING OVERLAY (bonus) ────────
window.addEventListener("load", () => {
  const hour = new Date().getHours();
  let greeting = "Good Morning";
  if (hour >= 12 && hour < 17) greeting = "Good Afternoon";
  else if (hour >= 17) greeting = "Good Evening";

  const greet = document.createElement("div");
  greet.style.cssText = `
    position:fixed;top:80px;left:50%;transform:translateX(-50%);
    background:rgba(26,20,16,0.85);color:#f0ebe3;padding:10px 24px;
    border-radius:50px;font-size:0.88rem;letter-spacing:0.05em;
    z-index:9000;pointer-events:none;backdrop-filter:blur(8px);
    transition:opacity 0.6s;opacity:0;
  `;
  greet.textContent = `${greeting} — Welcome to Rwanda 🦍`;
  document.body.appendChild(greet);

  setTimeout(() => { greet.style.opacity = "1"; }, 600);
  setTimeout(() => { greet.style.opacity = "0"; }, 3500);
  setTimeout(() => { greet.remove(); }, 4200);
});
