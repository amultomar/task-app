import { useContext } from "react";
import { ProfileContext } from "../context/ProfileContext";
import { Link } from "react-router-dom";

export default function ViewProfile() {
  const { profiles, deleteProfile } = useContext(ProfileContext);

  if (profiles.length === 0)
    return (
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">No profiles found.</h2>
        <Link
          to="/profile/edit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Profile
        </Link>
      </div>
    );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Profiles</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {profiles.map((profile) => (
          <div
            key={profile.id}
            className="border p-4 rounded shadow hover:shadow-lg transition"
          >
            {profile.image && (
              <img
                src={profile.image}
                alt={profile.name}
                className="w-24 h-24 object-cover rounded-full mx-auto mb-2"
              />
            )}
            <p>
              <span className="font-bold">Name:</span> {profile.name}
            </p>
            <p>
              <span className="font-bold">Email:</span> {profile.email}
            </p>
            <p>
              <span className="font-bold">Phone:</span> {profile.phone}
            </p>
            <p>
              <span className="font-bold">Address:</span> {profile.address}
            </p>
            <div className="flex gap-2 mt-2 justify-center">
              <Link
                to={`/profile/edit?id=${profile.id}`}
                className="bg-yellow-500 px-2 py-1 rounded text-white"
              >
                Edit
              </Link>
              <button
                onClick={() => deleteProfile(profile.id)}
                className="bg-red-500 px-2 py-1 rounded text-white"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      <Link
        to="/profile/edit"
        className="mt-4 inline-block bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add New Profile
      </Link>
    </div>
  );
}
