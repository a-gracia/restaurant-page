export function loadAbout() {
  let content = document.querySelector("#content");
  let title = document.createElement("h1");
  let paragraph = document.createElement("p");

  title.textContent = "About";

  paragraph.textContent =
    "We are a group of dog owners who enjy¿oy giving the best to our beloved pets. Let your dog enjoy our delicious recipes!";

  content.appendChild(title);

  content.appendChild(paragraph);
}
