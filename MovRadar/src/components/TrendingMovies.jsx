import { fetchTrendingMovies } from "../api/api";
import { useState, useEffect, use } from "react";
import MovieCard from "./MovieCard";
import "./trendingMovies.css";

const TrendingMovies = ({ setFavoriteMovies, favoriteMovies }) => {
  const [trendingMovies, setTrendingMovies] = useState([]);

  useEffect(() => {
    const getTrendingMovies = async () => {
      try {
        const data = await fetchTrendingMovies();
        setTrendingMovies(data);
      } catch (err) {
        console.log("Unable to load trending movies", err);
      }
    };

    getTrendingMovies();
  }, []);

  return (
    <section className="container trending-container">
      <h1 className="header">Trending</h1>
      <div className="trending-movies">
        {trendingMovies.map((movie) => {
          return (
            <div key={movie.id}>
              <MovieCard
                movie={movie}
                setFavoriteMovies={setFavoriteMovies}
                favoriteMovies={favoriteMovies}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TrendingMovies;
