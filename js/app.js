// Application logic for Recipe Finder.
// Pseudocode only for Milestone 3. No behaviour is implemented yet.

// ===== 1. State =====
// STORAGE_KEY = "mtm6302-recipe-finder-favourites"
// categories = breakfast, lunch, dinner, desserts, snacks (id and label)
// favouriteIds = empty list
// favouritesSaved = false
// currentView = "home"
// currentCategory, currentRecipeId, randomScope, lastRandomId = nothing
// previousView = home
// favouritesFilter = "all"

// ===== 2. DOM elements =====
// Collect once: nav, main, status, the four view sections and their headings,
// category Randomize button, favourite buttons, Randomize again, Back,
// Clear all, favourites list, filter buttons and empty messages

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
// showView(name):
//   hide all views, show the chosen one
//   mark the matching nav button as current, move focus to its heading
// renderRecipeCards(recipes, container):
//   empty the container; add one card per recipe
// renderHome():
//   draw category cards and all recipes
//   if there are no recipes, show the no-recipes message
// renderCategory(categoryId):
//   set heading and Randomize button label and scope; draw that category
// renderRecipe(recipe):
//   fill image, name, description, facts, ingredients and steps
//   show Randomize again only if randomScope is set
//   updateFavouriteButtons()
// renderFavourites():
//   update the pressed filter; draw the filtered favourites with Remove buttons
//   if nothing saved ever: show first-visit message
//   else if list is empty: show cleared message
//   else if filter has no match: show filter message
//   hide Clear all when the list is empty
// updateFavouriteButtons():
//   set both buttons to "Add to" or "Remove from Favourites"
// showMessage(text, type):
//   put text in status with success or error type; clear after a few seconds

// ===== 5. Event handlers =====
// getRecipePool(scope): all recipes, or those in one category
// pickRandomRecipe(pool, lastId):
//   if pool is empty, return nothing; if one recipe, return it
//   else pick at random, never the same as lastId
// handleRandomize(scope):
//   pool = getRecipePool(scope)
//   if empty: "No recipes available right now. Please try again later."
//   else: set randomScope, lastRandomId and currentRecipeId; render and show it
//   if only one recipe in the pool, tell the user
// handleToggleFavourite(id):
//   add or remove; show "Added to Favourites!" or "Removed from Favourites."
//   on failure: "Something went wrong. Please try again."
//   update buttons and Favourites view
// handleClear():
//   ask "Are you sure?"; if cancelled, do nothing
//   clearFavourites, renderFavourites, show "Your Favourites list is empty."
// handleFilter(filter):
//   ignore unknown values; set favouritesFilter; renderFavourites
// handleClick(event):
//   find the closest element with data-action; if none, stop
//   show-view: check the view and id exist
//     recipe card: save previousView, clear randomScope, render and show recipe
//     category: render and show category
//     favourites or home: render and show it
//   Back button: return to previousView
//   randomize: handleRandomize(scope)
//   randomize-again: handleRandomize(randomScope)
//   toggle-favourite: handleToggleFavourite(currentRecipeId)
//   remove-favourite: handleToggleFavourite(id)
//   filter: handleFilter(filter)

// ===== 6. Startup =====
// init():
//   collect DOM elements; set default state
//   loadFavourites
//   renderHome
//   add click listeners to nav, main and Clear all
//   showView("home")