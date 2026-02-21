import "./movieBanner.css";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";

const MovieBanner = ({ title, image, currentBanner, setCurrentBanner }) => {
  const handleClickNext = () => {
    setCurrentBanner((prev) => (prev < 4 ? prev + 1 : 0));
  };
  const handleClickPrev = () => {
    setCurrentBanner((prev) => (prev === 0 ? 4 : prev - 1));
  };
  return (
    <header className="container banner-container">
      <div className="banner">
        <img src={image} alt="movie banner" className="banner-image" />
        <h1>{title}</h1>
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
