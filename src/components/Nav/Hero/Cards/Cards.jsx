import "./Cards.css";
import {
  FaTag,
  FaCog,
  FaPaintBrush,
  FaDesktop,
  FaFileAlt,
  FaLifeRing,
} from "react-icons/fa";

const Cards = () => {
  return (
    <section className="cards">

      <div className="card">
        <FaTag className="icon" />
        <div>
          <h3>Showcase Your App</h3>
          <p>
            Showcase your app in style with this professional looking template.
          </p>
        </div>
      </div>

      <div className="card">
        <FaCog className="icon" />
        <div>
          <h3>Easy to Customize</h3>
          <p>
            Easily customize the text and replace the images to suit your own app.
          </p>
        </div>
      </div>

      <div className="card">
        <FaPaintBrush className="icon" />
        <div>
          <h3>Unlimited Colors</h3>
          <p>
            Easily change the colors in CSS that can go well with your branding.
          </p>
        </div>
      </div>

      <div className="card">
        <FaDesktop className="icon" />
        <div>
          <h3>Responsive HTML5 CSS3</h3>
          <p>
            Our template is fully responsive and built with modern standards.
          </p>
        </div>
      </div>

      <div className="card">
        <FaFileAlt className="icon" />
        <div>
          <h3>Designed to Convert</h3>
          <p>
            Designed to engage your users and increase your conversions.
          </p>
        </div>
      </div>

      <div className="card">
        <FaLifeRing className="icon" />
        <div>
          <h3>With no Boundaries</h3>
          <p>
            Use Bootstrap and modern components to add additional features.
          </p>
        </div>
      </div>

    </section>
  );
};

export default Cards;