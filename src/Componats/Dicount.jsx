import { useState, useRef } from "react";

import Propular from "./shared/Propular";

import img from "../../src/assets/discount-left.jpg";

import { useGSAP } from "@gsap/react";

import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import Fulimage from "./Fulimage";



if (typeof window !== "undefined") {

  gsap.registerPlugin(ScrollTrigger);

}



const Dicount = ({ alldata }) => {

  const [activeTab, setactiveTab] = useState("All Offers");

  const containerRef = useRef(null);



  // Data Filtering Logic

  const filter = alldata?.filter((item) => item.oldPrice && item.price) || [];

  const Discount = filter.map((item) => {

    const dif = item.oldPrice - item.price;

    return Math.round((dif / item.oldPrice) * 100);

  });



  const uniqueDiscounts = [...new Set(Discount)].sort((a, b) => b - a);



  const getDiscount = (item) => {

    const dif = item.oldPrice - item.price;

    return Math.round((dif / item.oldPrice) * 100);

  };



  const filteredProducts =

    activeTab === "All Offers"

      ? alldata?.slice(0, 6)

      : alldata?.filter(

          (item) => getDiscount(item) === parseInt(activeTab)

        );





  useGSAP(() => {



    gsap.set(["#main-title", ".discount-tab-item", "#left-banner", ".product-card-item"], {

      opacity: 0,

      visibility: "visible"

    });



    const tl = gsap.timeline({

      scrollTrigger: {

        trigger: containerRef.current,

        start: "top 75%",

        toggleActions: "play none none none",

      }

    });



    tl.fromTo("#main-title",

      { x: -100, opacity: 0 },

      { x: 0, opacity: 1, duration: 0.5, ease: "expo.out" }

    )

    .fromTo(".discount-tab-item",

      { y: 30, opacity: 0 },

      { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" },

      "-=0.6"

    )

    .fromTo("#left-banner",

      { x: -50, opacity: 0, scale: 0.9 },

      { x: 0, opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" },

      "-=0.4"

    )

    .fromTo(".product-card-item",

      { y: 60, opacity: 0 },

      { y: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power4.out" },

      "-=0.8"

    );



  }, { scope: containerRef, dependencies: [filteredProducts] });



  return (

   <>
     <div ref={containerRef} className="lg:container lg:px-24 mt-20 w-10/12 mx-auto overflow-hidden">

     

 

      <div className="items-center flex flex-col lg:flex-row justify-between border-b border-gray-300 pb-4">

        <div>

          <h1 id="main-title" className="text-3xl md:text-4xl font-bold pb-3 pr-9 invisible">

            Discount <span className="text-gray-800">Product</span>

          </h1>

        </div>

       

       
/
        <div className="md:flex gap-5 items-center">

          <div

            onClick={() => setactiveTab("All Offers")}

            className={`discount-tab-item text-2xl mt-3 md:mt-0 cursor-pointer pb-2 transition-colors invisible ${

              activeTab === "All Offers" ? "text-gray-800 font-bold" : "text-gray-500"

            }`}

          >

            All Offers

          </div>

         

          <div className="md:flex lg:gap-6 grid grid-cols-4 gap-5 mb-4 md:mb-0">

            {uniqueDiscounts.map((pct, index) => (

              <div

                key={index}

                onClick={() => setactiveTab(`${pct}% Off`)}

                className={`discount-tab-item text-gray-800 cursor-pointer pb-2 lg:pb-0 transition-colors invisible ${

                  activeTab === `${pct}% Off` ? "text-red-600 font-bold" : "text-slate-400"

                }`}

              >

                {pct}% Off

              </div>

            ))}

          </div>

        </div>

      </div>



      <div className="flex flex-col lg:flex-row gap-6 mt-12">

       

        <div id="left-banner" className="w-full lg:w-[350px] xl:w-[400px] flex-shrink-0 hidden lg:block invisible">

          <div className="h-full max-h-[700px] w-full rounded-2xl overflow-hidden border border-gray-100 shadow-lg">

            <img

              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"

              src={img}

              alt="Discount Banner"

            />

          </div>

        </div>



     

        <div className="flex-grow">

          <div className="flex flex-wrap lg:gap-8 gap-6 justify-center lg:justify-end">

            {filteredProducts?.map((product) => (

              <div key={product.id} className="product-card-item invisible">

                <Propular product={product} />

              </div>

            ))}

          </div>

        </div>

      </div>



    </div>

    <div className="mt-40">
        <Fulimage></Fulimage>
    </div>
   </>

  );

};



export default Dicount;