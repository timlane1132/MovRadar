import "./series.css";
import PopularSeries from "../../components/PopularSeries";
import TopRatedSeries from "../../components/TopRatedSeries";
import NowPlayingSeries from "../../components/NowPlayingSeries";
import AiringToday from "../../components/AiringToday";

const Series = ({ favoriteMovies, setFavoriteMovies }) => {
  return (
    <div className="container">
      <h1 className="header">Series</h1>
      <div className="sections">
        <NowPlayingSeries
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <AiringToday
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <PopularSeries
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
        <TopRatedSeries
          favoriteMovies={favoriteMovies}
          setFavoriteMovies={setFavoriteMovies}
        />
      </div>
    </div>
  );
};

export default Series;
