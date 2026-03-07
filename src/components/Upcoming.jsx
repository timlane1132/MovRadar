import { fetchMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const Upcoming = ({ favoriteMovies, setFavoriteMovies }) => {
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const type = "upcoming";

  useEffect(() => {
    const getUpcomingMovies = async () => {
      const data = await fetchMedia(type);
      setUpcomingMovies(data);
    };

    return getUpcomingMovies;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Upcoming Movies</h1>
        <MoviesGrid>
          {upcomingMovies.map((movie, index) => {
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

export default Upcoming;
