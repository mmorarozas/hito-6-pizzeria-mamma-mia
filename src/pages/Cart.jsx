import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, increase, decrease, total } = useContext(CartContext);

  return (
    <div className="container my-4" style={{ maxWidth: "700px" }}>
      <h5>Detalles del pedido:</h5>

      {cart.length === 0 && <p>Tu carrito está vacío 🍕</p>}

      {cart.map((pizza) => (
        <div
          key={pizza.id}
          className="d-flex align-items-center justify-content-between border-bottom py-2"
        >
          <div className="d-flex align-items-center gap-3">
            <img src={pizza.img} alt={pizza.name} width="60" />
            <span className="text-capitalize">{pizza.name}</span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span>${pizza.price.toLocaleString("es-CL")}</span>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={() => decrease(pizza.id)}
            >
              -
            </button>
            <strong>{pizza.count}</strong>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => increase(pizza.id)}
            >
              +
            </button>
          </div>
        </div>
      ))}

      <h3 className="mt-4">Total: ${total.toLocaleString("es-CL")}</h3>
      <button className="btn btn-dark">Pagar</button>
    </div>
  );
};

export default Cart;
