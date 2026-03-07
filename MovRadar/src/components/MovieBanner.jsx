import "./movieBanner.css";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";
import { fetchTrendingMovies } from "../api/api";
import { useState, useEffect } from "react";

const MovieBanner = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    const getMovies = async () => {
      try {
        const data = await fetchTrendingMovies();
        setMovies(data);
      } catch (err) {
        console.log("Unable to fetch movies. Please try again later.", err);
      }
    };

    getMovies();
  }, []);

  // const { title, backdrop_path } = movies[currentBanner];
  const movie = movies[currentBanner];

  if (!movie) return null; // or return a loading spinner

  const { title, name, backdrop_path } = movie;

  const handleClickNext = () => {
    setCurrentBanner((prev) => (prev < 4 ? prev + 1 : 0));
  };
  const handleClickPrev = () => {
    setCurrentBanner((prev) => (prev === 0 ? 4 : prev - 1));
  };
  return (
    <header className="container banner-container">
      <div className="banner">
        <img
          src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
          alt="movie banner"
          className="banner-image"
        />
        <h1>{title || name}</h1>
        <button onClick={() => handleClickPrev()} className="btn-prev">
          <MdNavigateBefore className="button-icon" />
        </button>
        <button onClick={() => handleClickNext()} className="btn-next">
          <MdNavigateNext className="button-icon" />
        </button>
      </div>
    </header>
  );
};

export default MovieBanner;
