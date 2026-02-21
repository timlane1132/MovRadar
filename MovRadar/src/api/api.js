const API_KEY = "3019f1256aaf241eb7b877082beddb51";
const BASE_URL = "https://api.themoviedb.org/3";

const fetchTrendingMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`,
  );

  const data = await response.json();
  return data.results;
};

export default fetchTrendingMovies;
