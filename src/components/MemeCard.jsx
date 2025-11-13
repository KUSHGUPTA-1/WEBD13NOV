export default function MemeCard({ meme }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 cursor-pointer border border-gray-200">
      <img
        src={meme.url}
        alt={meme.name}
        className="rounded-md w-full h-56 object-cover"
      />
      
      <p className="mt-3 text-gray-800 font-semibold text-lg">
        {meme.name}
      </p>
    </div>
  );
}
