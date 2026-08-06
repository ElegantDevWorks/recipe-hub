import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import RecipeDetails from "../pages/RecipeDetails";
import RecipeForm from "../pages/RecipeForm";
import NotFound from "../pages/NotFound";

import MainLayout from "../components/layout/MainLayout";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/recipes/:id" element={<RecipeDetails />} />
        <Route path="/add-recipe" element={<RecipeForm />} />
        <Route path="/edit-recipe/:id" element={<RecipeForm />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
