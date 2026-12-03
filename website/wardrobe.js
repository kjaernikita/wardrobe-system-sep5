// Dette er kun til at teste at det virker, når databasen
// er oppe at køre sletter vi dette og elementerne kommer ind
// gennem databasen.
console.log("Wardrobe.js is running");
let clothingItems = [];

const clothingGrid = document.querySelector("#clothing-grid");
const categoryFilter = document.querySelector("#category-filter");
const favouriteFilter = document.querySelector("#favourite-filter");

let favourites = JSON.parse(localStorage.getItem("wardrobeDatabaseFavourites") || "[]");

function toggleFavourite(item) {
  const isFavourite = favourites.some((favourite) => favourite.id == item.id);

  if (isFavourite) {
    favourites = favourites.filter((favourite) => favourite.id !== item.id);
  } else {
    favourites.push(item);
  }

  localStorage.setItem("wardrobeDatabaseFavourites", JSON.stringify(favourites));

  displayClothing();
}

function displayClothing() {
  clothingGrid.innerHTML = "";

  const selectedCategory = categoryFilter.value;
 const onlyFavourites = favouriteFilter.checked;

  clothingItems.forEach((item) => {
    const isFavourite = favourites.some(
      (favourite) => favourite.id === item.id,
    );

    if (selectedCategory != "all" && item.category !== selectedCategory) {
      return;
    }
    if (onlyFavourites && !isFavourite) {
      return;
    }
    const card = document.createElement("article");
    card.classList.add("clothing-card");
    card.dataset.category = item.category;

    const button = document.createElement("button");
    button.classList.add("favourite-button");
    button.type = "button";
    button.setAttribute("aria-label", "Toggle favorite");
    button.setAttribute("aria-pressed", isFavourite);
    button.textContent = isFavourite ? "♥" : "♡";

    button.addEventListener("click", () => {
      toggleFavourite(item);
    });

    const icon = document.createElement("span");
    icon.classList.add("clothing-icon");
    icon.textContent = "-";

    const name = document.createElement("p");
    name.textContent = item.name;

    card.append(button, icon, name);
    clothingGrid.append(card);
  });
}
categoryFilter.addEventListener("change", displayClothing);
favouriteFilter.addEventListener("change", displayClothing);
async function loadClothing() {
  try {
    const response = await fetch("http://127.0.0.1:3000/api/clothing-items");

    if (!response.ok) {
      throw new Error("Could not load wardrobe items.");
    }

    clothingItems = await response.json();
    displayClothing();
  } catch (error) {
    clothingGrid.textContent = error.message;
  }
}

loadClothing();
