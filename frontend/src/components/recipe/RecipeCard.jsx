import { Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RecipeCard = ({ recipe }) => {

  const API_URL = import.meta.env.VITE_API_URL;
  
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/recipes/${recipe._id}`)}
      className="cursor-pointer overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={`${API_URL}/uploads/${recipe.image}`}
        alt={recipe.name}
        className="h-56 w-full object-cover"
      />

      <div className="space-y-3 p-5">
        <h2 className="text-xl font-semibold text-gray-800">
          {recipe.name}
        </h2>

        <p className="text-sm text-gray-500">
          {recipe.cuisine} Cuisine
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock3 size={18} />
          <span>{recipe.cookingTime} mins</span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;