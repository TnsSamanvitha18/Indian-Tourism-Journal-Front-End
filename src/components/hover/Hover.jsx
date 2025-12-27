import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import "./Hover.css";

function Hover({ imageSrc, title, location, bookUrl, locateUrl }) {
  const [isFavorited, setIsFavorited] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`${title}_favorited`);
    if (saved !== null) {
      setIsFavorited(JSON.parse(saved));
    }
  }, [title]);

  useEffect(() => {
    localStorage.setItem(`${title}_favorited`, JSON.stringify(isFavorited));
  }, [isFavorited, title]);

  return (
    <div className="flip-card">
      <div className="flip-card-inner">

        <div className="flip-card-front">
          <img src={imageSrc} alt={title} style={{ width: "300px", height: "300px" }} />
        </div>

        <div className="flip-card-back">

          {/* ❤️ Heart */}
          <FontAwesomeIcon
            icon={isFavorited ? solidHeart : regularHeart}
            onClick={() => setIsFavorited(!isFavorited)}
            className="fa-heart"
          />

          <h1 className="title text-decoration-underline">{title}</h1>
          <h2 className="location">{location}</h2>

          <div className="locate">
            <a href={bookUrl}><button>BOOK HOTEL</button></a>
            <a href={locateUrl}><button>LOCATE</button></a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hover;
