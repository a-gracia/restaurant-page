export function loadMenu() {
  let content = document.querySelector("#content");

  let title = document.createElement("h1");
  title.textContent = "Menu";
  content.appendChild(title);

  let paragraph = document.createElement("p");
  paragraph.textContent = "Here you can find our recipes";
  content.appendChild(paragraph);

  let menu = [
    {
      name: "Spanish paella",
      description:
        "Make your dog feel the mediterranean taste with this delicious dish.",
    },
    {
      name: "Pizza Margherita",
      description:
        "Does your dog love classics? let him have a taste of one of the best italian classics! ",
    },
  ];

  menu.forEach((element) => {
    let title = document.createElement("h2");
    let paragraph = document.createElement("p");

    title.textContent = element.name;

    paragraph.textContent = element.description;

    content.appendChild(title);
    content.appendChild(paragraph);
  });
}
