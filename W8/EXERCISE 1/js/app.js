let container1 = document.getElementById("container1");
let container2 = document.getElementById("container2");
let container3 = document.getElementById("container3");

// 1- Move item 3 to the second container
let item3 = container1.children[2];
container2.appendChild(item3);

// 2- Remove item 4
container2.children[0].remove();

// 3- Create item 10
let item10 = document.createElement("div");
item10.className = "item";
item10.textContent = "10";
container3.appendChild(item10);

// 4- Change the text color
let items = document.querySelectorAll(".containerBlue .item");
for (let i = 0; i < items.length; i++) {
  items[i].style.color = "red";
}
