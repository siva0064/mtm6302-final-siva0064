// Recipe data for Recipe Finder.

const recipes = [

  {
    id: "pancakes",
    name: "Pancakes",
    category: "breakfast",
    description: "Fluffy pancakes for an easy weekend breakfast.",
    image: "images/pancake.jpg",
    imageAlt: "A stack of pancakes topped with strawberries and syrup",
    prepMinutes: 10,
    cookMinutes: 15,
    difficulty: "easy",
    ingredients:
        [
            { quantity: "1 cup", name: "all-purpose flour" },
            { quantity: "1 tablespoon", name: "sugar" },
            { quantity: "2 teaspoons", name: "baking powder" },
            { quantity: "1/4 teaspoon", name: "salt" },
            { quantity: "3/4 cup", name: "milk" },
            { quantity: "1", name: "egg" },
            { quantity: "2 tablespoons", name: "melted butter" }
        ],
    steps: 
        [
            "Whisk the flour, sugar, baking powder and salt.",
            "Add the milk, egg and butter. Stir until just combined.",
            "Heat a lightly buttered pan over medium heat.",
            "Pour in 1/4 cup of batter for each pancake.",
            "Flip when bubbles form, then cook until golden."
        ]
  },

  {
    id: "vegetable-stir-fry",
    name: "Vegetable Stir Fry",
    category: "lunch",
    description: "Saucy noodles with crisp vegetables, ready in under half an hour.",
    image: "images/veg-stir-fry.jpg",
    imageAlt: "Noodle and vegetable stir fry in a white bowl",
    prepMinutes: 15,
    cookMinutes: 10,
    difficulty: "easy",
    ingredients: 
        [
            { quantity: "200 g", name: "noodles" },
            { quantity: "1 tablespoon", name: "vegetable oil" },
            { quantity: "1", name: "bell pepper, sliced" },
            { quantity: "1", name: "zucchini, chopped" },
            { quantity: "1", name: "onion, sliced" },
            { quantity: "2 cloves", name: "garlic, minced" },
            { quantity: "3 tablespoons", name: "soy sauce" },
            { quantity: "1 tablespoon", name: "honey" }
        ],
    steps:
        [
        "Cook the noodles as the package says, then drain.",
        "Heat the oil in a large pan over high heat.",
        "Stir fry the onion, pepper and zucchini for 4 to 5 minutes.",
        "Add the garlic and cook for 1 minute.",
        "Add the noodles, soy sauce and honey. Toss until coated and hot."
        ]
  },

  {
    id: "chicken-alfredo",
    name: "Chicken Alfredo",
    category: "dinner",
    description: "Creamy parmesan pasta topped with sliced chicken.",
    image: "images/chicken-alfredo.jpg",
    imageAlt: "A plate of chicken alfredo pasta",
    prepMinutes: 10,
    cookMinutes: 25,
    difficulty: "medium",
    ingredients:   
    [
        { quantity: "250 g", name: "fettuccine" },
        { quantity: "2", name: "chicken breasts" },
        { quantity: "1 tablespoon", name: "olive oil" },
        { quantity: "2 tablespoons", name: "butter" },
        { quantity: "2 cloves", name: "garlic, minced" },
        { quantity: "1 cup", name: "heavy cream" },
        { quantity: "1 cup", name: "grated parmesan" },
        { quantity: "To taste", name: "salt and pepper" }
    ],
    steps: 
    [
      "Season the chicken with salt and pepper.",
      "Cook it in the oil until it reaches 74°C inside, then rest and slice.",
      "Cook the fettuccine as the package says, then drain.",
      "Melt the butter, cook the garlic for 1 minute, then add the cream.",
      "Simmer for a few minutes and stir in the parmesan.",
      "Toss the pasta in the sauce and top with the chicken."
    ]
  },

  {
    id: "macarons",
    name: "Macarons",
    category: "desserts",
    description: "Crisp almond shells with a chocolate filling.",
    image: "images/macarons.jpg",
    imageAlt: "Blue, pink and yellow macarons stacked on a plate",
    prepMinutes: 60,
    cookMinutes: 18,
    difficulty: "hard",
    ingredients: 
    [
        { quantity: "100 g", name: "almond flour" },
        { quantity: "100 g", name: "icing sugar" },
        { quantity: "75 g", name: "egg whites" },
        { quantity: "75 g", name: "granulated sugar" },
        { quantity: "A few drops", name: "gel food colouring" },
        { quantity: "100 g", name: "chocolate, chopped" },
        { quantity: "100 ml", name: "heavy cream" }
    ],
    steps: 
    [
        "Sift the almond flour and icing sugar together.",
        "Whip the egg whites, adding the sugar slowly, until stiff peaks form.",
        "Add the colouring, then fold in the dry mix until the batter flows slowly.",
        "Pipe small rounds onto a lined tray and tap the tray to release air.",
        "Rest for 30 to 60 minutes, until the tops feel dry.",
        "Bake at 150°C for 15 to 18 minutes, then cool completely.",
        "Heat the cream, pour it over the chocolate and stir. Cool until thick.",
        "Sandwich the shells with the filling."
    ]
  },

  {
    id: "homemade-potato-chips",
    name: "Homemade Potato Chips",
    category: "snacks",
    description: "Thin, crispy oven-baked chips with a pinch of salt.",
    image: "images/potato-chips.jpg",
    imageAlt: "A bowl of potato chips",
    prepMinutes: 15,
    cookMinutes: 20,
    difficulty: "easy",
    ingredients:
    [
        { quantity: "2 large", name: "potatoes" },
        { quantity: "1 tablespoon", name: "olive oil" },
        { quantity: "1/2 teaspoon", name: "salt" },
        { quantity: "1/4 teaspoon", name: "paprika (optional)" }
    ],
    steps: 
    [
        "Heat the oven to 200°C and line two trays.",
        "Slice the potatoes very thin and pat them dry.",
        "Toss with the oil, salt and paprika.",
        "Spread in a single layer on the trays.",
        "Bake for 15 to 20 minutes, turning once, until golden. Watch closely near the end."
    ]
  }
  
];