import { useState, useRef, useMemo } from "react";
import { MdKeyboardArrowLeft, MdChevronRight } from "react-icons/md";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router";

// register plugin
gsap.registerPlugin(ScrollTrigger);

const ProductColumn = ({ title, products = [] }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 3;

    const container = useRef();
    const isFirstRender = useRef(true);

    const totalPages = Math.ceil(products.length / itemsPerPage);

    const currentItems = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        return products.slice(start, start + itemsPerPage);
    }, [currentPage, products]);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                    toggleActions: "play none none none",
                },
            });

         
            if (isFirstRender.current) {
                tl.from(".column-header", {
                    y: -20,
                    opacity: 0,
                    duration: 0.8,
                    ease: "power3.out",
                });
                isFirstRender.current = false;
            }

       
            tl.fromTo(
                ".product-card",
                { y: 30, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: "power2.out",
                },
                "-=0.4"
            );
        },
        { scope: container }
    );

    return (
        <div ref={container} className="flex-1 min-w-[300px]">
            {/* Header */}
            <div className="column-header flex justify-between items-center mb-6 border-b border-gray-200 pb-2 relative">
                <h2 className="text-xl font-bold text-slate-800">{title}</h2>
                <div className="absolute bottom-0 left-0 w-12 h-[2px] bg-red-500"></div>

                <div className="flex gap-1">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className={`p-1 transition-colors ${
                            currentPage === 1
                                ? "text-gray-300"
                                : "cursor-pointer hover:text-red-500"
                        }`}
                    >
                        <MdKeyboardArrowLeft size={24} />
                    </button>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className={`p-1 transition-colors ${
                            currentPage === totalPages
                                ? "text-gray-300"
                                : "cursor-pointer hover:text-red-500"
                        }`}
                    >
                        <MdChevronRight size={24} />
                    </button>
                </div>
            </div>

            {/* Products */}
            <div className="space-y-6">
                {currentItems.map((item) => (
                    <Link
                        key={item.id}
                        to={`/Shop/${item.id}`}
                        className="product-card flex items-center gap-4 group"
                    >
                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center p-2 shadow-sm group-hover:shadow-md transition-shadow">
                            <img
                                src={
                                    Array.isArray(item.images)
                                        ? item.images[0]
                                        : item.images
                                }
                                alt={item.name}
                                loading="lazy"
                                className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform"
                            />
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-800 mb-1 group-hover:text-red-500 transition-colors">
                                {item.name}
                            </h3>

                            <div className="flex items-center gap-2">
                                {item.oldPrice && (
                                    <span className="text-xs text-gray-400 line-through">
                                        ${item.oldPrice}
                                    </span>
                                )}

                                <span className="text-sm font-bold text-red-500">
                                    ${item.price}
                                </span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProductColumn;