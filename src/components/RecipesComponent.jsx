"use client";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

function RecipesComponent({ recipes }) {
  const router = useRouter();

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/api/recipes/${id}`);
    router.refresh();
  };

  return (
    <div className="relative pb-20">
      {" "}
      <table className="table table-zebra w-full">
        <thead>
          <tr className="text-base-content/70">
            <th>Id</th>
            <th>Name</th>
            <th>Image</th>
            <th>Details</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((recipe) => (
            <tr
              key={recipe._id}
              className="hover:bg-base-200/50 transition-colors"
            >
              <td className="font-mono text-xs opacity-60">{recipe.id}</td>
              <td className="font-medium">{recipe.name}</td>
              <td>
                <div className="avatar">
                  <div className="mask mask-squircle w-16 h-16">
                    <Image
                      src={recipe.image}
                      alt={recipe.name}
                      width={64}
                      height={64}
                      className="object-cover"
                    />
                  </div>
                </div>
              </td>
              <td>
                <Link
                  href={`/recipes/${recipe._id}`}
                  className="btn btn-sm border-none bg-amber-500 hover:bg-amber-600 text-white"
                >
                  Check Details
                </Link>
              </td>
              <td>
                <button
                  onClick={() => handleDelete(recipe._id)}
                  className="btn btn-sm border-none bg-red-500 hover:bg-red-600 text-white"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Link
        href="/recipes/new"
        className="fixed bottom-8 size-12 right-8 btn btn-circle bg-amber-500 hover:scale-110 transition-all"
      >
        <span className="text-white text-4xl font-light transition-transform -mt-2">
          +
        </span>
      </Link>
    </div>
  );
}

export default RecipesComponent;
