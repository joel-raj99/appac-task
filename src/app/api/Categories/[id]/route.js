"use server";

import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Category from "@/app/Model/CategoriesModel";
import Product from "@/app/Model/Productmodel";

// GET single category
export async function GET(request, { params }) {
  try {
    await connectDB();

    const { id } = await params; // IMPORTANT!

    const category = await Category.findById(id);

    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: category });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// UPDATE category
export async function PUT(request, { params }) {
  try {
    await connectDB();

    const { id } = await params; // unwrap promise
    const body = await request.json();

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      {
        name: body.name,
        description: body.description,
      },
      { new: true }
    );

    if (!updatedCategory) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updatedCategory });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE category + related products
export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params; // unwrap promise

    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    // Delete related products
    await Product.deleteMany({ categoryId: id });

    return NextResponse.json({
      success: true,
      message: "Category and related products deleted successfully",
    });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
