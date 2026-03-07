import { fetchSearch } from "../../api/api";
import { useState, useEffect } from "react";
import MovieCard from "../../components/MovieCard";
import SearchBar from "../../components/SearchBar";

const SearchResult = ({
  favoriteMovies,
  setFavoriteMovies,
  searchTerm,
  setSearchTerm,
}) => {
  const [searchResults, setSearchResults] = useState([]);

  const query = searchTerm;

  useEffect(() => {
    const getSearchResult = async () => {
      const data = await fetchSearch(query);
      setSearchResults(data);
    };

    return getSearchResult;
  }, [searchTerm]);

  return (
    <div className="container">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="trending-movies">
        {/* <h1 className="header">Matches</h1> */}
        {searchTerm.length > 2 &&
          searchResults.map((movie) => {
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
    </div>
  );
};

export default SearchResult;
