import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home/Home";
import Favorites from "./pages/Favorites/Favorites";
import Movies from "./pages/Movies/Movies";
import Series from "./pages/Series/Series";
import Nav from "./components/Nav";
import SearchResult from "./pages/Search/SearchResult";

function App() {
  const [favoriteMovies, setFavoriteMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <BrowserRouter>
      <Nav searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              setFavoriteMovies={setFavoriteMovies}
              favoriteMovies={favoriteMovies}
            />
          }
        ></Route>
        <Route
          path="/favorites"
          element={
            <Favorites
              favoriteMovies={favoriteMovies}
              setFavoriteMovies={setFavoriteMovies}
            />
          }
        ></Route>
        <Route
          path="/movies"
          element={
            <Movies
              favoriteMovies={favoriteMovies}
              setFavoriteMovies={setFavoriteMovies}
            />
          }
        ></Route>
        <Route
          path="/series"
          element={
            <Series
              favoriteMovies={favoriteMovies}
              setFavoriteMovies={setFavoriteMovies}
            />
          }
        ></Route>
        <Route
          path="/search"
          element={
            <SearchResult
              favoriteMovies={favoriteMovies}
              setFavoriteMovies={setFavoriteMovies}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
