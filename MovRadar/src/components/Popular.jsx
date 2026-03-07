import { fetchMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const Popular = ({ favoriteMovies, setFavoriteMovies }) => {
  const [popularMovies, setPopularMovies] = useState([]);
  const type = "popular";

  useEffect(() => {
    const getPopularMovies = async () => {
      const data = await fetchMedia(type);
      setPopularMovies(data);
    };

    return getPopularMovies;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Popular Movies</h1>
        <MoviesGrid>
          {popularMovies.map((movie, index) => {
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

export default Popular;
