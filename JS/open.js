const openingStage = document.getElementById("openingStage");
const openAngpaoBtn = document.getElementById("openAngpaoBtn");
const openHint = document.getElementById("openHint");
const recipientReveal = document.getElementById("recipientReveal");

let tapCount = 0;


function revealAngpao() {

    openingStage.hidden = true;
    recipientReveal.hidden = false;

    document.getElementById("flipCard").focus();

}


openAngpaoBtn.addEventListener("click", function () {

    if (openAngpaoBtn.disabled) return;

    tapCount++;

    if (tapCount === 1) {

        openHint.textContent = "Tap once more to open!";
        return;

    }

    openAngpaoBtn.disabled = true;
    openHint.textContent = "Opening your angpao...";


    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        revealAngpao();
        return;

    }


    openingStage.classList.add("shaking");

    setTimeout(function () {

        openingStage.classList.remove("shaking");
        openingStage.classList.add("bursting");

        setTimeout(revealAngpao, 500);

    }, 650);

});


// flip card functionality

const flipCard = document.getElementById("flipCard");
const flipBtn = document.getElementById("flipBtn");
const cardCaption = document.getElementById("cardCaption");
const imageFace = document.getElementById("imageFace");
const messageFace = document.getElementById("messageFace");


function flipAngpaoCard() {

    const isFlipped = flipCard.classList.toggle("flipped");

    flipCard.setAttribute("aria-pressed", String(isFlipped));

    imageFace.setAttribute("aria-hidden", String(isFlipped));
    messageFace.setAttribute("aria-hidden", String(!isFlipped));

    cardCaption.textContent = isFlipped
        ? "A little Christmas message."
        : "Scan to send your pamasko!";

    flipCard.setAttribute("aria-label", isFlipped
        ? "Flip back to image"
        : "Flip the card");

    flipBtn.textContent = isFlipped
        ? "⤾ Flip back to image"
        : "⤾ Flip the card";

}


flipCard.addEventListener("click", flipAngpaoCard);

flipBtn.addEventListener("click", flipAngpaoCard);
