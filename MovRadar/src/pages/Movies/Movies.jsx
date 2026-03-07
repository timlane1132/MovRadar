import "./movies.css";

import Popular from "../../components/Popular";
import TopRated from "../../components/TopRated";
import NowPlaying from "../../components/NowPlaying";
import Upcoming from "../../components/Upcoming";

const Movies = ({ favoriteMovies, setFavoriteMovies }) => {
  return (
    <div className="container">
      <h1 className="header">Movies</h1>
      <div className="sections">
        <NowPlaying
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <TopRated
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <Popular
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <Upcoming
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
      </div>
    </div>
  );
};

export default Movies;
