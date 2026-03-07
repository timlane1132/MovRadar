import { fetchSeriesMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const PopularSeries = ({ favoriteMovies, setFavoriteMovies }) => {
  const [popularSeries, setPopularSeries] = useState([]);
  const type = "popular";

  useEffect(() => {
    const getPopularSeries = async () => {
      const data = await fetchSeriesMedia(type);
      setPopularSeries(data);
    };

    return getPopularSeries;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Popular TV Shows</h1>
        <MoviesGrid>
          {popularSeries.map((movie, index) => {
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

export default PopularSeries;
