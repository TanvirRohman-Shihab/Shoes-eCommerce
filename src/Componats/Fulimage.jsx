import { useRef } from "react";
import img from "../../src/assets/arrival_banner.jpg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router";

gsap.registerPlugin(ScrollTrigger);

const Fulimage = () => {
  const containerRef = useRef();
  const textdiv = useRef();

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });


      tl.from(textdiv.current.children, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        clearProps: "all"
      });
    },
    { scope: containerRef },
  );

  return (
    <div ref={containerRef} className="w-full">
      <section className="relative w-full h-[450px] md:h-[550px] lg:h-[650px] overflow-hidden">
        <img
          src={img}
          alt="New Arrivals"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />


        <div className="absolute inset-0 flex flex-col justify-center items-end px-10 md:px-20 lg:px-32 bg-black/5">

          <div ref={textdiv} className="max-w-xl text-right md:text-left flex flex-col items-end md:items-start">
            <span className="text-xs md:text-sm font-semibold tracking-[0.3em] text-gray-800 uppercase mb-4 block">
              New Arrivals
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
              Discover Shoes <br /> That Look Great
            </h1>

             <Link to="/Shop">
                <button className="bg-black text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition-all duration-300 shadow-xl active:scale-95">
                 Shop Now
                </button>
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Fulimage;