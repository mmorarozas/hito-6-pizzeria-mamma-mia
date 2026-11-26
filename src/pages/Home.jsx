import { useEffect, useState } from "react";
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";
import { pizzas as pizzasLocales } from "../pizzas";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/pizzas");
        const data = await res.json();
        setPizzas(data);
      } catch (error) {
        console.error("Error al obtener las pizzas:", error);
        // Si el servidor no responde, usamos los datos locales
        setPizzas(pizzasLocales);
      }
    };

    getPizzas();
  }, []);

  return (
    <div>
      <Header />
      <div className="d-flex justify-content-center gap-4 py-4 flex-wrap">
        {pizzas.map((pizza) => (
          <CardPizza
            key={pizza.id}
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
