import { fetchSeriesMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const NowPlayingSeries = ({ favoriteMovies, setFavoriteMovies }) => {
  const [nowPlayingSeries, setNowPlayingSeries] = useState([]);
  const type = "on_the_air";

  useEffect(() => {
    const getNowPlayingSeries = async () => {
      const data = await fetchSeriesMedia(type);
      setNowPlayingSeries(data);
    };

    return getNowPlayingSeries;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">On The Air</h1>
        <MoviesGrid>
          {nowPlayingSeries.map((movie, index) => {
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

export default NowPlayingSeries;
