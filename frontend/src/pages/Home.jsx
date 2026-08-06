import { useEffect, useState } from "react"; 
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import { getRecipes } from "../services/recipe.service";
import RecipeGrid from "../components/recipe/RecipeGrid";




const Home = () => {

  const [recipes, setRecipes] = useState([]);

  const fetchRecipes = async () => {
    try {
      const response = await getRecipes();

      setRecipes(response.data.data); 

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchRecipes();
  }, []);


  return (
    <section>
      {/* Header */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Explore Recipes
          </h1>

          <p className="mt-2 text-gray-500">
            Explore delicious recipes from around the world.
          </p>
        </div>

        <Link
          to="/add-recipe"
          className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2 text-white transition hover:bg-orange-700"
        >
          <Plus size={18} />
          Add Recipe
        </Link>
      </div>

      {/* Grid */}
      <RecipeGrid recipes={recipes} />
    </section>
  );
};

export default Home;
