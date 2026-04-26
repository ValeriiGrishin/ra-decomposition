/**
 * Рекламный баннер.
 */
function Banner() {
  return (
    <div className="banner">
      <a href="#">
        <img 
          src="https://placehold.co/728x90/ffcc00/000?text=Реклама" 
          alt="Реклама" 
          className="banner-image"
        />
      </a>
    </div>
  );
}

export default Banner;