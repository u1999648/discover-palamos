import { useState } from "react";
import { activities } from "./data/activities";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MediaShowcase from "./components/MediaShowcase";
import ActivityList from "./components/ActivityList";
import TripCart from "./components/TripCart";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const handleAddActivity = (activity) => {
    const exists = cart.some((item) => item.id === activity.id);
    if (!exists) {
      setCart([...cart, activity]);
    }
  };

  const handleRemoveActivity = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="app">
      <Header cartCount={cart.length} />

      <main>
        <Hero />
        <MediaShowcase />

        <div className="planner-wrapper">
          <ActivityList
            activities={activities}
            cart={cart}
            onAdd={handleAddActivity}
            onRemove={handleRemoveActivity}
          />
          <TripCart
            cart={cart}
            onRemove={handleRemoveActivity}
            onClear={handleClearCart}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;