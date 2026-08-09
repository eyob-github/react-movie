import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favorites() {
  const { favorites } = useMovieContext();

  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorites-empty">
        <h2>No Favorite Movies Yet</h2>
        <p>Start adding movies to your favorites and they will appear here!</p>
      </div>
    );
  }

  // Remove duplicate movies based on movie.id
  const uniqueFavorites = favorites.filter(
    (movie, index, self) => index === self.findIndex((m) => m.id === movie.id),
  );

  return (
    <div className="favorites">
      <h2>Your Favorites</h2>

      <div className="movies-grid">
        {uniqueFavorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
