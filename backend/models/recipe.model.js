import mongoose from "mongoose";

const recipeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    ingredients: [
      {
        name: {
          type:String,
          required: true,
          trim:true
        },
        quantity: {
          type:String,
          required: true,
          trim:true
        },
      }
    ],

    directions: {
      type: [String],
      required: true,
    },

    cuisine: {
      type: String,
      trim: true,
    },

    cookingTime: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Recipe = mongoose.model("Recipe", recipeSchema);

export default Recipe;