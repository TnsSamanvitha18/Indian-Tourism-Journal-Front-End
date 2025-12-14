import "./Hover.css";
function Hover2({ imageSrc, title, location,locateUrl })
{
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={imageSrc} alt={title} style={{ width: '300px', height: '300px' }} />
        </div>
        <div className="flip-card-back">
          <h1 className="title text-decoration-underline">{title}</h1>
          <br />
          <a href={locateUrl}>
            <button>LOCATE</button>
          </a>
        </div>
      </div>
    </div>
  );
}
export default Hover2;