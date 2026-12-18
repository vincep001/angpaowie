// modal overlay for creating new project

const createBtn = document.getElementById("createBtn");
const createOverlay = document.getElementById("createOverlay");
const closeOverlay = document.getElementById("closeOverlay");


// Open overlay

createBtn.addEventListener("click", function () {
    createOverlay.showModal();
});


// Close overlay

closeOverlay.addEventListener("click", function () {
    createOverlay.close();
});
