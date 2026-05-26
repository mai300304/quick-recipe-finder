// Sample recipe data
const recipes = [
  {
    title: "Tomato Egg Sandwich",
    ingredients: "Eggs, Tomato, Bread",
    steps: "1. Fry eggs. 2. Slice tomato. 3. Assemble sandwich."
  },
  {
    title: "Pasta with Garlic",
    ingredients: "Pasta, Garlic, Olive Oil",
    steps: "1. Boil pasta. 2. Fry garlic in oil. 3. Mix together."
  },
  {
    title: "Simple Salad",
    ingredients: "Lettuce, Tomato, Cucumber",
    steps: "1. Chop vegetables. 2. Toss together. 3. Serve fresh."
  }
];

// Show different pages
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.add('hidden');
  });
  document.getElementById(pageId).classList.remove('hidden');
}

// Find recipes based on input
function findRecipes() {
  const input = document.getElementById('ingredientsInput').value.toLowerCase();
  const recipeList = document.getElementById('recipeList');
  recipeList.innerHTML = "";

  const matches = recipes.filter(recipe =>
    recipe.ingredients.toLowerCase().includes(input)
  );

  if (matches.length === 0) {
    recipeList.innerHTML = "<li>No recipes found. Try different ingredients.</li>";
  } else {
    matches.forEach(recipe => {
      const li = document.createElement('li');
      li.textContent = recipe.title;
      li.onclick = () => showRecipeDetails(recipe);
      recipeList.appendChild(li);
    });
  }

  showPage('suggestions');
}

// Show recipe details
function showRecipeDetails(recipe) {
  document.getElementById('recipeTitle').textContent = recipe.title;
  document.getElementById('recipeIngredients').textContent = "Ingredients: " + recipe.ingredients;
  document.getElementById('recipeSteps').textContent = "Steps: " + recipe.steps;
  showPage('details');
}

// Add a new recipe to the array and refresh the list
function addRecipe() {
  const title = document.getElementById('newRecipeTitle').value;
  const ingredients = document.getElementById('newRecipeIngredients').value;
  const steps = document.getElementById('newRecipeSteps').value;

  if (title && ingredients && steps) {
    const newRecipe = {
      title: title,
      ingredients: ingredients,
      steps: steps
    };
    recipes.push(newRecipe);
    
    // Clear inputs
    document.getElementById('newRecipeTitle').value = '';
    document.getElementById('newRecipeIngredients').value = '';
    document.getElementById('newRecipeSteps').value = '';
    
    alert('Recipe added successfully!');
    
    // Refresh the list to show the new recipe
    // Since findRecipes() filters by input, we can call it with an empty input 
    // or create a separate function to display all recipes.
    // For now, let's just trigger a search with empty input to show all.
    document.getElementById('ingredientsInput').value = '';
    findRecipes();
  } else {
    alert('Please fill in all fields');
  }
}
