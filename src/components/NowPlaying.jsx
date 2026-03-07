import { fetchMedia } from "../api/api";
import DisplayBanner from "./DisplayBanner";
import { useEffect, useState } from "react";
import MoviesGrid from "./MoviesGrid";

const NowPlaying = ({ favoriteMovies, setFavoriteMovies }) => {
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const type = "now_playing";

  useEffect(() => {
    const getNowPlayingMovies = async () => {
      const data = await fetchMedia(type);
      setNowPlayingMovies(data);
    };

    return getNowPlayingMovies;
  }, []);

  return (
    <section>
      <div className="section-container">
        <h1 className="section-header">Now Playing Movies</h1>
        <MoviesGrid>
          {nowPlayingMovies.map((movie, index) => {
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

export default NowPlaying;
