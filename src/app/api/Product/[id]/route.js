import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Product from "@/app/Model/Productmodel";
import fs from "fs";
import path from "path";
export async function PUT(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    const form = await req.formData();

    const name = form.get("name");
    const description = form.get("description") || "";
    const sku = form.get("sku") || "";
    const categoryId = form.get("categoryId");
    const quantities = JSON.parse(form.get("quantities") || "[]");

    const file = form.get("image");

    let imagePath = null;

    if (file?.name) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const uploadDir = path.join(process.cwd(), "public/uploads/products");

      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filename = Date.now() + "-" + file.name.replace(/\s+/g, "_");
      imagePath = `/uploads/products/${filename}`;

      const filePath = path.join(uploadDir, filename);
      await fs.promises.writeFile(filePath, buffer);
    }

    const updated = await Product.findByIdAndUpdate(
      id,
      {
        name,
        description,
        sku,
        categoryId,
        quantities,
        ...(imagePath && { image: imagePath }),
      },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });

  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// =======================
// DELETE → DELETE PRODUCT
// =======================
export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;

    const product = await Product.findById(id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Remove image from filesystem
    if (product.image) {
      const filePath = path.join(process.cwd(), "public", product.image);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Product.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}