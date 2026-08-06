import express from "express";
import upload from "../middlewares/upload.js";

import {
  createRecipe,
  updateRecipe, 
  getRecipes,
  getRecipeById,
  deleteRecipe,
  
} from "../controllers/recipe.controller.js";

const router = express.Router();


router.post("/", upload.single("image"), createRecipe);

router.put("/:id", upload.single("image"), updateRecipe);

router.get("/", getRecipes);

router.get("/:id", getRecipeById);

router.delete("/:id", deleteRecipe);


export default router;