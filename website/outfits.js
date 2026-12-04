async function loadOutfits() {
    const response = await fetch("http://127.0.0.1:3000/api/outfits");

    if (!response.ok) {
        throw new Error("Could not load outfits.");
    }

    return response.json();
}

function createOutfitCard(outfit, onFavouriteChange = () => {}) {
    const card = document.createElement("article");
    card.classList.add("outfit-card");

    const images = document.createElement("div");
    images.classList.add("outfit-images");

    outfit.clothingItems.forEach((item) => {
        if (!item.imageUrl) {
            const label = document.createElement("span");
            label.textContent = item.name;
            images.append(label);
            return;
        }

        const image = document.createElement("img");
        image.src = item.imageUrl;
        image.alt = item.name;
        images.append(image);
    });

    const name = document.createElement("p");
    name.textContent = outfit.name;

const favouriteButton = document.createElement("button");
favouriteButton.classList.add("favourite-button");
favouriteButton.type = "button";
favouriteButton.setAttribute("aria-label", `Favourite ${outfit.name}`);

const status = document.createElement("span");
status.setAttribute("role", "status");

function updateHeart() {
    favouriteButton.textContent = outfit.isFavourite ? "♥" : "♡";
    favouriteButton.setAttribute("aria-pressed", String(Boolean(outfit.isFavourite)));
}

updateHeart();

favouriteButton.addEventListener("click", async () => {
    favouriteButton.disabled = true;
    status.textContent = "";

    try {
        const response = await fetch(
            `http://127.0.0.1:3000/api/outfits/${outfit.id}/favourite`,
            { method: "POST" }
        );

        if (!response.ok) {
            throw new Error("Could not update favourite.");
        }

        const result = await response.json();
        outfit.isFavourite = result.isFavourite;
        updateHeart();
        onFavouriteChange(outfit);
    } catch (error) {
        status.textContent = error.message;
    } finally {
        favouriteButton.disabled = false;
    }
});

card.append(images, name, favouriteButton, status);
    return card;
}