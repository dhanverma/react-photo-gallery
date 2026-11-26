import React from 'react'

const PhotoCard = ({ photo, isFavorite, dispatch }) => {
  return (
    <div className='rounded-xl overflow-hidden bg-white shadow-sm'>
      <img className='w-full h-56 object-cover' src={photo.download_url} alt={photo.author} />
      <div className='p-4'>

        <div className='font-medium text-gray-800'>
          {photo.author}
        </div>
        <button
          onClick={() => dispatch({
            type: 'TOGGLE_FAVORITE',
            payload: photo.id
          })}
          >

          <span className={`material-symbols-outlined rounded-full ${isFavorite
            ? ' text-red-700' : 'text-gray-800/30'}`}> 
            favorite
          </span>
        </button>
      </div>
    </div>
  )
}

export default PhotoCard
