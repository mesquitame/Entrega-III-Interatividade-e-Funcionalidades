import { templates } from "./templates.js";
import { setupFormValidation } from "./validation.js";

const APP_ROOT_ID = "app-root";
const STORAGE_KEY = "corrente-do-bem:rota-ativa";

export function renderRoute(route) {
  const app = document.getElementById(APP_ROOT_ID);
  if (!app) return;

  const rota = templates[route] ? route : "home";

  app.innerHTML = templates[rota];

  try {
    localStorage.setItem(STORAGE_KEY, rota);
  } catch {}


  setupFormValidation(app);


  const routeLinks = app.querySelectorAll("[data-route-link]");
  routeLinks.forEach((btn) => {
    btn.addEventListener("click", () => {
      const r = btn.getAttribute("data-route-link");
      navigateTo(r);
    });
  });
}

export function navigateTo(route) {
  renderRoute(route);

  window.location.hash = `#${route}`;
}

export function initRouter() {

  const menuLinks = document.querySelectorAll("[data-route]");
  menuLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const route = link.getAttribute("data-route");
      navigateTo(route);
    });
  });


  let initial = "home";

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && templates[saved]) {
      initial = saved;
    }
  } catch {}

 
  const fromHash = window.location.hash.replace("#", "");
  if (fromHash && templates[fromHash]) {
    initial = fromHash;
  }

  renderRoute(initial);
}
