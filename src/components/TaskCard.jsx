export default function TaskCard({ title, description, link, color }) {
  return (
    <a
      href={link}
      className={`flex flex-col justify-between p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform ${color} text-white`}
    >
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-sm">{description}</p>
      <button className="mt-4 bg-white text-black px-4 py-2 rounded hover:bg-gray-200 w-max">
        Open
      </button>
    </a>
  );
}
