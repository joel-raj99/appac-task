import { NextResponse } from 'next/server';
import { connectDB } from '@/app/lib/db';
import Categories from '@/app/Model/CategoriesModel';

// GET all categories
export async function GET() {
  try {
    await connectDB();
    const allCategories = await Categories.find().sort({ createdAt: -1 });
    return NextResponse.json(allCategories);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST create category
export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();

    if (!body.name || body.name.trim() === "") {
      return NextResponse.json(
        { error: "Category name is required" },
        { status: 400 }
      );
    }

    const newCategory = await Categories.create({
      name: body.name,
      description: body.description || "",
    });

    return NextResponse.json(newCategory, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
