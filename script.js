const boards = document.querySelectorAll(".board");
const cards = document.querySelectorAll(".card");

const dragStart = (e) => {
  e.dataTransfer.setData("text/plain", e.currentTarget.id);
};

const dragEnd = (e) => {
  console.log("Drag Has Ended For : ✅ : ", e.currentTarget.textContent);
};

const dragEnter = (e) => {
  e.preventDefault(); 
};

const dragOver = (e) => {
    e.preventDefault() ; /* Basically allows another element to drop over another elemnet which browsers genrally don't allow*/
    e.target.classList.add("over") ; 
}

const dragLeave = (e) => {
    e.target.classList.remove("over") ; 
}

const dragDrop = (e) => {
    const id = e.dataTransfer.getData("text/plain") ; 
    const cardGettingMoved = document.getElementById(id) ; 

    e.currentTarget.appendChild(cardGettingMoved) ; 
    console.log("Getting Dropped In : ", e.currentTarget.textContent) ; 
}

for (const cardElement of cards) {
  cardElement.addEventListener("dragstart", dragStart);
  cardElement.addEventListener("dragend", dragEnd);
}

for (const boardElement of boards) {
  boardElement.addEventListener("dragenter", dragEnter);
  boardElement.addEventListener("dragover", dragOver);
  boardElement.addEventListener("dragleave", dragLeave);
  boardElement.addEventListener("drop", dragDrop);
}
