import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Plus, UploadCloud } from "lucide-react";

import {
  createRecipe,
  getRecipeById,
  updateRecipe,
} from "../services/recipe.service";

const RecipeForm = () => {

  const API_URL = import.meta.env.VITE_API_URL;
  
  const navigate = useNavigate();
  const { id } = useParams();

  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    cuisine: "",
    cookingTime: "",
    ingredients: [{
      name:"",
      quantity:""
    }],
    directions: [""],
    image: null,
  });

  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (isEdit) {
      fetchRecipe();
    }
  }, [id]);

  const fetchRecipe = async () => {
    try {
      const response = await getRecipeById(id);

      const recipe = response.data.data;

      setFormData({
        name: recipe.name,
        description: recipe.description,
        cuisine: recipe.cuisine,
        cookingTime: recipe.cookingTime,
        ingredients: recipe.ingredients,
        directions: recipe.directions,
        image: null,
      });

      setPreview(
        `${API_URL}/uploads/${recipe.image}`
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load recipe"
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setFormData((prev) => ({
      ...prev,
      image: file,
    }));

    setPreview(URL.createObjectURL(file));
  };


  // INGREDIENTS

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...formData.ingredients];

    updatedIngredients[index][field] = value;

    setFormData((prev) => ({
      ...prev,
      ingredients: updatedIngredients,
    }));
  };


  const addIngredient = () => {
    setFormData((prev) => ({
      ...prev,
      ingredients: [...prev.ingredients, {
        name:"",
        quantity:""
      }],
    }));
  };

  const removeIngredient = (index) => {
    if (formData.ingredients.length === 1) return;

    const updatedIngredients = formData.ingredients.filter(
      (_, i) => i !== index
    );

    setFormData((prev) => ({
      ...prev,
      ingredients: updatedIngredients,
    }));
  };



  // DIRECTIONS

  const handleDirectionChange = (index, value) => {
    const updatedDirections = [...formData.directions];

    updatedDirections[index] = value;

    setFormData((prev) => ({
      ...prev,
      directions: updatedDirections,
    }));
  };

  const addDirection = () => {
    setFormData((prev) => ({
      ...prev,
      directions: [...prev.directions, ""],
    }));
  };

  const removeDirection = (index) => {
    if (formData.directions.length === 1) return;

    const updatedDirections = formData.directions.filter(
      (_, i) => i !== index
    );

    setFormData((prev) => ({
      ...prev,
      directions: updatedDirections,
    }));
  };



  // SUBMIT

  const handleSubmit = async (e) => {
    e.preventDefault();


    // Required validations

    if (!formData.name.trim()) {
      return toast.error("Recipe name is required");
    }

    if (!formData.description.trim()) {
      return toast.error("Description is required");
    }

    if (!formData.cuisine.trim()) {
      return toast.error("Cuisine is required");
    }

    if (!formData.cookingTime) {
      return toast.error("Cooking time is required");
    }

    if (Number(formData.cookingTime) <= 0) {
      return toast.error("Cooking time must be greater than 0");
    }

    // if (formData.ingredients.some((item) => !item.trim())) {
    //   return toast.error("Please fill all ingredients");
    // }

    if (formData.directions.some((step) => !step.trim())) {
      return toast.error("Please fill all directions");
    }

    if (!isEdit && !formData.image) {
      return toast.error("Please upload a recipe image");
    }

    const data = new FormData();

    data.append("name", formData.name);
    data.append("description", formData.description);
    data.append("cuisine", formData.cuisine);
    data.append("cookingTime", formData.cookingTime);

    data.append(
      "ingredients",
      JSON.stringify(formData.ingredients)
    );

    data.append(
      "directions",
      JSON.stringify(formData.directions)
    );

    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      if (isEdit) {
        await updateRecipe(id, data);

        toast.success("Recipe updated successfully");
      } else {
        await createRecipe(data);

        toast.success("Recipe created successfully");
      }

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

    return (
    <div className="mx-auto max-w-5xl rounded-xl bg-white p-8 shadow-md">
      {/* Header */}

      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {isEdit ? "Edit Recipe" : "Add Recipe"}
        </h1>

        <p className="mt-2 text-gray-500">
          Share your favourite recipe with everyone.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Recipe Name */}

        <div>
          <label className="mb-2 block font-medium">
            Recipe Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter recipe name"
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Cuisine & Cooking Time */}

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <label className="mb-2 block font-medium">
              Cuisine
            </label>

            <input
              type="text"
              name="cuisine"
              value={formData.cuisine}
              onChange={handleChange}
              placeholder="Indian"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Cooking Time (mins)
            </label>

            <input
              type="number"
              name="cookingTime"
              min="1"
              value={formData.cookingTime}
              onChange={handleChange}
              placeholder="45"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

        </div>

        {/* Description */}

        <div>
          <label className="mb-2 block font-medium">
            Description
          </label>

          <textarea
            rows="4"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Write recipe description..."
            className="w-full rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Ingredients */}

        <div>

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Ingredients
            </h2>

            <button
              type="button"
              onClick={addIngredient}
              className="cursor-pointer flex items-center gap-1 font-medium text-orange-600 transition hover:text-orange-700"
            >
              + Add
            </button>

          </div>

          <div className="space-y-3">

            {formData.ingredients.map((ingredient, index) => (

              <div
                key={index}
                className="flex gap-3"
              >


                <input
                  type="text"
                  value={ingredient.name}
                  onChange={(e) =>
                    handleIngredientChange(index, "name", e.target.value)
                  }
                  placeholder={"Name"}
                  className="flex-1 rounded-lg border px-4 py-3"
                />
                <input
                  type="text"
                  value={ingredient.quantity}
                  onChange={(e) =>
                    handleIngredientChange(index, "quantity", e.target.value)
                  }
                  placeholder={"Quantity"}
                  className="flex-1 rounded-lg border px-4 py-3"
                />

                <button
                  type="button"
                  onClick={() => removeIngredient(index)}
                  className="cursor-pointer text-gray-500 transition hover:text-black"
                >
                  ✕
                </button>

              </div>

            ))}

          </div>

        </div>

        {/* Directions */}

        <div>

          <div className="mb-4 flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Directions
            </h2>

            <button
              type="button"
              onClick={addDirection}
              className="cursor-pointer flex items-center gap-1 font-medium text-orange-600 transition hover:text-orange-700"
            >
              <Plus size={14} />
              Add
            </button>

          </div>

          <div className="space-y-3">

            {formData.directions.map((step, index) => (

              <div
                key={index}
                className="flex gap-3"
              >

                <input
                  type="text"
                  value={step}
                  onChange={(e) =>
                    handleDirectionChange(index, e.target.value)
                  }
                  placeholder={`Step ${index + 1}`}
                  className="flex-1 rounded-lg border px-4 py-3"
                />

               <button
                type="button"
                onClick={() => removeDirection(index)}
                className="cursor-pointer text-gray-500 transition hover:text-black"
              >
                ✕
              </button>

              </div>

            ))}

          </div>

        </div>



        

        {/* Image */}

        <div>

          <label className="mb-2 block font-medium">
            Recipe Image
          </label>

          <input
            id="recipe-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />


          <label
            htmlFor="recipe-image"
            className="block cursor-pointer"
          >
            {preview ? (
              <div className="overflow-hidden rounded-xl border shadow-md">

                <img
                  src={preview}
                  alt="Preview"
                  className="h-80 w-full object-cover"
                />

                <div className="bg-gray-100 p-4 text-center">

                  <p className="font-medium">
                    {formData.image
                      ? formData.image.name
                      : "Current Recipe Image"}
                  </p>

                  {/* <p className="mt-1 text-sm text-orange-600">
                    Click image to change
                  </p> */}

                </div>

              </div>
            ) : (
              <div className="flex h-80 flex-col items-center justify-center rounded-xl border-2 border-dashed border-orange-300 bg-orange-50 transition hover:border-orange-500 hover:bg-orange-100">

                <UploadCloud
                  size={60}
                  className="mb-4 text-orange-600"
                />

                <h3 className="text-xl font-semibold">
                  Upload Recipe Image
                </h3>

                <p className="mt-2 text-gray-500">
                  Click to browse
                </p>

                <p className="text-sm text-gray-400">
                  JPG • PNG • WEBP
                </p>

              </div>
            )}
          </label>

        </div>


        {/* Buttons */}

        <div className="flex justify-end gap-4 border-t pt-8">

          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-lg bg-orange-600 px-5 py-2 text-white hover:bg-orange-700"
          >
            {isEdit ? "Update Recipe" : "Save Recipe"}
          </button>

        </div>

      </form>
    </div>
  );
};

export default RecipeForm;