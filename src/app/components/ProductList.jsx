export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map((p) => (
        <div key={p._id} className="card bg-base-100 shadow">
          <figure>
            {p.image ? (
              <img src={p.image} className="h-32 w-full object-cover" />
            ) : (<div className="h-32 bg-gray-200 w-full"></div>)}
          </figure>
          <div className="card-body p-4">
            <h3 className="font-semibold text-lg">{p.name}</h3>
            <p className="text-sm opacity-75">SKU: {p.sku}</p>

            <div className="text-xs mt-2">
              {p.quantityOptions?.map((q, i) => (
                <div key={i}>• {q.label} – ₹{q.price}</div>
              ))}
            </div>

            <div className="flex justify-between mt-4">
              <button className="btn btn-xs" onClick={() => onEdit(p._id)}>Edit</button>
              <button className="btn btn-xs btn-error" onClick={() => onDelete(p._id)}>Delete</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
