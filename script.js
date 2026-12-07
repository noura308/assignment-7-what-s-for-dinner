const recipes = [
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    image: "images.jpg",
    level: "Easy",
    cuisine: "American",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide the beef into 4 equal portions and shape into patties.",
      "Season both sides with salt and black pepper.",
      "Heat a grill pan over high heat and cook patties 4 minutes per side.",
      "Add cheese slices on top during the last minute to melt.",
      "Toast the buns lightly, then assemble with sauce, lettuce, tomato, onion and pickles."
    ],
    nutrition: { calories: 650, protein: "35g", carbs: "40g", fat: "38g" },
    tips: [
      "Make a small dent in the center of each patty so it stays flat.",
      "Don't press the patties while cooking — you'll lose the juices.",
      "Let the meat rest 2 minutes before serving."
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    image: "images (7).jpg",
    level: "Medium",
    cuisine: "Indian",
    rating: 4.7,
    reviews: 389,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 10 more minutes and garnish with fresh cilantro."
    ],
    nutrition: { calories: 480, protein: "40g", carbs: "18g", fat: "28g" },
    tips: [
      "Marinate overnight for even more flavor.",
      "Serve with basmati rice or naan bread.",
      "Use chicken thighs for a juicier result."
    ]
  },
  {
    name: "Egyptian Koshari",
    description: "Egypt's famous street food with rice, lentils and spicy tomato sauce",
    image: "images(6).jpg",
    level: "Medium",
    cuisine: "Egyptian",
    rating: 4.9,
    reviews: 612,
    prepTime: 25,
    cookTime: 45,
    servings: 6,
    ingredients: [
      "2 cups rice",
      "1 cup brown lentils",
      "2 cups small macaroni",
      "1 cup chickpeas (cooked)",
      "3 onions, thinly sliced",
      "400g tomato sauce",
      "4 cloves garlic, minced",
      "2 tablespoons vinegar",
      "Cumin, salt and chili flakes"
    ],
    instructions: [
      "Fry the sliced onions in oil until golden and crispy. Set aside.",
      "Boil the lentils until half cooked, then add rice and cook together.",
      "Boil the macaroni in salted water and drain.",
      "Make the sauce: sauté garlic, add tomato sauce, vinegar, cumin and chili. Simmer 15 minutes.",
      "Make the dakka: mix garlic, vinegar, water and cumin.",
      "Layer rice & lentils, macaroni, chickpeas, sauce and top with crispy onions."
    ],
    nutrition: { calories: 550, protein: "18g", carbs: "95g", fat: "10g" },
    tips: [
      "Use the onion frying oil to cook the rice — it adds amazing flavor.",
      "Add dakka just before eating for extra kick.",
      "Fry the onions on medium heat so they don't burn."
    ]
  },
  {
    name: "Spaghetti Carbonara",
    description: "Creamy Italian pasta with eggs, cheese and crispy bacon",
    image: "images (4).jpg",
    level: "Easy",
    cuisine: "Italian",
    rating: 4.5,
    reviews: 298,
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "400g spaghetti",
      "150g beef bacon or pancetta",
      "3 eggs",
      "1 cup grated parmesan cheese",
      "2 cloves garlic",
      "Black pepper",
      "Salt"
    ],
    instructions: [
      "Boil spaghetti in salted water until al dente.",
      "Fry the bacon with garlic until crispy, then remove the garlic.",
      "Whisk eggs with parmesan and lots of black pepper.",
      "Drain pasta (keep 1 cup of pasta water) and add it to the bacon pan off the heat.",
      "Pour the egg mixture and toss quickly, adding pasta water until creamy."
    ],
    nutrition: { calories: 620, protein: "28g", carbs: "72g", fat: "24g" },
    tips: [
      "Always take the pan off the heat before adding eggs so they don't scramble.",
      "Pasta water is the secret to a silky sauce.",
      "Use freshly grated parmesan, not the powdered kind."
    ]
  },
  {
    name: "Chicken Shawarma",
    description: "Middle Eastern spiced chicken wrapped with garlic sauce",
    image: "images (3).jpg",
    level: "Easy",
    cuisine: "Middle Eastern",
    rating: 4.8,
    reviews: 455,
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "700g chicken thighs, sliced",
      "Juice of 1 lemon",
      "3 tablespoons yogurt",
      "1 tablespoon shawarma spice mix",
      "3 cloves garlic, minced",
      "4 pita breads",
      "Pickles and fries",
      "Toum (garlic sauce)"
    ],
    instructions: [
      "Mix yogurt, lemon juice, garlic and spices, then marinate the chicken.",
      "Cook chicken in a hot pan until golden and slightly charred.",
      "Warm the pita bread in the pan.",
      "Spread garlic sauce, add chicken, pickles and fries, then roll tightly.",
      "Toast the wrap for 1 minute on each side."
    ],
    nutrition: { calories: 560, protein: "38g", carbs: "45g", fat: "22g" },
    tips: [
      "Marinate for at least 2 hours for the best taste.",
      "Thighs stay juicier than breasts.",
      "Toasting the wrap at the end makes it crispy."
    ]
  },
  {
    name: "Beef Tacos",
    description: "Crunchy tacos filled with seasoned beef and fresh toppings",
    image: "images (2).jpg",
    level: "Easy",
    cuisine: "Mexican",
    rating: 4.4,
    reviews: 276,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheese",
      "Sour cream and salsa"
    ],
    instructions: [
      "Cook the onion until soft, then add the beef and brown it.",
      "Add taco seasoning with a little water and simmer 5 minutes.",
      "Warm the taco shells in the oven for 3 minutes.",
      "Fill shells with beef, then top with lettuce, tomato and cheese.",
      "Add sour cream and salsa and serve immediately."
    ],
    nutrition: { calories: 520, protein: "30g", carbs: "35g", fat: "28g" },
    tips: [
      "Drain extra fat from the beef before adding seasoning.",
      "Squeeze fresh lime on top for extra freshness.",
      "Serve the toppings in bowls so everyone builds their own taco."
    ]
  }
];

