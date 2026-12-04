// This file convers the outfits from Postgres 
// and forms them into outfits card that is used both on the index page
// aswell as the favourite page. 

async function loadOutfits() {
    const response = await fetch("http://127.0.0.1:3000/api/outfits");

    if (!response.ok) {
        throw new Error ("Could not load outfits.");
    }
    return await response.json();
}

function createOutfitCard (outfit){
    const card = document.createElement("article");
    card.classList.add("outfit-card");

    const images = document.createElement ("div");
    images.classList.add("outfit-images");

    outfit.clothingItems.forEach((item) => {
        const image = document.createElement("img");
        image.src = item.imageUrl;
        image.alt = item.name;
        image.append(image);
    });

    const name = document.createElement("p");
    name.textContent = outfit.name;

    card.append(images, name);

    return card;
}