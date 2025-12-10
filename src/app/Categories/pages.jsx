"use client";

import CategoryList from "@/app/components/CategoryList";
import CategoryModal from "@/app/components/CategoryModal";
import ProductList from "@/app/components/ProductList";
import ProductModal from "@/app/components/productModal";

import { useCategories } from "@/app/hooks/UseCategories";
import { useProducts } from "@/app/hooks/UseProduct";

import { useState, useEffect } from "react";

export default function CatalogPage() {
  const { categories, loadCategories, saveCategory, deleteCategory } = useCategories();
  const { products, loadProducts, saveProduct, deleteProduct } = useProducts();

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editCategory, setEditCategory] = useState(null);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory?._id) loadProducts(selectedCategory._id);
  }, [selectedCategory]);

  return (
    <div className="p-6 grid grid-cols-12 gap-6">

      {/* CATEGORY PANEL */}
      <div className="col-span-3 bg-base-200 p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold">Categories</h2>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => {
              setEditCategory(null);
              setCategoryModalOpen(true);
            }}
          >
            Add
          </button>
        </div>

        <CategoryList
          categories={categories || []}
          selected={selectedCategory}
          onSelect={(cat) => setSelectedCategory(cat)}
          onEdit={(cat) => {
            setEditCategory(cat);
            setCategoryModalOpen(true);
          }}
          onDelete={(id) => deleteCategory(id)}
        />
      </div>

      {/* PRODUCT PANEL */}
      <div className="col-span-9 bg-base-200 p-4 rounded-lg shadow">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-bold">Products</h2>

          {selectedCategory && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setEditProduct(null);
                setProductModalOpen(true);
              }}
            >
              Add Product
            </button>
          )}
        </div>

        {!selectedCategory ? (
          <div className="text-gray-500">Select a category to view products</div>
        ) : (
          <ProductList
            products={products || []}
            onEdit={(p) => {
              setEditProduct(p);
              setProductModalOpen(true);
            }}
            onDelete={(id) => deleteProduct(id, selectedCategory._id)}
          />
        )}
      </div>

      {/* CATEGORY MODAL */}
      {categoryModalOpen && (
        <CategoryModal
          category={editCategory}
          onClose={() => setCategoryModalOpen(false)}
          onSave={(form) => {
            saveCategory(form);
            setCategoryModalOpen(false);
          }}
        />
      )}

      {/* PRODUCT MODAL */}
      {productModalOpen && (
        <ProductModal
          product={editProduct}
          categoryId={selectedCategory?._id}
          onClose={() => setProductModalOpen(false)}
          onSave={(form) => {
            saveProduct(form);
            setProductModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
