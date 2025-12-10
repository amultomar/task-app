import { createContext, useState } from "react";

export const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profiles, setProfiles] = useState([]);

  // Add new profile
  const addProfile = (profile, imageFile) => {
    const id = Date.now();
    const newProfile = { id, ...profile, image: imageFile ? URL.createObjectURL(imageFile) : null };
    setProfiles([...profiles, newProfile]);
  };

  // Update existing profile
  const updateProfile = (id, updatedProfile, imageFile) => {
    setProfiles(
      profiles.map((p) =>
        p.id === id
          ? {
              ...p,
              ...updatedProfile,
              image: imageFile ? URL.createObjectURL(imageFile) : p.image,
            }
          : p
      )
    );
  };


  const deleteProfile = (id) => {
    setProfiles(profiles.filter((p) => p.id !== id));
  };

  return (
    <ProfileContext.Provider
      value={{ profiles, addProfile, updateProfile, deleteProfile }}
    >
      {children}
    </ProfileContext.Provider>
  );
};
