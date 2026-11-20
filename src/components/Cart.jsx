import { useState } from "react";
import { pizzaCart } from "../pizzas";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);
  const aumentar = (id) => {
    setCart(
      cart.map((pizza) =>
        pizza.id === id ? { ...pizza, count: pizza.count + 1 } : pizza
      )
    );
  };

  const disminuir = (id) => {
    setCart(
      cart
        .map((pizza) =>
          pizza.id === id ? { ...pizza, count: pizza.count - 1 } : pizza
        )
        .filter((pizza) => pizza.count > 0)
    );
  };
  const total = cart.reduce((acc, pizza) => acc + pizza.price * pizza.count, 0);
  return (
    <div className="container my-4" style={{ maxWidth: "700px" }}>
      <h5>Detalles del pedido:</h5>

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
              onClick={() => disminuir(pizza.id)}
            >
              -
            </button>
            <strong>{pizza.count}</strong>
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => aumentar(pizza.id)}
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
