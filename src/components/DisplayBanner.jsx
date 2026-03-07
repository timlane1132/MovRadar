import "./displayBanner.css";
import { MdFavoriteBorder, MdFavorite } from "react-icons/md";

const DisplayBanner = ({ movie, favoriteMovies, setFavoriteMovies }) => {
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
    <div className="ban">
      <img
        src={`https://image.tmdb.org/t/p/original${poster_path}`}
        alt="movie backdrop"
        className="display-img"
      />
      <div
        className={`fav-icon ${isFavorite ? "fav" : null}`}
        onClick={() => toggleFavorite(movie)}
      >
        {isFavorite ? <MdFavorite /> : <MdFavoriteBorder />}
      </div>
      <p>{vote_average.toFixed(1)}</p>
    </div>
  );
};

export default DisplayBanner;
