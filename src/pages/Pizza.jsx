import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { PizzasContext } from "../context/PizzasContext";
import pizzaRespaldo from "../assets/pnapolitana.png";

const Pizza = () => {
  const { pizzas } = useContext(PizzasContext);
  const { addToCart } = useContext(CartContext);

  const pizza = pizzas.find((p) => p.id.toLowerCase() === "p001");

  if (!pizza) {
    return <p className="text-center my-5">Cargando pizza...</p>;
  }

  return (
    <div className="container my-5" style={{ maxWidth: "700px" }}>
      <div className="card shadow">
        <img
          src={pizza.img}
          alt={pizza.name}
          className="card-img-top"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = pizzaRespaldo;
          }}
        />
        <div className="card-body">
          <h2 className="card-title text-capitalize">Pizza {pizza.name}</h2>
          <p className="card-text">{pizza.desc}</p>

          <h5>Ingredientes:</h5>
          <ul>
            {pizza.ingredients.map((ingrediente) => (
              <li key={ingrediente} className="text-capitalize">
                {ingrediente}
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between align-items-center mt-3">
            <h4 className="mb-0">
              Precio: ${pizza.price.toLocaleString("es-CL")}
            </h4>
            <button
              className="btn btn-dark"
              onClick={() =>
                addToCart({
                  id: pizza.id,
                  name: pizza.name,
                  price: pizza.price,
                  img: pizza.img,
                })
              }
            >
              Añadir 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pizza;
