const openingStage = document.getElementById("openingStage");
const openAngpaoBtn = document.getElementById("openAngpaoBtn");
const openHint = document.getElementById("openHint");
const recipientReveal = document.getElementById("recipientReveal");

let tapCount = 0;
let isAnimating = false;


function revealAngpao() {

    openingStage.hidden = true;
    recipientReveal.hidden = false;

    document.getElementById("flipCard").focus();

}


openAngpaoBtn.addEventListener("click", function () {

    if (openAngpaoBtn.disabled || isAnimating) return;

    const reducedMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    tapCount++;


    // 1st tapps

    if (tapCount === 1) {

        if (reducedMotion) {
            openHint.textContent = "Tap once more to open!";
            return;
        }

        isAnimating = true;

        openingStage.classList.add("teasing");

        setTimeout(function () {

            openingStage.classList.remove("teasing");

            openHint.textContent = "Tap once more to open!";

            isAnimating = false;

        }, 500);

        return;
    }


    // 2nd tapps

    openAngpaoBtn.disabled = true;
    openHint.textContent = "Opening your angpao...";

    if (reducedMotion) {
        revealAngpao();
        return;
    }

    openingStage.classList.add("shaking");

    setTimeout(function () {

        openingStage.classList.remove("shaking");
        openingStage.classList.add("bursting");

        setTimeout(revealAngpao, 500);

    }, 800);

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






// loading out real angpao data from backend

const revealImage = document.getElementById("revealImage");
const christmasMessage = document.getElementById("christmasMessage");

async function loadAngpao() {

    openAngpaoBtn.disabled = true;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        openHint.textContent = "Invalid angpao link.";
        return;
    }

    try {

        const response = await fetch(
            `/api/angpaos/${encodeURIComponent(id)}`,
            { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok || data.status !== "ok") {
            openHint.textContent =
                data.message || "Unable to load angpao.";
            return;
        }

        revealImage.src = data.imageUrl;
        christmasMessage.textContent = data.message;

        await revealImage.decode();

        openAngpaoBtn.disabled = false;
        openHint.textContent = "Tap twice to open";

    } catch (error) {

        openHint.textContent =
            "Unable to load angpao. Please refresh the page.";

    }

}

loadAngpao();
