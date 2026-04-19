import dbConnect from "@/lib/mongodb";
import Recipe from "@/models/recipe";
import { NextResponse } from "next/server";

export async function GET() {
  await dbConnect();
  try {
    const recipes = await Recipe.find({});
    return NextResponse.json(recipes);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  await dbConnect();
  try {
    const body = await request.json();
    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json(
        { error: "Recipe data is required" },
        { status: 400 },
      );
    }
    const addedRecipe = await Recipe.create(body);
    return NextResponse.json(addedRecipe, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
