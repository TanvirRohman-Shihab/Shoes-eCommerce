import  { useState } from "react";
import Header from "../Componats/HedaerCoompnat/Header";
import { Outlet } from "react-router";
import Footer from "../Componats/Footer";

const Root = () => {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  return (
    <>
      <Header cart={cart} totalPrice={totalPrice} />
      <Outlet context={{ addToCart }} />
      <Footer />
    </>
  );
};

export default Root;