import { useState, useEffect } from 'react'
import MemeCard from './components/MemeCard'
import SearchBar from './components/SearchBar'
import './App.css'

function App() {
  const [memes, setMemes] = useState([])
  const [filteredMemes, setFilteredMemes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchMemes()
  }, [])

  const fetchMemes = async () => {
    try {
      setLoading(true)
      const response = await fetch("https://api.imgflip.com/get_memes")
      const data = await response.json()

      if (data.success) {
        setMemes(data.data.memes)
        setFilteredMemes(data.data.memes)
        setError(null)
      } else {
        setError("Failed to load memes")
      }
    } catch (err) {
      setError("Error fetching memes: " + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (term) => {
    setSearchTerm(term)
    if (term.trim() === "") setFilteredMemes(memes)
    else {
      const filtered = memes.filter((m) =>
        m.name.toLowerCase().includes(term.toLowerCase())
      )
      setFilteredMemes(filtered)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 w-full">

      {/* Header Title */}
      <div className="w-full text-center py-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Meme Template Viewer
        </h1>
      </div>

      {/* Search Bar → FULL WIDTH */}
      <div className="w-full px-4 mb-10">
        <SearchBar onSearch={handleSearch} searchTerm={searchTerm} />
      </div>

      {/* Main Container → FULL WIDTH */}
      <div className="w-full px-4">

        {/* Loading */}
        {loading && (
          <div className="text-center py-20 text-gray-700 text-xl">
            Loading memes...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center text-red-500 py-4">{error}</div>
        )}

        {/* No Results */}
        {!loading && !error && filteredMemes.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No memes found for "{searchTerm}"
          </p>
        )}

        {/* Meme Grid → FULL WIDTH, NO RIGHT EMPTY SPACE */}
        {!loading && !error && filteredMemes.length > 0 && (
          <div
            className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            md:grid-cols-3 
            lg:grid-cols-4 
            xl:grid-cols-5
            gap-8 
            w-full
            "
          >
            {filteredMemes.map((meme) => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
