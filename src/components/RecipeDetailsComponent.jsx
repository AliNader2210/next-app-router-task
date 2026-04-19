"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function RecipeDetailsComponent({ recipe }) {
  return (
    <div className="card w-full max-w-sm bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-white/5 overflow-hidden m-auto">
      <figure className="relative w-full aspect-square">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 384px"
        />
        <div className="absolute inset-0 bg-linear-to-t from-base-300/80 via-transparent to-transparent"></div>
      </figure>

      <div className="card-body p-6 z-10 -mt-8">
        <h2 className="card-title text-2xl font-bold tracking-tight text-base-content drop-shadow-md">
          {recipe.name}
        </h2>

        <div className="flex flex-wrap gap-2 mt-1 mb-4">
          <span className="badge badge-primary glass text-xs py-3 px-4">
            {recipe.cuisine}
          </span>
          <span className="badge badge-outline border-white/20 text-base-content/80 text-xs py-3 px-4">
            {recipe.difficulty}
          </span>
        </div>

        <div className="mt-2 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-base-content/60 uppercase tracking-widest font-semibold mb-1">
              Energy
            </span>
            <span className="text-xl font-medium text-base-content">
              {recipe.caloriesPerServing}{" "}
              <span className="text-sm font-normal text-base-content/60">
                kcal
              </span>
            </span>
          </div>

          <div className="card-actions">
            <Link
              href={`/recipes/${recipe._id}/edit`}
              className="btn btn-info btn-sm rounded-full px-6 transition-transform hover:scale-105"
            >
              Edit
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetailsComponent;
