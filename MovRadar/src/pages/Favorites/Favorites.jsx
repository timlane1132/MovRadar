import "./favorites.css";
import MovieCard from "../../components/MovieCard";

const Favorite = ({ favoriteMovies, setFavoriteMovies }) => {
  return (
    <div className="container favorites-container">
      <h2 className="header">Favorites</h2>
      {favoriteMovies.length > 0 ? (
        <div className="favorite-movies">
          {favoriteMovies.map((movie, index) => (
            <MovieCard
              key={index}
              movie={movie}
              favoriteMovies={favoriteMovies}
              setFavoriteMovies={setFavoriteMovies}
            />
          ))}
        </div>
      ) : (
        <p className="pre-text">Add favorite movies</p>
      )}
    </div>
  );
};

export default Favorite;
