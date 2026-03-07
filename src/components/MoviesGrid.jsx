import "./moviesGrid.css";

const MoviesGrid = ({ children }) => {
  return (
    <div className="grid-container">
      <div className="movies">{children}</div>
    </div>
  );
};

export default MoviesGrid;
