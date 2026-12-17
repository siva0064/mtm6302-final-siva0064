// Application logic for Recipe Finder.

// ===== 1. State =====
const categories = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  desserts: "Desserts",
  snacks: "Snacks"
};

let currentView = "home";
let previousView = "home";
let currentRecipeId = null;
let randomScope = null;
let lastRandomId = null;
let messageTimer;
const STORAGE_KEY = "mtm6302-recipe-finder-favourites";
let favouriteIds = [];
let favouritesSaved = false;
let favouritesFilter = "all";

// ===== 2. DOM elements =====
const nav = document.querySelector(".site-header nav");
const main = document.querySelector("#main");
const homeList = document.querySelector("#view-home .recipe-grid");
const categoryList = document.querySelector("#view-category .recipe-grid");
const categoryHeading = document.querySelector("#category-heading");
const categoryRandomize = document.querySelector("#category-randomize");
const noRecipes = document.querySelector("#no-recipes");
const recipeHeading = document.querySelector("#recipe-heading");
const recipeImage = document.querySelector(".recipe-top img");
const recipeDescription = document.querySelector(".recipe-info p");
const recipeFacts = document.querySelectorAll(".recipe-facts dd");
const ingredientList = document.querySelector(".recipe-details ul");
const stepList = document.querySelector(".recipe-details ol");
const randomizeAgain = document.querySelector("#randomize-again");
const statusBox = document.querySelector("#status");
const favouriteButtons = document.querySelectorAll(".favourite-button");
const favouritesHeading = document.querySelector("#favourites-heading");
const favouritesList = document.querySelector("#favourites-list");
const favouritesEmpty = document.querySelector("#favourites-empty");
const favouritesCleared = document.querySelector("#favourites-cleared");
const clearButton = document.querySelector("#clear-favourites");
const favouritesNoMatch = document.querySelector("#favourites-no-match");
const filterButtons = document.querySelectorAll("[data-filter]");

// ===== 3. Storage/Favourites =====
function loadFavourites() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === null) return; // first visit

    const ids = JSON.parse(stored);
    favouriteIds = ids.filter(function (id) {
      return recipes.some(function (recipe) {
        return recipe.id === id;
      });
    });
    favouritesSaved = true;
  } catch (error) {
    showMessage("Something went wrong. Please try again.", "error");
  }
}

function saveFavourites(newIds) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newIds));
    favouriteIds = newIds;
    favouritesSaved = true;
    return true;
  } catch (error) {
    showMessage("Something went wrong. Please try again.", "error");
    return false;
  }
}

function toggleFavourite(id) {
  const wasSaved = favouriteIds.includes(id);
  let newIds;

  if (wasSaved) {
    newIds = favouriteIds.filter(function (savedId) {
      return savedId !== id;
    });
  } else {
    newIds = [...favouriteIds, id];
  }

  if (!saveFavourites(newIds)) return;

  updateFavouriteButtons();
  renderFavourites();
  showMessage(wasSaved ? "Removed from Favourites." : "Added to Favourites!");
}

function handleClear() {
  if (!confirm("Are you sure you want to clear all favourites?")) return;
  if (!saveFavourites([])) return;

  updateFavouriteButtons();
  renderFavourites();
  favouritesHeading.focus();
  showMessage("Your Favourites list is empty.");
}

function updateFavouriteButtons() {
  const isSaved = favouriteIds.includes(currentRecipeId);

  favouriteButtons.forEach(function (button) {
    button.textContent = isSaved ? "Remove from Favourites" : "Add to Favourites";
  });
}

function renderFavourites() {
  const saved = recipes.filter(function (recipe) {
    return favouriteIds.includes(recipe.id);
  });
  const shown = saved.filter(function (recipe) {
    return favouritesFilter === "all" || recipe.category === favouritesFilter;
  });
  renderRecipeCards(shown, favouritesList);

  favouritesList.querySelectorAll("li").forEach(function (item, index) {
    const recipe = shown[index];
    item.insertAdjacentHTML("beforeend",
      `<button type="button" data-action="remove-favourite" data-id="${recipe.id}" aria-label="Remove ${recipe.name}">Remove</button>`);
  });

  filterButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", button.dataset.filter === favouritesFilter);
  });

  favouritesEmpty.hidden = saved.length > 0 || favouritesSaved;
  favouritesCleared.hidden = saved.length > 0 || !favouritesSaved;
  favouritesNoMatch.hidden = saved.length === 0 || shown.length > 0;
  clearButton.hidden = saved.length === 0;
}

