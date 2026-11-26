# React Photo Gallery

A responsive photo gallery application built with React, Vite, and Tailwind CSS. It fetches photos from the Picsum Photos API and allows users to search photos by author and manage their favourite photos.

## Features

- Fetches 30 photos from the Picsum Photos API.
- Responsive photo grid for desktop, tablet, and mobile.
- Real-time search by author name.
- Add and remove photos from favourites.
- Favourite persistence using localStorage.
- Loading spinner while fetching photos.
- Error handling with a retry option.
- Custom `useFetchPhotos` hook for API management.
- `useReducer` for managing favourite state.
- `useCallback` and `useMemo` for performance optimization.

## Tech Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- Picsum Photos API
- React Hooks

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd YOUR_REPOSITORY_NAME
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
src/
├── components/
├── hooks/
│   └── useFetchPhotos.js
├── reducers/
│   └── favoritesReducer.js
├── App.jsx
└── main.jsx
```

## API

Photos are fetched from the [Picsum Photos API](https://picsum.photos/).

## Author

Dhanraj Verma