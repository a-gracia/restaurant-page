import dogImage from "./dog.jpg";

export function loadHome() {
  let content = document.querySelector("#content");
  let title = document.createElement("h1");
  let image = document.createElement("img");
  let paragraph = document.createElement("p");

  title.textContent = "Welcome to the dog's restaurant";
  image.src = dogImage;
  paragraph.textContent =
    "The dog's restaurant is the new experience in dog food. Bring your best friend to enjoy the best meals at an affordable price.";

  content.appendChild(title);
  content.appendChild(image);
  content.appendChild(paragraph);
}
