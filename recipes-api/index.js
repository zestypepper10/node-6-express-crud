// ---------------------------------
// Boilerplate Code to Set Up Server
// ---------------------------------
// Import the Express framework.
// Express is used to create the web server and define API routes.
// import node modules
import express from "express";
import fs from "fs/promises";

// app instance of express
const app = express();

// port
const port = 3000;

// middleware for using JSON
app.use(express.json());

// start server!
app.listen(port, () => {
  console.log(`it's going on port: ${port}`);
});
// ---------------------------------
// Helper Functions
// ---------------------------------

// 1. getAllRecipes()
// Reads the recipes JSON file and returns every recipe
async function getAllRecipes() {
   // Reads the contents of recipes-data.json
  // "utf8" converts the file into a normal string instead of a Buffer
  const data = await fs.readFile("./recipes-data.json", "utf8");
  // Convert the JSON string into a JavaScript array of recipe objects
  const recipes = JSON.parse(data);
   // Return the entire recipes array
  return recipes;
}

// 2. getOneRecipe(index)
// Returns a single recipe using its array index.
async function getOneRecipe(index) {
  // Reads the JSON file.
  const data = await fs.readFile("./recipes-data.json", "utf8");
  // Converts JSON into a JS readable array
  const recipes = JSON.parse(data);
  // Returns the recipe located at the given index
  return recipes[index];
}

// 3. getAllRecipeNames()
async function getAllRecipeNames() {
  const recipes = await getAllRecipes();

  const recipeNames = recipes.map((recipe) => {
    return recipe.name;
  });

  return recipeNames;
}

// 4. getRecipesCount()

async function getRecipesCount() {
  const recipes = await getAllRecipes();

  return recipes.length;
}

// ---------------------------------
// API Endpoints
// ---------------------------------

// When someone visits: GET http://localhost:3000/get-all-recipes
// this route executes.
app.get("/get-all-recipes", async (req, res) => {

  // Load every recipe.
  const recipes = await getAllRecipes();

  // Then sends the recipes as JSON 
  // Express automatically converts the JavaScript array into JSON format.
  res.json(recipes);
});

// 2. GET /get-one-recipe/:index

// Here ":index" is a route parameter.
// Example:
// /get-one-recipe/0
// /get-one-recipe/3
// Whatever value appears after the slash becomes req.params.index.
app.get("/get-one-recipe/:index", async (req, res) => {
  // Extract the index from the URL.
  // Example: URL: /get-one-recipe/2
  //req.params.index = "2"
  const index = req.params.index;
  // Retrieve the recipe at that index.
  const recipe = await getOneRecipe(index);
  // Return the recipe as JSON.
  res.json(recipe);
});

// 3. GET /get-all-recipe-names
app.get("/get-all-recipe-names", async (req, res) => {
  const names = await getAllRecipeNames();

  res.json(names);
});
// 4. GET /get-recipes-count
app.get("/get-recipes-count", async (req, res) => {
  const count = await getRecipesCount();

  res.json(count);
});