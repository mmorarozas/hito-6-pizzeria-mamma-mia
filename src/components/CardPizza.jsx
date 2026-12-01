import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import pizzaRespaldo from "../assets/pnapolitana.png";

const CardPizza = ({ id, name, price, ingredients, img }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card" style={{ width: "18rem" }}>
      <img
        src={img}
        className="card-img-top"
        alt={name}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = pizzaRespaldo;
        }}
      />
      <div className="card-body text-center">
        <h5 className="card-title">Pizza {name}</h5>
        <p className="text-muted">Ingredientes:</p>
        <ul className="list-unstyled">
          {ingredients.map((ingrediente) => (
            <li key={ingrediente}> {ingrediente}</li>
          ))}
        </ul>
        <p>
          <strong>Precio: ${price.toLocaleString("es-CL")}</strong>
        </p>
        <div className="d-flex justify-content-between">
          <button className="btn btn-outline-secondary btn-sm">
            Ver Más 👀
          </button>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => addToCart({ id, name, price, img })}
          >
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