let lastIndex = -1;

function getRandomIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * recipes.length);
  } while (index === lastIndex);
  lastIndex = index;
  return index;
}

function displayRecipe(recipe) {
  document.getElementById("recipeImg").src = recipe.image;
  document.getElementById("recipeImg").alt = recipe.name;
  document.getElementById("rating").textContent = recipe.rating;
  document.getElementById("reviews").textContent = `(${recipe.reviews} reviews)`;
  document.getElementById("prepTime").textContent = `${recipe.prepTime} min`;
  document.getElementById("cookTime").textContent = `${recipe.cookTime} min`;
  document.getElementById("servings").textContent = `${recipe.servings} people`;

  document.getElementById("recipeName").textContent = recipe.name;
  document.getElementById("recipeDesc").textContent = recipe.description;
  document.getElementById("level").textContent = recipe.level;
  document.getElementById("cuisine").textContent = recipe.cuisine;

  const totalTime = recipe.prepTime + recipe.cookTime;
  const alertBox = document.getElementById("prepAlert");
  if (totalTime > 45) {
    alertBox.classList.remove("d-none");
  } else {
    alertBox.classList.add("d-none");
  }

  let ingredientsHTML = "";
  recipe.ingredients.forEach(function (item, i) {
    ingredientsHTML += `<li><span class="num">${i + 1}</span>${item}</li>`;
  });
  document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

  let stepsHTML = "";
  recipe.instructions.forEach(function (step, i) {
    stepsHTML += `<li><span class="step-num">${i + 1}</span><span>${step}</span></li>`;
  });
  document.getElementById("instructionsList").innerHTML = stepsHTML;

  const n = recipe.nutrition;
  document.getElementById("nutritionList").innerHTML = `
    <div class="col-6 col-md-3"><div class="nutri-box"><h4>${n.calories}</h4><small>Calories</small></div></div>
    <div class="col-6 col-md-3"><div class="nutri-box"><h4>${n.protein}</h4><small>Protein</small></div></div>
    <div class="col-6 col-md-3"><div class="nutri-box"><h4>${n.carbs}</h4><small>Carbs</small></div></div>
    <div class="col-6 col-md-3"><div class="nutri-box"><h4>${n.fat}</h4><small>Fat</small></div></div>
  `;

  let tipsHTML = "";
  recipe.tips.forEach(function (tip) {
    tipsHTML += `<li><i class="fa-solid fa-lightbulb"></i>${tip}</li>`;
  });
  document.getElementById("tipsList").innerHTML = tipsHTML;

  const firstTab = document.querySelector('[data-bs-target="#ingredients"]');
  bootstrap.Tab.getOrCreateInstance(firstTab).show();
}

function showRandomRecipe() {
  const index = getRandomIndex();
  displayRecipe(recipes[index]);
}

document.getElementById("randomBtn").addEventListener("click", showRandomRecipe);

showRandomRecipe();