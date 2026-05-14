import  { useState } from "react";
import Header from "../Componats/HedaerCoompnat/Header";
import { Outlet } from "react-router";
import Footer from "../Componats/Footer";

const Root = () => {

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
       const check = cart.find(item=> item.id === product.id);
        if(check) {
          check.quntity = check.quntity + 1;
          setCart([...cart]);
        } else {
          product.quntity = 1;
          setCart([...cart,product])
        }
  };
  const remove = (id) => {
    const NewCart = cart.filter(item=> item.id !== id);
    setCart(NewCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price),
    0
  );

  return (
    <>
      <Header cart={cart} totalPrice={totalPrice} remove={remove} />
      <Outlet context={{ addToCart }} />
      <Footer />
    </>
  );
};

export default Root;