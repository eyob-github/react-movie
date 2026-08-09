# 🎬 Movie App

A React-based movie application that allows users to browse movies, add movies to their favorites, and manage their favorite movie collection.

Favorites are stored in the browser's `localStorage`, so they remain available even after refreshing or reopening the application.

## ✨ Features

- 🎥 Browse movies
- ❤️ Add movies to favorites
- 💔 Remove movies from favorites
- 🚫 Prevent duplicate favorites
- 💾 Persist favorites using `localStorage`
- 🔍 Check whether a movie is already a favorite
- 📱 Responsive movie-card layout
- 🎨 Hover effects and favorite button styling
- 📭 Empty state when there are no favorite movies

## 🛠️ Technologies

- **React**
- **JavaScript**
- **CSS**
- **Vite**
- **React Context API**
- **localStorage**
- **TMDB API**

## 📁 Project Structure

```text
src/
├── components/
│   └── MovieCard.jsx
|   └── NavBar.jsx
│
├── contexts/
│   └── MovieContext.jsx
│
├── pages/
│   └── Home.jsx
|   └── Favorites.jsx
│
├── css/
│   ├── App.css
│   └── Favorites.css
│   ├── Home.css
│   └── index.css
│   ├── MovieCard.css
│   └── NavBar.css
│
├── App.jsx
└── main.jsx
```

## ❤️ Favorites

The application uses React Context to manage the user's favorite movies.

The `MovieContext` provides:

```js
favorites;
addToFavorites();
removeFromFavorites();
isFavorite();
```

### Add a Favorite

Movies are added to the favorites list using:

```js
addToFavorites(movie);
```

The application checks whether the movie already exists before adding it, preventing duplicates.

### Remove a Favorite

A movie can be removed using its TMDB movie ID:

```js
removeFromFavorites(movie.id);
```

### Check Favorite Status

The application can determine whether a movie is already favorited:

```js
isFavorite(movie.id);
```

## 💾 Local Storage

Favorites are saved to the browser's local storage:

```js
localStorage.setItem("favorites", JSON.stringify(favorites));
```

When the application starts, previously saved favorites are loaded:

```js
const storedFavs = localStorage.getItem("favorites");

if (storedFavs) {
  setFavorites(JSON.parse(storedFavs));
}
```

This allows favorites to persist between page refreshes.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create your environment file

Create a `.env` file in the root of the project:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Replace `your_tmdb_api_key` with your TMDB API key.

### 5. Start the development server

```bash
npm run dev
```

The application will be available at the local URL provided by Vite.

## 🔑 TMDB API

This project uses [The Movie Database (TMDB)](https://www.themoviedb.org/) to retrieve movie information and poster images.

Poster images are loaded using the TMDB image URL:

```text
https://image.tmdb.org/t/p/w500/
```

## 🧠 What I Learned

This project helped me practice several React concepts:

- React components
- Props
- `useState`
- `useEffect`
- React Context API
- Custom hooks
- Conditional rendering
- Array methods such as `map`, `filter`, and `some`
- Event handling
- Working with APIs
- Browser `localStorage`
- Managing shared application state
- Responsive CSS

## 🔮 Future Improvements

Some features I'd like to add in the future:

- 🔍 Search favorites
- 🔢 Display the total number of favorites
- ↕️ Sort favorites by title, release date, or rating
- 📄 Movie details page
- ⭐ Movie ratings
- 🎭 Filter movies by genre
- ⏳ Loading states
- ⚠️ Error handling
- 📱 Further mobile improvements
- 🌙 Dark/light theme support

## 📸 Screenshots

Add screenshots of your application here:

```md
![Home Page](screenshots/home.png)

![Favorites Page](screenshots/favorites.png)
```

## 📄 License

This project is for educational and portfolio purposes.

Movie data and images are provided by TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB.

```

```
