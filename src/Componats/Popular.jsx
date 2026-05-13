import React, { useRef } from 'react';
import { useGSAP } from "@gsap/react";
import useFach from "../usefach"; 
import Propular from "./shared/Propular";
import gsap from "gsap";
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger); 

const Popular = () => {  
    const products = useFach("product.json"); 
    const containerRef = useRef(null);

    useGSAP(() => { 
        if (!products || products.length === 0) return;

        const tl = gsap.timeline({ 
            scrollTrigger: { 
                trigger: containerRef.current, 
                 start: "top 60%",
                  end: "top 30%",
                toggleActions: "play none none none", 
                
            } 
        });

        tl.from("#heading", { 
            opacity: 0, 
            y: -40, 
            duration: 0.8, 
            ease: "power2.out" 
        })
        .from(".popular-card-item", { 
            opacity: 0, 
            y: -40, 
            duration:1, 
            stagger: 0.2, 
            ease: "power2.out" 
        }, ); 

    }, { scope: containerRef, dependencies: [products] }); 

    return (
        <div ref={containerRef} className="overflow-hidden container mx-auto lg:px-10"> 
            <div className="w-11/12 mx-auto mt-40"> 
                
                <h1 id="heading" className="text-2xl md:text-3xl lg:text-4xl font-bold text-center lg:text-left"> 
                    Most Popular Product 
                </h1> 

                <div className="flex flex-col md:flex-row items-center justify-center md:flex-wrap lg:flex-nowrap gap-30 py-10"> 
                    {products?.sort((a, b) => b.rating - a.rating).slice(0, 4).map(Pro => (
                        <div key={Pro.id} className="popular-card-item"> 
                            <Propular product={Pro} /> 
                        </div>
                    ))} 
                </div> 

            </div> 
        </div>
    ); 
}; 

export default Popular;