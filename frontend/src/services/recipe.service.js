import api from "./api";

export const getRecipes = () => api.get("/recipes");

export const getRecipeById = (id) => api.get(`/recipes/${id}`);

export const createRecipe = (formData) =>
  api.post("/recipes", formData);

export const updateRecipe = (id, formData) =>
  api.put(`/recipes/${id}`, formData);

export const deleteRecipe = (id) =>
  api.delete(`/recipes/${id}`);