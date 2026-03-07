import "./home.css";
import MovieBanner from "../../components/MovieBanner";
import TrendingMovies from "../../components/TrendingMovies";

const Home = ({ setFavoriteMovies, favoriteMovies }) => {
  return (
    <div>
      <MovieBanner />
      <TrendingMovies
        setFavoriteMovies={setFavoriteMovies}
        favoriteMovies={favoriteMovies}
      />
    </div>
  );
};

export default Home;
