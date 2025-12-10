export default function QuantityOptionsEditor({ value, onChange }) {
  const addOption = () => onChange([...value, { label: '', unit: '', price: '', mrp: '' }]);
  const update = (i, field, val) => {
    const arr = [...value];
    arr[i][field] = val;
    onChange(arr);
  };
  const remove = (i) => onChange(value.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-3">
      {value.map((q, i) => (
        <div key={i} className="grid grid-cols-5 gap-2 items-center">
          <input className="input input-sm" placeholder="Label" value={q.label} onChange={(e) => update(i, 'label', e.target.value)} />
          <input className="input input-sm" placeholder="Unit" value={q.unit} onChange={(e) => update(i, 'unit', e.target.value)} />
          <input className="input input-sm" placeholder="Price" value={q.price} onChange={(e) => update(i, 'price', e.target.value)} />
          <input className="input input-sm" placeholder="MRP" value={q.mrp} onChange={(e) => update(i, 'mrp', e.target.value)} />
          <button className="btn btn-xs btn-error" onClick={() => remove(i)}>X</button>
        </div>
      ))}

      <button className="btn btn-sm" onClick={addOption}>+ Add Option</button>
    </div>
  );
}
