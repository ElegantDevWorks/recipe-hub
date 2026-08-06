import mongoose from "mongoose";
import Recipe from "../models/recipe.model.js";


export const createRecipe = async (req, res) => {
  try {
    const {
      name,
      description,
      cuisine,
      cookingTime,
      ingredients,
      directions,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Recipe image is required",
      });
    }

    const recipe = await Recipe.create({
      name,
      description,
      cuisine,
      cookingTime,

      ingredients: JSON.parse(ingredients),

      directions: JSON.parse(directions),

      image: req.file.filename,
    });

    res.status(201).json({
      success: true,
      message: "Recipe added successfully",
      data: recipe,
    });
    
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};





export const updateRecipe = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid recipe ID",
      });
    }

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    const {
      name,
      description,
      cuisine,
      cookingTime,
      ingredients,
      directions,
    } = req.body;

    recipe.name = name;
    recipe.description = description;
    recipe.cuisine = cuisine;
    recipe.cookingTime = cookingTime;
    recipe.ingredients = JSON.parse(ingredients);
    recipe.directions = JSON.parse(directions);

    if (req.file) {
      recipe.image = req.file.filename;
    }

    await recipe.save();

    res.status(200).json({
      success: true,
      message: "Recipe updated successfully",
      data: recipe,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




export const getRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: recipes,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



export const getRecipeById = async (req, res) => {
  try {


    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid recipe ID",
      });
    }

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    res.status(200).json({
      success: true,
      data: recipe,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};






export const deleteRecipe = async (req, res) => {
  
  try {

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid recipe ID",
      });
    }

    const recipe = await Recipe.findById(req.params.id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: "Recipe not found",
      });
    }

    await recipe.deleteOne();

    res.status(200).json({
      success: true,
      message: "Recipe deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

