import { createContext, useState } from "react";

export const GalleryContext = createContext();

export const GalleryProvider = ({ children }) => {
  const [images, setImages] = useState([]); // store file objects
  const [previews, setPreviews] = useState([]); // store preview URLs

  const addImages = (files) => {
    const fileArray = Array.from(files);
    setImages((prev) => [...prev, ...fileArray]);

    const previewUrls = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews((prev) => [...prev, ...previewUrls]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => {
      URL.revokeObjectURL(prev[index]);
      return prev.filter((_, i) => i !== index);
    });
  };

  const submitImages = () => {
    const formData = new FormData();
    images.forEach((img) => formData.append("images", img));
    console.log("FormData ready for API:", formData);
    return formData;
  };

  return (
    <GalleryContext.Provider value={{ images, previews, addImages, removeImage, submitImages }}>
      {children}
    </GalleryContext.Provider>
  );
};
