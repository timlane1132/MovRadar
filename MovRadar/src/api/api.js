const API_KEY = "3019f1256aaf241eb7b877082beddb51";
const BASE_URL = "https://api.themoviedb.org/3";

export const fetchTrendingMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/trending/all/day?api_key=${API_KEY}`,
  );

  const data = await response.json();
  return data.results;
};

export const fetchMedia = async (type) => {
  const response = await fetch(`${BASE_URL}/movie/${type}?api_key=${API_KEY}`);

  const data = await response.json();
  return data.results;
};

export const fetchSeriesMedia = async (type) => {
  const response = await fetch(`${BASE_URL}/tv/${type}?api_key=${API_KEY}`);

  const data = await response.json();
  return data.results;
};

export const fetchSearch = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${query}`,
  );

  const data = await response.json();
  return data.results;
};
