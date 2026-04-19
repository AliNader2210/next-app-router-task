import RecipesComponent from "@/components/RecipesComponent";
import axios from "axios";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import React from "react";

async function Recipes() {
  const session = await getServerSession();

  if (!session || !session.user) {
    redirect("/api/auth/signin");
  }

  const res = await axios.get("http://localhost:3000/api/recipes");
  const recipes = res.data;

  return (
    <div>
      <RecipesComponent recipes={recipes} />
    </div>
  );
}

export default Recipes;
