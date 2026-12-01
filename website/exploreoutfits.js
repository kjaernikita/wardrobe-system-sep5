const colourFilter = document.querySelector("#colour-filter");
const styleFilter = document.querySelector("#style-filter");
const palettePreview = document.querySelector("#palette-preview");
const exploreForm = document.querySelector("#explore-form");
const explorePreference = document.querySelector("#explore-preference");
const exploreResults = document.querySelector("#explore-results");
const backButton = document.querySelector("#back-button");

//Colour palettes images

const palettes ={
    blackwhite: "images/palettes/blackwhite.png",
    neutral: "images/palettes/neutral.png",
    earth: "images/palettes/earth.png",
    vintage: "images/palettes/vintage.png",
    blues: "images/palettes/blues.png" 
};

//Display selected colour palette

colourFilter.addEventListener("change", function(){
    const selectedColour = colourFilter.value;

    if (selectedColour === "all"){
        palettePreview.hidden = true;
    } else {
        palettePreview.src = palettes[selectedColour];
        palettePreview.hidden = false;
    }
});

//Find outfits
exploreForm.addEventListener("submit", function (event){
    event.preventDefault();

    const selectedColour = colourFilter.value;
    const selectedStyle = styleFilter.value;

    console.log("Selected colour", selectedColour);
    console.log("Selected Style:", selectedStyle);

    explorePreference.hidden = true;
    exploreResults.hidden = false;
});

//Return to filters
backButton.addEventListener("click", function (){
    exploreResults.hidden = true;
    explorePreference.hidden = false;
});
