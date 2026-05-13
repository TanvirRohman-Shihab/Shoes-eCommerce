import Discount from "../../Componats/Dicount";
import Hero from "../../Componats/Hero";
import Mostsalling from "../../Componats/Mostsalling";
import Popular from "../../Componats/Popular";
import ServiceSection from "../../Componats/ServiceSection";
import useFach from "../../usefach";
import Hero2 from "./Herocomponat/Hero2";

const Home = () => {
  const alldeta = useFach("product.json");

  return (
    <div>
      <Hero></Hero>
      <Hero2></Hero2>
      <Popular></Popular>
      <ServiceSection></ServiceSection>
      <Discount alldata={alldeta}></Discount>
      <Mostsalling key={alldeta} alldatas={alldeta}></Mostsalling>
    </div>
  );
};

export default Home;
