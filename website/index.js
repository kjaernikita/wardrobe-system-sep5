// index.js gets very small because outfits.js is created this make sure that 
// the code does not inpeace DRY (Dont Repeat Yourself) and RESABILLITY. 

const outfitGrid = document.querySelector("#outfit-grid");

async function displayRecentOutfits(){
    try {
        const outfits = await loadOutfits();

        outfitGrid.innerHTML = "";

        if(outfits.length === 0) {
            outfitGrid.textContent = "No recent outfits."
            return;
        }

        const recentOutfits = outfits.slice(0, 6);

        recentOutfits.forEach((outfit) => {
            const card = createOutfitCard(outfit);

            outfitGrid.append(card);
        });
    } catch (error) {
        outfitGrid.textContent = error.message;
    }
}

displayRecentOutfits();