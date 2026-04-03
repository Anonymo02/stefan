// ─── Imports ──────────────────────────────────────────────────────────────────
import { productsData } from "./data/products.js";
import { initAccordion } from "./modules/accordion.js";
import { initHeader } from "./modules/header.js";
import { initPreloader } from "./modules/preloader.js";
import {
  initDrinksReveal,
  initHeroAnimations,
  initMagneticButton,
  initMarquee,
  initShowcase,
  initBentoGrid,
} from "./modules/animations.js";
import { initAcaiPage } from "./modules/acaiPage.js";
import { initFooter } from "./modules/footer.js";

// ─── Early page detection (runs before DOMContentLoaded) ─────────────────────

const isAcaiPage = document.documentElement.classList.contains("acai-html");
let currentDrink = productsData["acai"];

const isDrinksPage = window.location.pathname.startsWith("/drinks");
if (isDrinksPage) {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
}

if (isAcaiPage) {
  // Prevent browser from restoring scroll position on back-navigation
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // html is the scroll container (body has overflow:visible in acai.css).
  const scrollToTop = () => window.scrollTo(0, 0);
  scrollToTop();
  window.onbeforeunload = scrollToTop;
  window.addEventListener("load", scrollToTop);
  // pageshow fires on bfcache restores (back/forward navigation on mobile)
  window.addEventListener("pageshow", scrollToTop);

  // Resolve drink from ?drink=<id> query param
  const drinkId =
    new URLSearchParams(window.location.search).get("drink") || "acai";
  currentDrink = productsData[drinkId] || productsData["acai"];

  // Apply brand colour as a CSS variable immediately to avoid flash
  document.documentElement.style.setProperty("--bg-color", currentDrink.color);
}

// Accordion uses inline onclick attributes — must be global before any click fires
initAccordion();

// ─── DOM ready ────────────────────────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", async () => {
  if (isAcaiPage) window.scrollTo(0, 0);

  // Register ScrollTrigger plugin (loaded via CDN before this script)
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  await initHeader();
  initPreloader(isAcaiPage);

  // Shared animations (safe to call on any page — each guards its own elements)
  initDrinksReveal();
  initHeroAnimations();
  initMagneticButton();
  initMarquee();
  initShowcase();
  initBentoGrid();

  // Açaí page specific logic
  if (isAcaiPage) {
    initAcaiPage(currentDrink, productsData);

    // Use scrollIntoView on the hero section so scroll-snap-type: y mandatory
    // snaps to the correct section instead of fighting scrollTo(0,0).
    const hero = document.querySelector(".acai-hero");
    if (hero) {
      requestAnimationFrame(() => {
        hero.scrollIntoView({ behavior: "instant", block: "start" });
      });
    }
  }

  initFooter();
});
window.addEventListener("load", () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);

    if (target) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300); // mali delay zbog preloadera / animacija
    }
  }
});
