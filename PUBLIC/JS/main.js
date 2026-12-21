// modal overlay for creating new project

const createBtn = document.getElementById("createBtn");
const createOverlay = document.getElementById("createOverlay");
const closeOverlay = document.getElementById("closeOverlay");


// Open ov

createBtn.addEventListener("click", function () {
    createOverlay.showModal();
});


// Close ov

closeOverlay.addEventListener("click", function () {
    createOverlay.close();
});


// guide function
const guideBtn = document.getElementById("guideBtn");
const guideOverlay = document.getElementById("guideOverlay");
const closeGuide = document.getElementById("closeGuide");
const guideDoneBtn = document.getElementById("guideDoneBtn");


guideBtn.addEventListener("click", function () {
    guideOverlay.showModal();
});


closeGuide.addEventListener("click", function () {
    guideOverlay.close();
});


guideDoneBtn.addEventListener("click", function () {
    guideOverlay.close();
});

