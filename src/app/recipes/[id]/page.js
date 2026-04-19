import RecipeDetailsComponent from "@/components/RecipeDetailsComponent";
import axios from "axios";
import React from "react";

async function RecipeDetails({ params }) {
  const { id } = await params;

  const res = await axios.get(`http://localhost:3000/api/recipes/${id}`);
  const recipe = res.data;

  return (
    <div>
      <RecipeDetailsComponent recipe={recipe} />
    </div>
  );
}

export default RecipeDetails;
