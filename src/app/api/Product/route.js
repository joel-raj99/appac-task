import { NextResponse } from "next/server";
import { connectDB } from "@/app/lib/db";
import Product from "@/app/Model/Productmodel";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    await connectDB();

    const form = await req.formData();

    const name = form.get("name");
    const description = form.get("description") || "";
    const sku = form.get("sku") || "";
    const categoryId = form.get("categoryId");
    const quantities = JSON.parse(form.get("quantities") || "[]");

    const file = form.get("image");

    let imagePath = "";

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

    const newProduct = await Product.create({
      name,
      description,
      sku,
      categoryId,
      quantities,
      image: imagePath
    });

    return NextResponse.json({ success: true, data: newProduct });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const categoryId = searchParams.get("categoryId");

    const query = categoryId ? { categoryId } : {};
    const products = await Product.find(query).sort({ createdAt: -1 });

    return NextResponse.json(products);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
