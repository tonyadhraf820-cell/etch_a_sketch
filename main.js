const container = document.querySelector(".container");
const gridNumber = prompt("Enter how many boxes you want max: 100");

function generateGrid(n) {
  for (let i = 0; i < n ** 2; i++) {
    const gridBox = document.createElement("div");
    gridBox.classList.add("gridBox");
    container.append(gridBox);
    container.style.maxWidth = `${n * 30}px`;
  }
}

generateGrid(gridNumber);
