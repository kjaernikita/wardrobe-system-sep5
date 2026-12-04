const favouriteGrid = document.querySelector("#favourite-outfit-grid");

async function displayFavouriteOutfits() {
    try {
        const outfits = await loadOutfits();
        const favourites = outfits.filter((outfit) => outfit.isFavourite);

        favouriteGrid.replaceChildren();

        if (favourites.length === 0) {
            favouriteGrid.textContent = "No favourite outfits.";
            return;
        }

        favourites.forEach((outfit) => {
            const card = createOutfitCard(outfit, (updatedOutfit) => {
                if (!updatedOutfit.isFavourite) {
                    card.remove();

                    if (favouriteGrid.childElementCount === 0) {
                        favouriteGrid.textContent = "No favourite outfits.";
                    }
                }
            });

            favouriteGrid.append(card);
        });
    } catch (error) {
        favouriteGrid.textContent = error.message;
    }
}

displayFavouriteOutfits();