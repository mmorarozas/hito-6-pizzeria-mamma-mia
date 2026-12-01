import { useContext } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { PizzasContext } from "../context/PizzasContext";

const Home = () => {
  const { pizzas } = useContext(PizzasContext);

  return (
    <div>
      <Header />
      <div className="d-flex justify-content-center gap-4 py-4 flex-wrap">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
            id={pizza.id}
            name={pizza.name}
            price={pizza.price}
            ingredients={pizza.ingredients}
            img={pizza.img}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
