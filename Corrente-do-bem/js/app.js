import { initRouter } from "./router.js";
import { setupFormValidation } from "./validation.js";

document.addEventListener("DOMContentLoaded", () => {
  initRouter();         
  setupFormValidation(); 
});
