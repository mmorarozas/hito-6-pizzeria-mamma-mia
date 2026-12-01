import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { total } = useContext(CartContext);

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">
        Pizzería Mamma Mía!
      </Link>
      <div className="d-flex gap-2 flex-wrap">
        <Link to="/" className="btn btn-secondary">
          🍕 Home
        </Link>
        <Link to="/login" className="btn btn-secondary">
          🔐 Login
        </Link>
        <Link to="/register" className="btn btn-secondary">
          🔐 Register
        </Link>
        <Link to="/profile" className="btn btn-secondary">
          🔓 Profile
        </Link>
        <Link to="/cart" className="btn btn-warning">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
