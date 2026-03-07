import { fetchSeriesMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const TopRatedSeries = ({ favoriteMovies, setFavoriteMovies }) => {
  const [topRatedSeries, setTopRatedSeries] = useState([]);
  const type = "top_rated";

  useEffect(() => {
    const getTopRatedSeries = async () => {
      const data = await fetchSeriesMedia(type);
      setTopRatedSeries(data);
    };

    return getTopRatedSeries;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Top Rated TV Shows</h1>
        <MoviesGrid>
          {topRatedSeries.map((movie, index) => {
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

export default TopRatedSeries;
