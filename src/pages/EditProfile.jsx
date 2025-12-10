import { useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ProfileContext } from "../context/ProfileContext";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function EditProfile() {
  const { profiles, addProfile, updateProfile } = useContext(ProfileContext);
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const profileId = query.get("id");

  const [initialValues, setInitialValues] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (profileId) {
      const profile = profiles.find((p) => p.id === Number(profileId));
      if (profile) {
        setInitialValues(profile);
        setPreviewUrl(profile.image || null);
      }
    }
  }, [profileId, profiles]);

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    email: Yup.string().email("Invalid email").required("Required"),
    phone: Yup.string().required("Required"),
    address: Yup.string().required("Required"),
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        {profileId ? "Edit Profile" : "Add Profile"}
      </h2>

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={(values) => {
          if (profileId)
            updateProfile(Number(profileId), values, imageFile);
          else addProfile(values, imageFile);
          navigate("/profile");
        }}
      >
        <Form className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-semibold">Name</label>
            <Field
              type="text"
              name="name"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Email</label>
            <Field
              type="email"
              name="email"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Phone</label>
            <Field
              type="text"
              name="phone"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="phone"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Address</label>
            <Field
              type="text"
              name="address"
              className="border p-2 w-full rounded"
            />
            <ErrorMessage
              name="address"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold">Profile Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded-full"
              />
            )}
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
            {profileId ? "Update Profile" : "Add Profile"}
          </button>
        </Form>
      </Formik>
    </div>
  );
}
