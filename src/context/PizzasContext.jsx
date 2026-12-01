import { createContext, useEffect, useState } from "react";
import { pizzas as pizzasLocales } from "../pizzas";

// eslint-disable-next-line react-refresh/only-export-components
export const PizzasContext = createContext();

const PizzasProvider = ({ children }) => {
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
    <PizzasContext.Provider value={{ pizzas }}>
      {children}
    </PizzasContext.Provider>
  );
};

export default PizzasProvider;
