"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Закрити меню" : "Відкрити меню");
  mainNav.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 640 && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  }
});

const modeCards = document.querySelectorAll(".mode-card");
const modeSelection = document.querySelector(".mode-selection");

modeCards.forEach((card) => {
  card.addEventListener("click", () => {
    modeCards.forEach((item) => {
      const isSelected = item === card;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    const description = card.querySelector(".mode-description").textContent.trim();
    modeSelection.textContent = `Обрано режим ${card.dataset.mode}. ${description}`;
    modeSelection.classList.add("has-selection");
  });
});

const backToTop = document.querySelector(".back-to-top");
let scrollUpdateScheduled = false;

window.addEventListener(
  "scroll",
  () => {
    if (scrollUpdateScheduled) {
      return;
    }

    scrollUpdateScheduled = true;
    window.requestAnimationFrame(() => {
      backToTop.hidden = window.scrollY < 480;
      scrollUpdateScheduled = false;
    });
  },
  { passive: true },
);

backToTop.addEventListener("click", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});