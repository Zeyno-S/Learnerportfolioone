

function startGame() {

    document.getElementById("loading-screen")
        .classList.add("hidden");

    document.getElementById("character-screen")
        .classList.remove("hidden");

}


function assistantReact(character) {

    const message = document.getElementById("assistant-message");

    if (character === "marmeladov") {

        message.innerText =
            "REALLY? THIS PATH HAS NO GROWTH. ONLY STAGNATION.";

    }

    else if (character === "svidrigailov") {

        message.innerText =
            "ABSOLUTELY NOT. MORAL DECAY DETECTED. DISMISSED.";

    }

    else if (character === "megatron") {

        message.innerText =
            "FASCINATING...";

    }

}


function assistantReset() {

    document.getElementById("assistant-message")
        .innerText = "GREETINGS, I'M TELETRAAN-1.";

}


function denyAccess(event, character) {

    event.stopPropagation();

    const error = document.getElementById("error-message");
    const message = document.getElementById("assistant-message");

    if (character === "marmeladov") {

        error.innerText =
            "ERROR // PATH UNAVAILABLE";

    }

    else if (character === "svidrigailov") {

        error.innerText =
            "WARNING // SUBJECT REJECTED";

    }

    error.classList.add("show");

    message.innerText = "ACCESS DENIED.";

    setTimeout(() => {

        error.classList.remove("show");

        message.innerText =
            "GREETINGS, I'M TELETRAAN-1.";

    }, 1800);

}


function selectMegatron(event) {

    event.stopPropagation();

    document.getElementById("character-screen")
        .classList.add("hidden");

    document.getElementById("story-screen")
        .classList.remove("hidden");

    currentSlide = 0;

    showStorySlide();

}


const storySlides = [


    {
        title: "WORLD BUILDING",

        image: "https://tfwiki.net/mediawiki/images2/thumb/9/9d/Thefunctionistcouncil.jpg/300px-Thefunctionistcouncil.jpg",

        text: "In the beginning, Primus and the guiding hand created the knights of cybertron, plunging the planet into a technoorganic golden age, yet after a conflict expediting the knights off world, in their absence, a functionist [utilitarian] senate created a brutal caste system that was only logical, a mechs alt-form would naturally dictate the job they were best at, therefore under logic and reason they would be happiest here. [Socialist Utopia, Cherneshevksy]"
    },


    {
        title: "THE MINER",

        image: "https://i.redd.it/oc8e0piq17va1.png",

        text: "Megatron, a mech sent to work deep underground because of his frame type wrote his manifesto, 'Towards Peace' this was originally supposed to be an essay on how intelectuall awakening could be the solution to the caste system, but something happening in the city RODION, and Megatron changed his ideology to 'Peace Through Tyranny' and championed the name 'The Decepticons' because the are all being decieved."
    },



    {
        title: "THE NAPOLEON",

        image: "https://i.redd.it/ne8qekszw4f81.jpg",

        text: "In the gladitorial pits of kaon megatron proved he could achieve something through suffering, he beat a mocking secuity gaurd to death, drawing attention to him and giving him the following to overthrow the council"
    },


    {
        title: "THE TRIAL",

        image: "https://external-preview.redd.it/megatrons-story-arc-summarized-idw-comics-v0-bu9cVMp9qptPPghZI-dkUwEVVyJRMq4svApeTwRx8sg.jpg?auto=webp&s=ba8efab353af56e9f13786c9c108da9daa4456c1",

        text: "Ending the war with 4.6 billion Cybertronian deaths and over 100 billion non-Cybertronian deaths, Megatron was tried for grade one atrocities, megatrons fate should be sealed, he truely changed society for better or worse, but he is IRREEMABLE"
    },



    {
        title: "THE PRISONER",

        image: "https://preview.redd.it/transformers-megatron-idw-fate-after-his-final-trial-v0-34qlrg85phw31.jpg?width=750&format=pjpg&auto=webp&s=855d520b997036553a02ac02d5ee4f41d8880412",

        text: "Megatron pulled a stunt at his own trial, stating he wishes to be tried only by the true gods of cybertron, he sets off with the crew of the lost light ship to get his judgement deep in space, but its the cold abyss of space that changes him, he realizes there is no way to justify death after witnessing in tangiable form the harm he did to cybertronians, a field of flowers encapsulating a whole planet, each flower representing 12 lives lost, he realizes he went too far"
    }

];



