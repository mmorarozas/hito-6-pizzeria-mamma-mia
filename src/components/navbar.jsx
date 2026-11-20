const Navbar = () => {
  const total = 25000;
  const token = false;

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">Pizzería Mamma Mía!</span>
      <div className="d-flex gap-2">
        <button className="btn btn-secondary">🍕 Home</button>
        {token ? (
          <>
            <button className="btn btn-secondary">🔓 Profile</button>
            <button className="btn btn-secondary">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-secondary">🔐 Login</button>
            <button className="btn btn-secondary">🔐 Register</button>
          </>
        )}
        <button className="btn btn-warning">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
