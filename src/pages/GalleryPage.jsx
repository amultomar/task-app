import { useContext } from "react";
import { GalleryContext } from "../context/GalleryContext";

export default function GalleryPage() {
  const { previews, addImages, removeImage, submitImages } = useContext(GalleryContext);

  const handleChange = (e) => {
    addImages(e.target.files);
  };

  const handleSubmit = () => {
    submitImages();
    alert("Images submitted (check console FormData)!");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Image Gallery Upload</h1>

      <input type="file" multiple onChange={handleChange} className="mb-4" />

      <div className="grid grid-cols-3 gap-4 mb-4">
        {previews.map((url, index) => (
          <div key={index} className="relative">
            <img src={url} alt={`preview-${index}`} className="w-full h-32 object-cover rounded" />
            <button
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 bg-red-500 text-white px-1 rounded"
            >
              X
            </button>
          </div>
        ))}
      </div>

      <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 rounded">
        Submit
      </button>
    </div>
  );
}
