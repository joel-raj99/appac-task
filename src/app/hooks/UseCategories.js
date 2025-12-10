import { useState } from 'react';
import axios from 'axios';

export function useCategories() {
  const [categories, setCategories] = useState([]);

  const loadCategories = async () => {
    const res = await axios.get('/api/Categories');
    setCategories(res.data);
  };

  const saveCategory = async (data) => {
    if (data._id) await axios.put(`/api/Categories/${data._id}`, data);
    else await axios.post('/api/Categories', data);
    loadCategories();
  };

  const deleteCategory = async (id) => {
    await axios.delete(`/api/Categories/${id}`);
    loadCategories();
  };

  return {  categories: categories || [], loadCategories, saveCategory, deleteCategory };
}

