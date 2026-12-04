const colourFilter = document.querySelector("#colour-filter");
const styleFilter = document.querySelector("#style-filter");
const palettePreview = document.querySelector("#palette-preview");
const exploreForm = document.querySelector("#explore-form");
const explorePreference = document.querySelector("#explore-preference");
const exploreResults = document.querySelector("#explore-results");
const backButton = document.querySelector("#back-button");
const matchingItemsText = document.querySelector("#matching-items");

let clothingItems = [];

const palettes = {
  blackwhite: "images/palettes/blackwhite.png",
  neutral: "images/palettes/neutral.png",
  earth: "images/palettes/earth.png",
  vintage: "images/palettes/vintage.png",
  blues: "images/palettes/blues.png",
};

async function loadClothing() {
  try {
    const response = await fetch("http://127.0.0.1:3000/api/clothing-items");
    if (!response.ok) {
      throw new Error("Could not load clothing items.");
    }
    clothingItems = await response.json();

    updateMatchingItems();
  } catch (error) {
    matchingItemsText.textContent = error.message;
  }
}

function updateMatchingItems() {
  const selectedColour = colourFilter.value;

  const matchingItem = clothingItems.filter((item) => {
    return (
      selectedColour === "all" ||
      colourPalettes[selectedColour]?.includes(item.colour)
    );
  });

  const count = matchingItem.length;

  if (count === 0) {
    matchingItemsText.textContent = "No matching clothing items.";
  } else if (count === 1) {
    matchingItemsText.textContent = "1 matching clothing item.";
  } else {
    matchingItemsText.textContent = `${count} matching clothing items.`;
  }
}

colourFilter.addEventListener("change", function () {
  const selectedColour = colourFilter.value;

  if (selectedColour === "all") {
    palettePreview.hidden = true;
  } else {
    palettePreview.src = palettes[selectedColour];
    palettePreview.hidden = false;
  }
  updateMatchingItems();
});

exploreForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const selectedColour = colourFilter.value;
  const selectedStyle = styleFilter.value;

  console.log("Selected colour", selectedColour);
  console.log("Selected Style:", selectedStyle);

  explorePreference.hidden = true;
  exploreResults.hidden = false;
});

backButton.addEventListener("click", function () {
  exploreResults.hidden = true;
  explorePreference.hidden = false;
});
loadClothing();
