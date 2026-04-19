"use client";
import ManageRecipeForm from "@/components/Managerecipeform";
import axios from "axios";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

function EditRecipe() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    const fetchRecipe = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:3000/api/recipes/${id}`,
        );
        setRecipe(data);
      } catch (err) {
        setError("Failed to load recipe. It may not exist.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500 text-sm">
        Loading recipe...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div>
      <ManageRecipeForm mode="edit" initialData={recipe} />
    </div>
  );
}

export default EditRecipe;
