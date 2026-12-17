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

// ===== 3. Storage =====
// loadFavourites():
//   read STORAGE_KEY
//   if no key: return empty list, saved = false
//   if unreadable or not a list of strings: return empty list, show error,
//     and leave the stored value alone until the user makes a change
//   else: keep only ids that match a recipe, saved = true
// saveFavourites():
//   write favouriteIds as JSON; return true, or false if it fails
// addFavourite(id):
//   if already saved, do nothing
//   add id and save; if saving fails, undo
// removeFavourite(id):
//   remove id and save; if saving fails, undo
// clearFavourites():
//   set favouriteIds to empty and save; if saving fails, restore the list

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
renderHome();
showView("home", false);