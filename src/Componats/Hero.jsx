import  { useState, useRef,} from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { GiRunningShoe } from 'react-icons/gi';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/effect-fade';

// GSAP Imports
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// Assets
import redBack from '../assets/red-back.jpg';
import redRun from '../assets/red-run.png';
import redShoe from '../assets/red-banner-shoes.png';
import yellowBack from '../assets/yellow-back.jpg';
import yellowRun from '../assets/yellow-run.png';
import yellowShoe from '../assets/yellow-banner-shoes.png';
import blueBack from '../assets/blue-back.jpg';
import blueRun from '../assets/blue-run.png';
import blueShoe from '../assets/blue-banner-shoes.png';



const sliderData = [
    { id: 0, title: 'Adidas Campus', subtitle: 'Our Exclusive', bgImg: redBack, runImg: redRun, shoeImg: redShoe, color: 'text-red-600', btn: 'bg-red-600', price: '$34' },
    { id: 1, title: 'Adidas Campus', subtitle: 'Our Exclusive', bgImg: yellowBack, runImg: yellowRun, shoeImg: yellowShoe, color: 'text-yellow-500', btn: 'bg-yellow-500', price: '$32' },
    { id: 2, title: 'Adidas Campus', subtitle: 'Our Exclusive', bgImg: blueBack, runImg: blueRun, shoeImg: blueShoe, color: 'text-blue-500', btn: 'bg-blue-500', price: '$34' },
];

const Hero = () => {
    const [realIndex, setRealIndex] = useState(0);
    const container = useRef();
   

     

    useGSAP(() => {
        const tl2 = gsap.timeline();


        tl2.to("#bg", 
            { right:0, duration:0.9,},
           
        );
        tl2.fromTo(".main-shoe", 
            { x: 300, opacity: 0, rotate: 10, scale: 0.7 },
            { x: 0, opacity: 1, rotate: -10, scale: 1, duration: 1.2, ease: "power4.out" }
        );

        tl2.fromTo(".run-text", 
            { y: -100, opacity: 0 },
            { y: -50, opacity: 0.4, duration:0.3, }, 
            "-=0.8"
        );

        tl2.fromTo(".content-box", 
            { x: -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8 }, 
            "-=1"
        );
        tl2.from("#pr", 
            { x: -100, opacity: 0 ,duration:0.4},
          
        );

    }, { dependencies: [realIndex], scope: container });

    

    return (
        <div ref={container} className="relative w-full h-[700px] sm:h-[800px] md:h-fulloverflow-hidden bg-[#f8f8f8] mt-1">
            <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                speed={1200}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                onSlideChange={(swiper) => setRealIndex(swiper.realIndex)}
                className="w-full h-full"
            >
                {sliderData.map((slide, index) => (
                    <SwiperSlide key={slide.id}>
                        <div className="  relative w-full h-full flex items-center justify-center">
                            
                            {/* Background image shadow */}
                            <div 
                                id='bg'
                                className="absolute -right-full inset-0 opacity-20 bg-cover bg-center"
                                style={{ backgroundImage: `url(${slide.bgImg})` }}
                            />

                            {/* Main Content Wrapper - Responsive Grid */}
                            <div className="relative  w-full max-w-7xl mx-auto px-4 sm:px-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 items-center">
                                
                                {/* 1. Image Section (Mobile-এ ওপরে থাকার জন্য order-1) */}
                                <div className="relative flex justify-center items-center h-[300px] sm:h-[450px] md:h-[600px] order-1 md:order-2">
                                    {realIndex === index && (
                                        <>
                                            {/* RUN Image - Responsive width */}
                                            <img 
                                                src={slide.runImg}
                                                alt="background-text"
                                                className="run-text absolute w-[70%] sm:w-[60%] md:w-[100%] top-10 md:-top-20 object-contain opacity-30 pointer-events-none"
                                            />

                                            {/* Main Shoe - Responsive sizing */}
                                            <img 
                                                src={slide.shoeImg}
                                                alt="product-shoe"
                                                className="main-shoe relative  w-[85%] sm:w-[75%] md:w-[130%] lg:w-[150%] max-w-none drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)] md:drop-shadow-[0_60px_60px_rgba(0,0,0,0.4)]"
                                                style={{ transform: 'rotate(-15deg)' }}
                                            />

                                            {/* Price Badge - Responsive positioning */}
                                            <div id='pr' className={`absolute bottom-0 right-4 sm:right-10 md:-right-10  w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 flex flex-col items-center justify-center rounded-full text-white font-black border-4 md:border-8 border-white shadow-2xl ${slide.btn}`}>
                                                <span className="text-[10px] md:text-xs uppercase">Price</span>
                                                <span className="text-lg md:text-4xl">{slide.price}</span>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* 2. Text Section (Mobile-এ নিচে থাকার জন্য order-2) */}
                                <div className="content-box text-center md:text-left order-2 md:order-1 mt-5 md:mt-0 px-2">
                                    <span className={`text-base sm:text-lg md:text-2xl font-bold uppercase tracking-widest ${slide.color}`}>
                                        {slide.subtitle}
                                    </span>
                                    <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-black text-black leading-tight md:leading-none mt-2 drop-shadow-sm">
                                        {slide.title}
                                    </h1>
                                    <button className={`mt-6 md:mt-10 inline-flex items-center gap-2 md:gap-3 px-8 md:px-12 py-3 md:py-4 text-white font-extrabold text-sm md:text-base rounded-sm shadow-2xl transition-transform hover:scale-110 active:scale-95 ${slide.btn}`}>
                                        <GiRunningShoe size={window.innerWidth < 768 ? 24 : 30} /> GRAB IT NOW
                                    </button>
                                </div>

                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
              
        </div>
    );
};

export default Hero;