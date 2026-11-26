
import { useState, useEffect, useReducer, useCallback, useMemo } from "react"
import Navbar from "./components/Navbar"
import PhotoGallery from "./components/PhotoGallery"
import favoritesReducer from "./reducers/favoritesReducer"
import useFetchPhotos from './hooks/useFetchPhotos'


function App() {
  const { photos, loading, error } = useFetchPhotos()
  const [search, setSearch] = useState('')

  
  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])



  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()))
  }, [photos, search])


  const [favorites, dispatch] = useReducer(
    favoritesReducer,
    JSON.parse(localStorage.getItem('favorites')) || []
  )

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])


  return (
    <>
      <Navbar
        setSearch={handleSearch}
        search={search}
      />

      {loading ? (
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-pink-500 rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
          <div className="text-5xl mb-4">😕</div>

          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Oops! Something went wrong.
          </h2>

          <p className="text-gray-500 mb-5 max-w-md">
            We couldn't load the photos right now. Please check your internet connection and try again.
          </p>

          <button
            onClick={() => window.location.reload()}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            Try Again
          </button>
        </div>
      ) : filteredPhotos.length === 0 ? (
        <p>No photos found.</p>
      ) : (
        <PhotoGallery
          photos={filteredPhotos}
          favorites={favorites}
          dispatch={dispatch}
        />
      )}
    </>
  )
}

export default App
