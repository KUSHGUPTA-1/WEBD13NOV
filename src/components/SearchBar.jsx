export default function SearchBar({ onSearch, searchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search memes..."
      className="w-full p-3 border border-gray-300 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-black focus:outline-none"
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
    />
  )
}
