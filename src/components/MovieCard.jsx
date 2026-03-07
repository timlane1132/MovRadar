import "./movieCard.css";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";

const MovieCard = ({ movie, setFavoriteMovies, favoriteMovies }) => {
  const { poster_path, vote_average } = movie;

  const isFavorite = favoriteMovies.some((item) => item.id === movie.id);

  const toggleFavorite = () => {
    if (isFavorite) {
      setFavoriteMovies((prev) => prev.filter((item) => item.id !== movie.id));
    }
    if (!isFavorite) {
      setFavoriteMovies((prev) => [...prev, movie]);
    }
  };

  return (
    <div className="card">
      <img
        src={`https://image.tmdb.org/t/p/w185${poster_path}`}
        alt="Card image"
      />
      <div
        className={`fav-icon ${isFavorite ? "fav" : null}`}
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
      </div>
      <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
    </div>
  );
};

export default MovieCard;
