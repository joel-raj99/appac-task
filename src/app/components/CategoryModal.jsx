import { useState } from 'react';

export default function CategoryModal({ category, onSave, onClose }) {
  const [form, setForm] = useState(category || { name: '', description: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="modal modal-open">
      <div className="modal-box">
        <h3 className="font-bold text-lg mb-3">{category ? 'Edit Category' : 'Add Category'}</h3>

        <input name="name" value={form.name} onChange={handleChange} className="input w-full mb-3" placeholder="Category Name" />
        <textarea name="description" value={form.description} onChange={handleChange} className="textarea w-full" placeholder="Description"></textarea>

        <div className="modal-action">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => onSave(form)}>Save</button>
        </div>
      </div>
    </div>
  );
}
