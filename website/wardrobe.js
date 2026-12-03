// Dette er kun til at teste at det virker, når databasen
// er oppe at køre sletter vi dette og elementerne kommer ind
// gennem databasen.
console.log("Wardrobe.js is running");
const clothingItems = [
  {
    id: 1,
    name: "White T-shirt",
    category: "top",
    colour: "white",
    icon: "👕",
  },
  {
    id: 2,
    name: "Blue Jeans",
    category: "trousers",
    colour: "blue",
    icon: "👖",
  },
  {
    id: 3,
    name: "Black Jacket",
    category: "outerwear",
    colour: "black",
    icon: "🧥",
  },
  {
    id: 4,
    name: "White Sneakers",
    category: "shoes",
    colour: "white",
    icon: "👟",
  },
  {
    id: 5,
    name: "White Shirt",
    category: "top",
    colour: "white",
    icon: "👔",
  },
];

const clothingGrid = document.querySelector("#clothing-grid");
const categoryFilter = document.querySelector("#category-filter");
const favouriteFilter = document.querySelector("#favourite-filter");

let favourites = JSON.parse(localStorage.getItem("favouriteClothing") || "[]");

function toggleFavourite(item) {
  const isFavourite = favourites.some((favourite) => favourite.id == item.id);

  if (isFavourite) {
    favourites = favourites.filter((favourite) => favourite.id !== item.id);
  } else {
    favourites.push(item);
  }

  localStorage.setItem("favouriteClothing", JSON.stringify(favourites));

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
    icon.textContent = item.icon;

    const name = document.createElement("p");
    name.textContent = item.name;

    card.append(button, icon, name);
    clothingGrid.append(card);
  });
}
categoryFilter.addEventListener("change", displayClothing);
favouriteFilter.addEventListener("change", displayClothing);
displayClothing();
