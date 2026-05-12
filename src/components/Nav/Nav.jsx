import "./Nav.css";
import { Link } from "react-router-dom";
import logoCarrito from "../../assets/icono-carrito.jpg";
import logoHome from "../../assets/icono-home.jpg";

export const Nav = () => {
  return (
    <nav>
      <ul className="nav-list">
        <li>
          <Link to={"/"}>
            <img className="logo-home" src={logoHome} alt="logo-home" />
          </Link>
        </li>
        <li>
          <Link to={"/carrito"}>
            <img
              className="logo-carrito"
              src={logoCarrito}
              alt="logo-carrito"
            />
          </Link>
        </li>
      </ul>
    </nav>
  );
};
