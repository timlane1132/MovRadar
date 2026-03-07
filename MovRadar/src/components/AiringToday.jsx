import { fetchSeriesMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const AiringToday = ({ favoriteMovies, setFavoriteMovies }) => {
  const [airingToday, setAiringToday] = useState([]);
  const type = "airing_today";

  useEffect(() => {
    const getAiringToday = async () => {
      const data = await fetchSeriesMedia(type);
      setAiringToday(data);
    };

    return getAiringToday;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Airing Today</h1>
        <MoviesGrid>
          {airingToday.map((movie, index) => {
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

export default AiringToday;
