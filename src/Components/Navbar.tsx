import "../CSS/Navbar.css";
import {useNavigate} from "react-router-dom";
import { HiHome } from "react-icons/hi";
import { HiMiniUser, HiBriefcase } from "react-icons/hi2";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <h2 className="logo">
        <img src="/R.png" alt="logo" />
      </h2>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}><HiHome /> Home</li>
        <li onClick={() => navigate("/about")}><HiMiniUser /> About</li>
        <li onClick={() => navigate("/work")}><HiBriefcase /> Work</li>
      </ul>
    </nav>
  );
};

export default Navbar;