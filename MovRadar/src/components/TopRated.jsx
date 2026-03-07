import { fetchMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const TopRated = ({ favoriteMovies, setFavoriteMovies }) => {
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const type = "top_rated";

  useEffect(() => {
    const getTopRatedMovies = async () => {
      const data = await fetchMedia(type);
      setTopRatedMovies(data);
    };

    return getTopRatedMovies;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Top Rated Movies</h1>
        <MoviesGrid>
          {topRatedMovies.map((movie, index) => {
            return (
              <DisplayBanner
                key={index}
                movie={movie}
                favoriteMovies={favoriteMovies}
                setFavoriteMovies={setFavoriteMovies}
              />
            );
          })}
        </MoviesGrid>
      </div>
    </section>
  );
};

export default TopRated;
