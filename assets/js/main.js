
"use strict";

/* =====================================
   DAILY CHOICE
   Corporate Website Functionality
   Developed by Dream Ladders
===================================== */

/* BUSINESS CONFIGURATION */

const DAILY_CHOICE = {
  whatsapp: "919505088438",

  email: "dailychoice.connect@gmail.com",

  brand: "Daily Choice",

  location: "Nizamabad, Telangana, India"
};


/* PRODUCT CATEGORY DATA */

const categories = [

  {
    name: "Peanuts & Nuts",
    description: "Explore our carefully selected peanut products and nut-based essentials.",
    symbol: "P",
    className: "peanuts",
    status: "Current Portfolio",
    planned: false,
    image: "assets/images/pouch.jpg"
  },

  {
    name: "Pulses & Lentils",
    description: "A category for everyday pulses and essential lentil varieties.",
    symbol: "L",
    className: "pulses",
    status: "Expanding Portfolio",
    planned: true
  },

  {
    name: "Rice & Grains",
    description: "Exploring everyday staple grains and rice products.",
    symbol: "G",
    className: "grains",
    status: "Future Category",
    planned: true
  },

  {
    name: "Spices & Essentials",
    description: "A future range of essential spices and grocery products.",
    symbol: "S",
    className: "spices",
    status: "Future Category",
    planned: true
  }

];


/* RENDER PRODUCT CATEGORIES */

const categoryGrid = document.getElementById("categoryGrid");

if (categoryGrid) {

  categoryGrid.innerHTML = categories.map(category => {

    const imageContent = category.image
      ? `<img src="${category.image}"
              alt="${category.name}"
              loading="lazy"
              onerror="this.remove()">`
      : `<span class="category-symbol">${category.symbol}</span>`;

    return `

      <article class="category-card">

        <div class="category-image ${category.className}">

          ${imageContent}

        </div>

        <div class="category-body">

          <span>DAILY CHOICE PORTFOLIO</span>

          <h3>${category.name}</h3>

          <p>${category.description}</p>

          <span class="category-status ${category.planned ? "planned" : ""}">
            ${category.status}
          </span>

        </div>

      </article>

    `;

  }).join("");

}


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");

const mainNav = document.getElementById("mainNav");

function closeMenu() {

  if (!menuToggle || !mainNav) return;

  mainNav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.setAttribute("aria-label", "Open navigation");

}

if (menuToggle && mainNav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  mainNav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeMenu();

    }

  });

  document.addEventListener("click", event => {

    if (
      mainNav.classList.contains("open") &&
      !mainNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {

      closeMenu();

    }

  });

}


/* HEADER SCROLL EFFECT */

const siteHeader = document.getElementById("siteHeader");

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

  const scrolled = window.scrollY > 30;

  if (siteHeader) {

    siteHeader.classList.toggle("scrolled", scrolled);

  }

  if (backToTop) {

    backToTop.classList.toggle(
      "visible",
      window.scrollY > 450
    );

  }

}, { passive: true });


/* BACK TO TOP */

if (backToTop) {

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  });

}


/* CURRENT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

  currentYear.textContent = new Date().getFullYear();

}


/* WHATSAPP LINK GENERATOR */

function getWhatsAppURL(message) {

  return `https://wa.me/${DAILY_CHOICE.whatsapp}?text=${encodeURIComponent(message)}`;

}


/* WHATSAPP CTA */

const footerWhatsApp = document.getElementById("footerWhatsApp");

if (footerWhatsApp) {

  footerWhatsApp.href = getWhatsAppURL(
    "Hello Daily Choice, I would like to know more about your products and services."
  );

  footerWhatsApp.target = "_blank";

  footerWhatsApp.rel = "noopener noreferrer";

}


/* CONTACT FORM */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const type = document.getElementById("enquiryType").value;

    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !phone || !type || !message) {

      alert("Please complete all required fields.");

      return;

    }

    const whatsappMessage = [

      "DAILY CHOICE - BUSINESS ENQUIRY",

      "",

      `Name: ${name}`,

      `Phone: ${phone}`,

      `Enquiry Type: ${type}`,

      `Message: ${message}`,

      "",

      "Sent through the official Daily Choice website."

    ].join("\n");

    const whatsappURL = getWhatsAppURL(whatsappMessage);

    window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

  });

}


/* SMOOTH INTERNAL NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

    const targetID = link.getAttribute("href");

    if (!targetID || targetID === "#") return;

    const target = document.querySelector(targetID);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

    closeMenu();

  });

});


/* END OF DAILY CHOICE WEBSITE */

