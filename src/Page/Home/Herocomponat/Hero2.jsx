import React, { useRef } from "react";

import right from "../../../assets/left-shoe-jvazaePD.jpg";
import left from "../../../assets/right-shoe-DVgkDadp.jpg";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

const Hero2 = () => {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  const imgdiv = useRef();
  const imgdiv2 = useRef();
  useGSAP(() => {
    (gsap.from(imgdiv.current, {
      x: -150,
      opacity: 0,
      scrollTrigger: {
        trigger: imgdiv.current,
        scroll: "body",
        start: "top 60%",
        end: "top 30%",
        scrub: 2,
      },
    }),
      gsap.from(imgdiv2.current, {
        x: 150,
        opacity: 0,

        scrollTrigger: {
          trigger: imgdiv.current,
          scroll: "body",
          start: "top 60%",
          end: "top 30%",
          scrub: 2,
        },
      }));
  });

  return (
    <div className="lg:w-11/12 mx-auto">
      <div className="lg:mt-20 flex justify-center  flex-col lg:flex-row mx-auto gap-15  mt-6 w-10/12 space-y-2 md:space-y-0">
        <img
          ref={imgdiv}
          className="lg:h-[350px] rounded-2xl shadow-md "
          src={left}
          alt=""
        />
        <img
          ref={imgdiv2}
          className="lg:h-[350px] rounded-2xl shadow-md"
          src={right}
          alt=""
        />
      </div>
    </div>
  );
};

export default Hero2;
