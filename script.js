let grid = document.querySelector("#grid");
let gridSize = 16;
generate_grid();

function generate_grid() {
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
}

function reset_grid() {
  delete_grid();
  generate_grid();
}

function define_grid_size() {
  size = prompt("Squares per Side", 16);
  if (size !== null) {
    delete_grid();
    gridSize = size;
    generate_grid();
  }
}

function delete_grid() {
  for (i = 0; i < gridSize; i++) {
    grid.replaceChildren();
  }
}

grid.addEventListener("mouseover", (event) => {
  const selectedCell = event.target;
  if (selectedCell.classList.contains("cell")) {
    selectedCell.style.backgroundColor = randomize_color();
    selectedCell.style.borderColor = selectedCell.style.backgroundColor;
    selectedCell.style.opacity -= '-0.1';
  }
});

function randomize_color(){
    const letters= '0123456789ABCDEF';
let color = '#';
  for (let i = 0;i < 6; i++){
    color += letters[Math.floor(Math.random() *16)];
  }
  return color;
}