let currentSlide = 0;

const assistantBox =
    document.getElementById("assistant-select");

const characterScreen =
    document.getElementById("character-screen");

const storyScreen =
    document.getElementById("story-screen");

function showStorySlide() {

    const slide = storySlides[currentSlide];

    const image = document.getElementById("story-image");

    const placeholder =
        document.getElementById("story-image-placeholder");

    const assistantMessage =
        document.getElementById("assistant-message");



    document.getElementById("slide-title").innerText =
        slide.title;



    document.getElementById("story-text").innerText =
        slide.text;


    if (currentSlide === 2) {


        storyScreen.appendChild(assistantBox);

        assistantBox.classList.remove("hidden");

        assistantMessage.innerText =
            "THIS IS WHERE MEGATRON DIFFERS FROM RASKOLNIKOV, DEAR PLAYER. THIS IS WHAT SEPARATES SCI-FI AND REALISM.";

    }

    else if (currentSlide === 4) {


        storyScreen.appendChild(assistantBox);

        assistantBox.classList.remove("hidden");

        assistantMessage.innerText =
            "ISN'T IT FASCINATING, DEAR PLAYER? SCIENCE FICTION AND TECHNOLOGICAL ADVANCEMENT ALLOW US TO EXPAND RASKOLNIKOV'S STRUGGLE TO A COSMIC SCALE. YET, BENEATH THE METAL, THE GALAXIES, AND THE GRAND IDEOLOGIES, WE RETURN TO THE SAME HUMAN QUESTIONS: HOW DO WE RECKON WITH THE CONSEQUENCES OF ATROCITY? CAN ONE TRULY ESCAPE THE WEIGHT OF DEATH? AND IS REDEMPTION POSSIBLE WITHOUT CONFRONTING ONE'S OWN MORAL GUILT? PERHAPS, WHETHER IN NINETEENTH-CENTURY RUSSIA OR THE DISTANT FUTURE OF CYBERTRON, THE SEARCH FOR JUDGMENT, FAITH, AND REDEMPTION REMAINS UNIVERSAL.";

    }

    else {

        characterScreen.appendChild(assistantBox);

        assistantBox.classList.add("hidden");

        assistantReset();

    }



    if (slide.image !== "") {

        image.src = slide.image;

        image.alt = slide.title;

        image.style.display = "block";

        placeholder.style.display = "none";

    }

    else {

        image.style.display = "none";

        image.removeAttribute("src");

        placeholder.style.display = "block";

        placeholder.innerText =
            "IMAGE PLACEHOLDER // " + slide.title;

    }


    document.getElementById("story-counter").innerText =
        "ARCHIVE FILE " +
        String(currentSlide + 1).padStart(2, "0") +
        " // 05";


    /* UPDATE BUTTONS */

    document.getElementById("previous-button").disabled =
        currentSlide === 0;

    document.getElementById("next-button").disabled =
        currentSlide === storySlides.length - 1;

}


function nextStory() {

    if (currentSlide < storySlides.length - 1) {

        currentSlide++;

        showStorySlide();

    }

}


/* ================================= */
/* PREVIOUS STORY SLIDE              */
/* ================================= */

function previousStory() {

    if (currentSlide > 0) {

        currentSlide--;

        showStorySlide();

    }

}



function returnToSelect() {

    characterScreen.appendChild(assistantBox);

    assistantBox.classList.remove("hidden");

    assistantReset();


    storyScreen.classList.add("hidden");

    characterScreen.classList.remove("hidden");

    currentSlide = 0;

}
