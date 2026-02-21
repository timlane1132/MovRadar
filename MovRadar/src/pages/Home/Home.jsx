import "./home.css";
import fetchTrendingMovies from "../../api/api";
import { useEffect, useState } from "react";
import MovieBanner from "../../components/MovieBanner";

const Home = () => {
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

  const { title, overview, backdrop_path } = movie;

  return (
    <div>
      <MovieBanner
        title={title}
        currentBanner={currentBanner}
        setCurrentBanner={setCurrentBanner}
        image={`https://image.tmdb.org/t/p/original${backdrop_path}`}
      />
    </div>
  );
};

export default Home;
