let grid = document.querySelector("#grid");
let gridSize = 16;
generate_grid();

function generate_grid(){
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

function define_grid_size(){
    size =  prompt("Squares per Side", 16);
    if (size !== NULL){
        gridSize = size
    }
}

grid.addEventListener('mouseover',(event)=>{
    const selectedCell = event.target;
    if (selectedCell.classList.contains('cell')){
        selectedCell.style.backgroundColor = 'black';
    }
    
});