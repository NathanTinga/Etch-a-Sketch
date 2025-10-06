let grid = document.querySelector("#grid");
let gridSize = 16;

for (i = 0; i < gridSize; i++) {
  let row = document.createElement("div");
  row.classList.add("row");

  for (j = 0; j < gridSize; j++) {
    let cell = document.createElement("div");
    cell.classList.add("cell");
    row.appendChild(cell);
  }

  grid.appendChild(row);
}

