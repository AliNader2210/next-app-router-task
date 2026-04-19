"use client";
import ManageRecipeForm from "@/components/Managerecipeform";
import React from "react";

function NewRecipe() {
  return (
    <div>
      <ManageRecipeForm mode="add" />
    </div>
  );
}

export default NewRecipe;
