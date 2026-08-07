import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock3, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";


import { getRecipeById, deleteRecipe } from "../services/recipe.service";
import DeleteConfirmation from "../components/common/DeleteConfirmation";


const RecipeDetails = () => {

  const API_URL = import.meta.env.VITE_API_URL;

  const navigate = useNavigate();

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  const [openDelete, setOpenDelete] = useState(false);

  // console.log(id);

  const fetchRecipe = async () => {
    try {
      const response = await getRecipeById(id);

      setRecipe(response.data.data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipe();
  }, [id]);



  const handleDelete = async () => {
    try {
      await deleteRecipe(id);

      toast.success("Recipe deleted successfully");

      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };


  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!recipe) {
    return <h2>Recipe not found.</h2>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      {/* Back */}

      <Link
        to="/"
        className="inline-flex items-center gap-2 text-orange-600 hover:underline"
      >
        <ArrowLeft size={18} />
        Back to Recipes
      </Link>

      {/* Image */}

      <img
        src={`${API_URL}/uploads/${recipe.image}`}
        alt={recipe.name}
        className="h-[420px] w-full rounded-xl object-cover shadow-md"
      />

      {/* Heading */}

      <div className="space-y-3">
        <h1 className="text-4xl font-bold">{recipe.name}</h1>

        <div className="flex items-center gap-6 text-gray-600">
          <span>{recipe.cuisine} Cuisine</span>

          <div className="flex items-center gap-2">
            <Clock3 size={18} />
            {recipe.cookingTime}
          </div>
        </div>

        <p className="leading-7 text-gray-700">{recipe.description}</p>
      </div>

      {/* Ingredients */}

      <section>
        <h2 className="mb-4 text-2xl font-semibold border-t border-gray-500/50 pt-8">
          Ingredients
        </h2>

        <div className="space-y-3">
          {recipe.ingredients.map((ingredient, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <CheckCircle2
                size={18}
                className="text-green-600"
              />
             <li className="flex items-center gap-2">
              <span className="font-medium text-gray-900">
                {ingredient.quantity}
              </span>
                -
              <span className="text-gray-600">
                {ingredient.name}
              </span>
            </li>
            </div>
          ))}
        </div>
      </section>

      {/* Directions */}

      <section>
        <h2 className="mb-4 text-2xl font-semibold border-t border-gray-500/50 pt-8">
          Directions
        </h2>

        <div className="space-y-5">
          {recipe.directions.map((step, index) => (
            <div
              key={index}
              className="flex gap-4"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-sm font-semibold text-white">
                {index + 1}
              </div>

              <p className="leading-7 text-gray-700">{step}</p>
            </div>
          ))} 
        </div>
      </section>

      {/* Buttons */}

      <div className="flex gap-4 border-t border-gray-500/50 pt-8">
        <button
          onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
          className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2 text-white hover:bg-blue-700"
        >
          <Pencil size={18} />
          Edit Recipe
        </button>

        <button
           onClick={() => setOpenDelete(true)}
          className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2 text-white hover:bg-red-700"
        >
          <Trash2 size={18} />
          Delete Recipe
        </button>

        <DeleteConfirmation
          open={openDelete}
          setOpen={setOpenDelete}
          onDelete={handleDelete}
        />
        
      </div>
    </div>
  );
};

export default RecipeDetails;