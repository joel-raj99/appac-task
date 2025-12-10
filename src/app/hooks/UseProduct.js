import { useState } from "react";
import axios from "axios";

export function useProducts() {
  const [products, setProducts] = useState([]);

const loadProducts = async (categoryId) => {
  if (!categoryId) {
    const res = await axios.get("/api/Product");
    setProducts(res.data);
    return;
  }

  const res = await axios.get(`/api/Product?categoryId=${categoryId}`);
  setProducts(res.data);
};



  // Create or update product
  const saveProduct = async (data) => {
    const formData = new FormData();

    Object.keys(data).forEach((key) => {
      if (key === "quantities") {
        formData.append("quantities", JSON.stringify(data.quantities));
      } else {
        formData.append(key, data[key]);
      }
    });

    if (data._id) {
      // Update existing product
      await axios.put(`/api/Product/${data._id}`, formData);
    } else {
      // Create product
      await axios.post(`/api/Product`, formData);
    }

    loadProducts(data.categoryId);
  };

  // Delete product
  const deleteProduct = async (id, categoryId) => {
    await axios.delete(`/api/Product/${id}`);
    loadProducts(categoryId);
  };

  return { products, loadProducts, saveProduct, deleteProduct };
}
