import React from 'react'
import PhotoCard from './PhotoCard.jsx'

const PhotoGallery = ({photos, dispatch, favorites}) => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6'>
        {photos.map((photo)=>(
      <PhotoCard 
      key={photo.id}
      photo={photo}
      dispatch={dispatch}
      isFavorite={favorites.includes(photo.id)}
      />
))}
    </div>
  )
}

export default PhotoGallery
