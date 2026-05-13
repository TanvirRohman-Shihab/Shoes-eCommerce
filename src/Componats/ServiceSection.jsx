import  { useRef } from 'react';
import { FiTruck, FiUsers, FiClock, FiShield, FiHeadphones } from 'react-icons/fi';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

const ServiceSection = () => {
    const containerRef = useRef(null);

    const services = [
        { id: 1, Icon: FiTruck, title: 'Free Delivery', subtitle: 'from $70' },
        { id: 2, Icon: FiUsers, title: '99% Customer', subtitle: 'feedbacks' },
        { id: 3, Icon: FiClock, title: '10 Days', subtitle: 'for free return' },
        { id: 4, Icon: FiShield, title: 'Payment', subtitle: 'secure system' },
        { id: 5, Icon: FiHeadphones, title: '24/7', subtitle: 'online supports' },
    ];

    useGSAP(() => {
        gsap.set(".service-item", { opacity: 0, y: 30 });

        gsap.to(".service-item", {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: containerRef.current,
                 start: "top 60%",
                 end: "top 30%",
                toggleActions: "play none none none"
            }
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="container mx-auto px-4 lg:px-24  py-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {services.map((item) => (
                    <div 
                        key={item.id} 
                        className="service-item bg-white border border-gray-100 rounded-lg p-6 flex items-center gap-4 cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-transparent group"
                    >
                        {/* Icon Container */}
                        <div className="text-red-600 text-4xl flex-shrink-0 transition-transform group-hover:scale-110">
                            <item.Icon />
                        </div>
                        
                       
                        <div className="flex flex-col">
                            <h4 className="text-[#1a1a1a] font-bold text-[15px] leading-tight group-hover:text-red-600 transition-colors">
                                {item.title}
                            </h4>
                            <p className="text-gray-400 text-sm mt-1">
                                {item.subtitle}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ServiceSection;