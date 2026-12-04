const favouriteOutfitGrid = document.querySelector("favourite-outfit-grid");

async function displayFavouriteOutfits() {
  try {
    const outfit = await loadOutfits();

    favouriteOutfitGrid.innerHTML = "";

    const favouriteOutfit = loadOutfits.filter((outfit) => {
      return outfit.isFavourite === true;
    });

    if (favouriteOutfit.length === 0) {
      favouriteOutfitGrid.textContent = "No favourite outfits.";
      return;
    }
    favouriteOutfit.forEach((outfit) => {
      const card = createOutfitCard(outfit);

      favouriteOutfitGrid.append(card);
    });
  } catch (error) {
    favouriteOutfitGrid.textContent = error.message;
  }
}

displayFavouriteOutfits();