// ===== 4. Rendering =====
function showView(name, moveFocus = true) {
  currentView = name;  
  document.querySelectorAll(".view").forEach(function (view) {
    view.hidden = view.id !== `view-${name}`;
  });

  nav.querySelectorAll("button").forEach(function (button) {
    if (button.dataset.view === name) {
      button.setAttribute("aria-current", "page");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  if (moveFocus) {
    document.querySelector(`#${name}-heading`).focus();
  }
}

function renderRecipeCards(list, container) {
  container.innerHTML = "";

  list.forEach(function (recipe) {
    container.innerHTML += `
      <li>
        <button type="button" class="recipe-card" data-action="show-view" data-view="recipe" data-id="${recipe.id}">
          <img src="${recipe.image}" alt="${recipe.imageAlt}" width="600" height="400">
          <span class="card-name">${recipe.name}</span>
          <span class="card-category">${categories[recipe.category]}</span>
        </button>
      </li>`;
  });
}

function renderHome() {
  renderRecipeCards(recipes, homeList);
  noRecipes.hidden = recipes.length > 0;
}

function renderCategory(categoryId) {
  const label = categories[categoryId];
  categoryHeading.textContent = label;
  categoryRandomize.textContent = `Randomize in ${label}`;
  categoryRandomize.dataset.scope = categoryId;

  const matches = recipes.filter(function (recipe) {
    return recipe.category === categoryId;
  });
  renderRecipeCards(matches, categoryList);
}


function renderRecipe(recipe) {
  recipeHeading.textContent = recipe.name;
  recipeImage.src = recipe.image;
  recipeImage.alt = recipe.imageAlt;
  recipeDescription.textContent = recipe.description;

  const difficulty = recipe.difficulty.charAt(0).toUpperCase() + recipe.difficulty.slice(1);
  recipeFacts[0].textContent = categories[recipe.category];
  recipeFacts[1].textContent = difficulty;
  recipeFacts[2].textContent = `${recipe.prepMinutes} minutes`;
  recipeFacts[3].textContent = `${recipe.cookMinutes} minutes`;

  ingredientList.innerHTML = "";
  recipe.ingredients.forEach(function (ingredient) {
    ingredientList.innerHTML += `<li>${ingredient.quantity} ${ingredient.name}</li>`;
  });

  stepList.innerHTML = "";
  recipe.steps.forEach(function (step) {
    stepList.innerHTML += `<li>${step}</li>`;
  });
}

function openRecipe(id, scope = null) {
  const recipe = recipes.find(function (item) {
    return item.id === id;
  });
  if (!recipe) return;

  if (currentView !== "recipe") {
    previousView = currentView;
  }
  currentRecipeId = recipe.id;
  randomScope = scope;
  randomizeAgain.hidden = scope === null;

  renderRecipe(recipe);
  updateFavouriteButtons();
  showView("recipe");
}

function showMessage(text, type = "success") {
  statusBox.textContent = text;
  statusBox.dataset.type = type;

  clearTimeout(messageTimer);
  messageTimer = setTimeout(function () {
    statusBox.textContent = "";
  }, 4000);
}

// ===== 5. Event handlers =====
function getRecipePool(scope) {
  if (scope === "all") return recipes;

  return recipes.filter(function (recipe) {
    return recipe.category === scope;
  });
}

function pickRandomRecipe(pool) {
  if (pool.length === 1) return pool[0];

  const choices = pool.filter(function (recipe) {
    return recipe.id !== lastRandomId;
  });
  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

function handleRandomize(scope) {
  const pool = getRecipePool(scope);

  if (pool.length === 0) {
    showMessage("No recipes available right now. Please try again later.", "error");
    return;
  }

  const recipe = pickRandomRecipe(pool);
  lastRandomId = recipe.id;
  openRecipe(recipe.id, scope);

  if (pool.length === 1) {
    showMessage("This is the only recipe in this category.");
  }
}

function handleClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;

  if (action === "randomize") {
    handleRandomize(button.dataset.scope);
    return;
  }
  if (action === "randomize-again") {
    handleRandomize(randomScope);
    return;
  }  if (action === "toggle-favourite") {
        if (event.detail > 1) return;
    toggleFavourite(currentRecipeId);
    return;
  }
  if (action === "remove-favourite") {
    toggleFavourite(button.dataset.id);
    favouritesHeading.focus();
    return;
  }  
  
  if (action === "filter") {
    favouritesFilter = button.dataset.filter;
    renderFavourites();
    return;
  }
  if (action !== "show-view") return;

  const view = button.dataset.view;

  if (button.id === "back-button") {
    showView(previousView);
  } else if (view === "recipe") {
    openRecipe(button.dataset.id);
  } else if (view === "category") {
    renderCategory(button.dataset.id);
    showView("category");
  } else if (view === "home" || view === "favourites") {
    showView(view);
  }
}

// ===== 6. Startup =====
nav.addEventListener("click", handleClick);
main.addEventListener("click", handleClick);
clearButton.addEventListener("click", handleClear);
loadFavourites();
renderHome();
renderFavourites();
showView("home", false);