const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

//
// Get a random color among the list of available colors
//
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

//
// Create a new card
//
function createCard() {
  // 1 - Create card and set color
  let card = document.createElement("div");
  card.className = "card";
  let color = randomColor();
  card.style.backgroundColor = color;

  // 2 - Set card text
  let text = document.createElement("p");
  text.textContent = "Hello";
  if (color === "black" || color === "blue" || color === "purple" || color === "green") {
    text.style.color = "white";
  }

  // 3 - Create card footer
  let footer = document.createElement("div");
  footer.className = "card-footer";

  // 4 - Remove button
  let button = document.createElement("button");
  button.textContent = "Remove Card";
  button.addEventListener("click", function () {
    card.remove();
  });

  // 5 - Add card to container
  footer.appendChild(button);
  card.appendChild(text);
  card.appendChild(footer);

  let container = document.querySelector(".container");
  container.appendChild(card);
}

//--------------------------------------------------
// Code Start
//--------------------------------------------------

const btnCreate = document.querySelector('#create');
btnCreate.addEventListener('click', createCard);