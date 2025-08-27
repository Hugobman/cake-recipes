'use strict';
const prompt = require('prompt-sync')();
const cakeRecipes = require("./cake-recipes.json");

// Your functions here

// Display every author but only once if duplicate.

function getAllAuthors() {
  let allAuthors = [];

  cakeRecipes.forEach(element => {
    allAuthors.push(element.Author);
  });

  allAuthors.sort();
  function removeDuplicates(allAuthors) {
    return [...new Set(allAuthors)];
  };
  return removeDuplicates(allAuthors);
};

//console.log(getAllAuthors(cakeRecipes)); // Test the function.


// Log each recipe name.

function getRecipeNames(recipes) {
  let recipeArr = [];
  if (!recipes || recipes.length === 0) {
    console.log('No recipes found.');
    return;
  }

  recipes.forEach(({ Name }) => {
    recipeArr.push(Name.toLowerCase());
  });
  return recipeArr;
};

//console.log(getRecipeNames(cakeRecipes)); // Test the function.

// Log the recipe by author.

function getRecipeByAuthor(recipes, author) {
  const normalize = str =>
    str
      .normalize("NFKC")
      .trim()
      .toLowerCase();

  const filtered = recipes.filter(({ Author }) => normalize(Author) === normalize(author));

  if (filtered.length === 0) {
    console.log(`We did not found any recipe by ${author}.`)
  }
  filtered.forEach(({ Name }) => console.log(Name + '\n------------------'));
}

//console.log(getRecipeByAuthor(cakeRecipes, 'Good Food')) //Test this function.

// Log recipes by given ingredient.

function getRecipesByIngredient(recipes, ingredient) {
  const normalize = str =>
    str
      .normalize("NFKC")
      .trim()
      .toLowerCase();

  const filtered = recipes.filter(({ Ingredients }) =>
    Ingredients.some(item => normalize(item).includes(normalize(ingredient)))
  );

  if (filtered.length === 0) {
    console.log(`No recipes found with ingredient: ${ingredient}`)
  }

  filtered.forEach(({ Name }) => console.log(Name + '\n------------------'));
}

//console.log(getRecipesByIngredient(cakeRecipes, "140g caster sugar")); // Test the function getRecipesByIngredient.

// Find a recipe by name.

function getRecipeByName(recipes, recipeName) {
  const recipe = recipes.reduce((found, current) => {
    if (current.Name.toLowerCase() === recipeName.toLowerCase()) {
      return current;
    }
    return found;
  }, null);

  if (!recipe) {
    console.log(`No recipe found for: ${recipeName}`);
    return;
  }

  console.log("Name:", recipe.Name);
  console.log("Author:", recipe.Author);
  console.log("Description:", recipe.Description);
  console.log("Ingredients:", recipe.Ingredients.join(", "));
  console.log("Method:");
  recipe.Method.forEach((step, index) => {
    console.log(`${index + 1}. ${step}`);
  });
  return recipe;
}


//console.log(getRecipeByName(cakeRecipes, "Fig & honey Christmas cake")); //Test the function.

// Get ingredients by name of recipe.

function getIngredientsByRecipeName(recipes, recipeName) {
  return recipes.reduce((ingredients, { Name, Ingredients }) => {
    if (Name.toLowerCase() === recipeName.toLowerCase()) {
      return Ingredients;
    }
    return ingredients;
  }, []);
}

//console.log(getIngredientsByRecipeName(cakeRecipes, "Fig & honey Christmas cake"));

// Part 2

const displayMenu = () => {
  console.log("\nRecipe Management System Menu:");
  console.log("1. Show All Authors");
  console.log("2. Show Recipe names by Author");
  console.log("3. Show Recipe names by Ingredient");
  console.log("4. Get Recipe by Name");
  console.log("5. Get All Ingredients of Saved Recipes");
  console.log("0. Exit");
  const choice = prompt("Enter a number (1-5) or 0 to exit:");
  return parseInt(choice);
}


let choice;
let shoppingList = [];

do {
  choice = displayMenu();

  switch (choice) {
    case 1:
      // Show all authors.

      console.log('\nAll the authors for our recipes: \n');
      for (let i = 0; i < getAllAuthors(cakeRecipes).length; i++) {
        console.log(getAllAuthors(cakeRecipes)[i]);
        console.log('------------------');
      }
      break;

    case 2:
      // Show recipe names by author.

      let whatAuthor = prompt('From which author you would like the recipes? ');
      console.log(`\nAll the recipes by ${whatAuthor}: \n`);
      getRecipeByAuthor(cakeRecipes, whatAuthor);
      break;

    case 3:
      // Show recipe name by ingredient.

      let ingredientInput = prompt('What ingredient would you like to use? ');
      console.log(`All ingredients containing ${ingredientInput}: \n`);
      console.log(getRecipesByIngredient(cakeRecipes, ingredientInput));
      break;

    case 4:
      // Show recipe by name.

      let recipeName = prompt('Which recipe would you like? ');
      let recipe = (getRecipeByName(cakeRecipes, recipeName));

      if (recipe) {
        let addToShoppingList = prompt('Would you like to add these ingredients to your shopping list? (Y/N) ');


        if (addToShoppingList.toLowerCase() === 'y') {
          shoppingList.push({
            recipeName: recipe.Name,
            ingredients: recipe.Ingredients
          });
          console.log(`Ingredients from ${recipe.Name} added to the shopping list.`);
        } else {
          console.log('Ingredients not added to the shopping list.');
        }
      }

      break;

    case 5:
      console.log(shoppingList);
      break;
    case 0:
      console.log("Exiting...");
      break;
    default:
      console.log("Invalid input. Please enter a number between 0 and 5.");
  }
} while (choice !== 0);










