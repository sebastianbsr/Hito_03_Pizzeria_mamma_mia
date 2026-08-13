import Header from "./Header";
import CardPizza from "./CardPizza";
import { pizzas } from "../data/pizzas";

export default function Home() {
  return (
    <>
      <Header />

      <main className="container my-4">
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-4" key={pizza.id}>
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
