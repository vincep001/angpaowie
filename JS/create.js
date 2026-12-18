
// angpao form

const angpaoForm = document.getElementById("angpaoForm");

const messageInput = document.getElementById("messageInput");
const charCount = document.getElementById("charCount");

const imageInput = document.getElementById("imageInput");
const uploadBtn = document.getElementById("uploadBtn");
const imagePreview = document.getElementById("imagePreview");
const removeImageBtn = document.getElementById("removeImageBtn");
const formStatus = document.getElementById("formStatus");

let selectedImage = null;
let previewURL = null;


// text counter

messageInput.addEventListener("input", function () {

    charCount.textContent =
        messageInput.value.length + " / 250";

});


// img

uploadBtn.addEventListener("click", function () {
    imageInput.click();
});

imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (file) {
        handleImage(file);
    }

    imageInput.value = "";

});




function handleImage(file) {

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "image/webp"
    ];

    const maxSize = 2 * 1024 * 1024;

   // validate img type

    if (!allowedTypes.includes(file.type)) {
        formStatus.textContent =
            "Please upload a PNG, JPG, or WEBP image.";
        return;
    }

    // Validate image size

    if (file.size > maxSize) {
        formStatus.textContent =
            "Image must not exceed 2 MB.";
        return;
    }

    // Remove old preview URL

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    // Store selected image

    selectedImage = file;

    // Generate temporary preview

    previewURL = URL.createObjectURL(file);

    imagePreview.src = previewURL;
    imagePreview.hidden = false;

    uploadBtn.hidden = true;
    removeImageBtn.hidden = false;

    formStatus.textContent = "";

}


// img support for paste event

document.getElementById("createOverlay")
    .addEventListener("paste", function (event) {

        const items = event.clipboardData.items;

        for (const item of items) {

            if (item.type.startsWith("image/")) {

                const file = item.getAsFile();

                if (file) {
                    event.preventDefault();
                    handleImage(file);
                    break;
                }

            }

        }

    });




removeImageBtn.addEventListener("click", function () {

    if (previewURL) {
        URL.revokeObjectURL(previewURL);
    }

    selectedImage = null;
    previewURL = null;

    imagePreview.removeAttribute("src");
    imagePreview.hidden = true;

    imageInput.value = "";

    uploadBtn.hidden = false;
    removeImageBtn.hidden = true;

    formStatus.textContent = "";

});




// result page

const homepage = document.getElementById("homepage");
const creatorResult = document.getElementById("creatorResult");
const copyLinkBtn = document.getElementById("copyLinkBtn");
const copyStatus = document.getElementById("copyStatus");

let shareLink = "";

function showCreatorResult(link) {

    shareLink = link;

    homepage.hidden = true;
    creatorResult.hidden = false;

    copyLinkBtn.focus();

}




copyLinkBtn.addEventListener("click", async function () {

    if (!shareLink) return;

    try {
        await navigator.clipboard.writeText(shareLink);

        copyStatus.textContent = "Demo link copied!";

    } catch (error) {

        copyStatus.textContent =
            "Copy this demo link: " + shareLink;

    }

});



// loading functionality
const loadingOverlay = document.getElementById("loadingOverlay");


loadingOverlay.addEventListener("cancel", function (event) {
    event.preventDefault();
});


angpaoForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (loadingOverlay.open) {
        return;
    }

    const message = messageInput.value.trim();

    if (!message) {
        formStatus.textContent = "Please write a short message.";
        return;
    }

    if (!selectedImage) {
        formStatus.textContent = "Please upload an image.";
        return;
    }

    formStatus.textContent = "";

    createOverlay.close();
    loadingOverlay.showModal();

    
// Temporary lang

setTimeout(function () {

    const demoLink = new URL(
        "open.html?demo=1",
        window.location.href
    ).href;

    loadingOverlay.close();
    showCreatorResult(demoLink);

}, 2500);


});
