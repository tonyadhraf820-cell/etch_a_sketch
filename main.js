const container = document.querySelector(".container");

const btn = document.querySelector("button");

const containerWidth = 960;
function generateGrid(n) {
  container.replaceChildren();
  const boxSize = (containerWidth - 10 * (n - 1)) / n;
  for (let i = 0; i < n ** 2; i++) {
    const gridBox = document.createElement("div");
    gridBox.classList.add("gridBox");
    gridBox.style.width = `${boxSize}px`;
    gridBox.style.height = `${boxSize}px`;
    container.append(gridBox);
  }
  container.style.width = `${containerWidth}px`;
}

btn.addEventListener("click", () => {
  const gridNumber = Math.min(
    prompt("Enter how many boxes you want max: 100"),
    100,
  );
  generateGrid(gridNumber);
});
