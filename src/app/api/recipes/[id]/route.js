import dbConnect from "@/lib/mongodb";
import Recipe from "@/models/recipe";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  await dbConnect();
  const { id } = await params;

  try {
    const recipe = await Recipe.findById(id);
    if (!recipe)
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
    return NextResponse.json(recipe);
  } catch (error) {
    if (error.name === "CastError")
      return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  await dbConnect();
  const { id } = await params;

  try {
    const body = await request.json();
    const updatedRecipe = await Recipe.findByIdAndUpdate(id, body, {
      new: true,
    });
    if (!updatedRecipe)
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
    return NextResponse.json(updatedRecipe);
  } catch (error) {
    if (error.name === "CastError")
      return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  await dbConnect();
  const { id } = await params;

  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(id);
    if (!deletedRecipe)
      return NextResponse.json({ error: "Recipe not found" }, { status: 404 });
    return NextResponse.json({ message: "Recipe deleted successfully" });
  } catch (error) {
    if (error.name === "CastError")
      return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
