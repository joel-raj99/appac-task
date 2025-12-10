import { useState } from 'react';

export default function ImageUploader({ onSelect }) {
  const [preview, setPreview] = useState(null);

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      onSelect(file);
    }
  };

  return (
    <div>
      <input type="file" className="file-input w-full" onChange={handleFile} />
      {preview && <img src={preview} className="h-32 object-cover mt-2 rounded" />}
    </div>
  );
}
