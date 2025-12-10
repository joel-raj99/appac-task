import { useState, useEffect } from "react";
import ImageUploader from "@/app/components/imageuploader";
import QuantityOptionsEditor from "@/app/components/QuantityOptionsEditor";

export default function ProductModal({ product, categoryId, onSave, onClose }) {
  const [form, setForm] = useState({
    name: "",
    sku: "",
    description: "",
    quantityOptions: [],
  });

  const [image, setImage] = useState(null);

  useEffect(() => {
    if (product) {
      setForm({
        name: product.name,
        sku: product.sku,
        description: product.description || "",
        quantityOptions: product.quantityOptions || [],
      });

      setImage(product.image || null);
    }
  }, [product]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    onSave({ ...form, categoryId, image });
  };

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <h3 className="font-bold text-lg mb-3">
          {product ? "Edit Product" : "Add Product"}
        </h3>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="input w-full mb-3"
          placeholder="Product Name"
        />

        <input
          name="sku"
          value={form.sku}
          onChange={handleChange}
          className="input w-full mb-3"
          placeholder="SKU"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="textarea w-full mb-3"
          placeholder="Description"
        ></textarea>

        <ImageUploader onSelect={setImage} initialImage={image} />

        <div className="mt-4">
          <h4 className="font-semibold mb-2">Quantity Options</h4>
          <QuantityOptionsEditor
            value={form.quantityOptions}
            onChange={(opts) => setForm({ ...form, quantityOptions: opts })}
          />
        </div>

        <div className="modal-action">
          <button className="btn" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
