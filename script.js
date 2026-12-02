// KENISIS — EMBER & OAK interactions
const preloader = document.querySelector(".preloader");
window.addEventListener("load", () => setTimeout(() => preloader.classList.add("done"), 450));

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("open", !isOpen);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

// Menu category filter
const tabs = document.querySelectorAll(".menu-tab");
const dishes = document.querySelectorAll(".dish-card");
tabs.forEach(tab => tab.addEventListener("click", () => {
  const category = tab.dataset.category;
  tabs.forEach(item => {
    const active = item === tab;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  dishes.forEach(dish => {
    const show = category === "all" || dish.dataset.category === category;
    dish.classList.toggle("hidden", !show);
  });
}));

// Scroll reveal, with a graceful fallback for older browsers
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
}

// Reservation form: front-end validation and demo confirmation only.
const dateInput = document.querySelector('input[name="date"]');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localToday;

document.querySelector("#booking-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const firstName = String(data.get("name")).trim().split(/\s+/)[0];
  document.querySelector("#form-message").textContent =
    `Thanks, ${firstName}! This is a demo request. Connect a booking backend to receive real reservations.`;
  form.reset();
  dateInput.min = localToday;
});

document.querySelector("#year").textContent = new Date().getFullYear();
