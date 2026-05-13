import { LuShoppingCart } from "react-icons/lu";
import { FaRegHeart } from "react-icons/fa"; 
import { GoPlus } from "react-icons/go"; 
import { Link, useOutletContext } from "react-router";







const Propular = ({ product }) => {
       
    
      const { addToCart } = useOutletContext();
    return (
        <div className="">
        
          <Link to={`/Shop/${product.id}`}>
             <div
          
            className="w-[250px]  bg-white rounded-3xl p-4 shadow-sm border border-gray-100 relative group hover:bg-[#E9E9EB] transition duration-500 hover:shadow-2xl hover:-translate-y-3 ">
                <div  className="relative w-full h-48 bg-[#f6f6f6] rounded-2xl flex items-center justify-center overflow-hidden">
                    
                
                    <button className="absolute top-3 left-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm  transition-colors">
                        <FaRegHeart size={16} />
                    </button>

              
                    <img
                        src={product?.images}
                        alt={product?.name}
                        className="w-[85%] object-contain group-hover:scale-105 transition-transform duration-500"
                    />

           
                    {product?.onSale && (
                        <span className="absolute bottom-3 left-3 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-lg uppercase">
                            Sale
                        </span>
                    )}
                </div>

         
                <div className="mt-4 px-1 ">
                    <div className=" flex justify-between items-start">
                        <div className="">
                            <h3 className="text-gray-800 text-lg font-semibold leading-tight">
                                {product?.name}
                            </h3>
                            
                            <div className="flex items-center gap-2 mt-2">
                                <span className="text-red-500 text-xl font-bold">
                                    ${product?.price}
                                </span>
                                {product?.oldPrice && (
                                    <span className="text-gray-400 text-sm line-through">
                                        ${product?.oldPrice}
                                    </span>
                                )}
                            </div>
                        </div>

                    
                        <button onClick={()=> addToCart(product)} className="mt-1 w-8 h-8 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-black hover:text-white transition-all">
                            <GoPlus size={20} />
                        </button>
                    </div>
                </div>
            </div>
          </Link>
        </div>
    );
};

export default Propular;