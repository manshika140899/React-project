import "./Nav.css";
import { FaCube } from "react-icons/fa";

const Nav = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        <FaCube className="logo-icon" />
        <h2>AWESOME APP</h2>
      </div>

      <ul className="nav-links">
        <li><a href="#">HOME</a></li>
        <li><a href="#">FEATURES</a></li>
        <li><a href="#">PRICING</a></li>
      </ul>

      <button className="download-btn">
        DOWNLOAD NOW
      </button>

    </nav>
  );
};

export default Nav;