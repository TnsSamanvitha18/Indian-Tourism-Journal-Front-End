import'./Hover.css'
function Hover({ imageSrc, title, location, bookUrl,locateUrl })
{
  return (
    <div className="flip-card">
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={imageSrc} alt={title} style={{ width: '300px', height: '300px' }} />
        </div>
        <div className="flip-card-back">
          <h1 className="title text-decoration-underline">{title}</h1>
          <h2 className="location">{location}</h2>
          <br></br>
          <div className='locate'>
            <a href={bookUrl}>
              <button>BOOK HOTEL</button>
            </a>
            <br />
            <a href={locateUrl}>
              <button>LOCATE</button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Hover;