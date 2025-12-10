
import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function CategoryList({ categories, selected, onSelect, onEdit, onDelete }) {
  return (
    <div className="space-y-2">
      {categories.map((cat) => (
        <div
          key={cat._id}
          className={`p-3 rounded flex justify-between items-center cursor-pointer border 
            ${selected?._id === cat._id ? "bg-primary text-white" : "bg-base-100"}`}
        >
          <div onClick={() => onSelect(cat)}>
            <div className="font-semibold">{cat.name}</div>
            <div className="text-xs opacity-70">{cat.description}</div>
          </div>

          <div className="flex gap-3">
            {/* Edit Icon */}
            <button
              className="p-1 rounded hover:bg-gray-200 text-primary hover:text-primary-focus"
              onClick={() => onEdit(cat)}
            >
              <FiEdit size={18} />
            </button>

            {/* Delete Icon */}
            <button
              className="p-1 rounded hover:bg-red-200 text-red-600 hover:text-red-800"
              onClick={() => onDelete(cat._id)}
            >
              <FiTrash2 size={18} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
