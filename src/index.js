import { loadHome } from "./loadHome.js";
import { loadAbout } from "./loadAbout.js";
import { loadMenu } from "./loadMenu.js";
loadHome();

let container = document.querySelector("#content");

let homeButton = document.querySelector("#home-button");
homeButton.addEventListener("click", (e) => {
  e.preventDefault();
  container.replaceChildren();
  loadHome();
});

let menuButton = document.querySelector("#menu-button");
menuButton.addEventListener("click", (e) => {
  e.preventDefault();
  container.replaceChildren();
  loadMenu();
});

let aboutButton = document.querySelector("#about-button");
aboutButton.addEventListener("click", (e) => {
  container.replaceChildren();
  loadAbout();
});
