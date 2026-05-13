import{ useState } from 'react';
import useFach from '../../usefach';
import { Link, useOutletContext } from "react-router";





const Shop = () => {
  const { addToCart } = useOutletContext();
    const alldata = useFach("/product.json");
    const [price,setprice] = useState(230);
    const [selectbrand, setSelectbrand] = useState("All");
    const topreted = alldata?.sort((a,b)=> parseFloat(b.rating) - parseFloat(a.rating)).slice(0,4);
    const [apply, setapply] = useState(300);
    const allbrand = [
        "All",
        ...new Set(alldata?.map((items)=> items.brand))
    ];
    console.log(allbrand)
    const filterProduct = alldata?.filter((item)=>{
        return (
            Number(item.price) <= apply && (selectbrand === "All" || item.brand === selectbrand)
        );
    });
       const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
      const totalPages = Math.ceil((filterProduct?.length || 0) / itemsPerPage);

  const start = (currentPage - 1) * itemsPerPage;
  const currentItems = filterProduct?.slice(start, start + itemsPerPage);
  

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
      

  
    return (
     <div className="min-h-screen bg-gray-50 p-4 md:p-8 mt-15">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar (Left Column) */}
        <aside className="w-full lg:w-1/4 space-y-6">
          
          {/* Price Filter */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Price Filter</h2>
            <input 
              type="range"
              min="0"
              max="230"
              value={price}
              onChange={(e)=>setprice(e.target.value)} 
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500" 
            />
            <div className="flex justify-between text-sm mt-4 text-gray-600">
              <span>Min: $55</span>
              <span>Max: {price}</span>
            </div>
            <button
             onClick={()=>setapply((price))}
            className="w-full mt-4 bg-slate-900 text-white py-2 rounded-lg font-semibold hover:bg-black transition">
              Apply Filter
            </button>
          </div>

          {/* Top Rated Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Top Rated</h2>
            <div className="flex flex-col gap-2">
              {/* Product 1 */}
           {
            topreted?.map(item=>(
               <Link to={`/Shop/${item.id}`}>
                    <div className="flex items-center gap-3 hover:scale-105 duration-300 transition hover:text-red-500">
                <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.images} alt="shoe" className="object-cover w-full h-full " />
                </div>
                <div>
                  <p className="hover:text-red-500 text-xs font-bold text-slate-800">{item.name}</p>
                  <p className="text-red-500 text-[10px]">★★★★★</p>
                  <p className="text-sm font-bold">{item.price}</p>
                </div>
              </div>
               </Link>
            ))
           }
            
            
            </div>
          </div>

          {/* Brands Section */}
          <div className="hidden md:block bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Brands</h2>
            <div className="space-y-2 -h-60 overflow-y-auto pr-2">
           {
            allbrand?.map(item=>(
                 <label key={item} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                   checked={selectbrand === item}
                onChange={() => setSelectbrand(item)}
                  type="checkbox" className="accent-red-500" /> {item}
                </label>
            ))
           }
            </div>
          </div>
        </aside>

        {/* Product Section (Right Column) */}
        <main className="w-full lg:w-3/4">
          {/* Top Bar */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center mb-6">
            <p className="text-gray-600 font-medium text-sm">Showing <span className="font-bold text-slate-900">40</span> Products</p>
            <div className="flex gap-2">
              <button className="p-2 bg-red-500 text-white rounded-md">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                </svg>
              </button>
              <button className="p-2 bg-gray-100 text-gray-400 rounded-md hover:bg-gray-200 transition">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path>
                </svg>
              </button>
            </div>
          </div>

          {/* Product Grid */}
       
          
             <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            
            {/* Sample Product Card 1 */}
         {
             currentItems?.slice(0,16).map(item=>(
       <Link to={`/Shop/${item.id}`}>
                     <div className="hover:shadow-2xl bg-white rounded-2xl p-4 shadow-sm border border-gray-50 hover:text-red-500 transition group">
              <div className=" relative bg-[#F6F6F6] rounded-xl h-64 flex items-center justify-center overflow-hidden">
                <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">NEW</span>
                <img 
                  src={item.images}
                  alt="Nike Air Max" 
                  className="w-4/5 transform  transition duration-300 object-contain" 
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">{item.brand}</p>
                <h3 className="font-bold mt-1">{item.name}</h3>
                <p className="text-red-500 font-bold mt-1 text-lg">{item.price}</p>
                <button  onClick={() => addToCart(item)} className="w-full mt-4 bg-slate-900 text-white py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase hover:bg-black transition shadow-lg shadow-slate-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                  </svg>
                  Add To Cart
                </button>
              </div>
            </div>
       </Link>
             ))
         }
         
      
          </div>
        
        </main>
        
      </div>
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              onClick={prevPage}
              className="px-3 py-1 bg-gray-200 rounded text-xs"
            >
              Prev
            </button>

            <p className="text-xs">
              Page {currentPage} of {totalPages}
            </p>

            <button
              onClick={nextPage}
              className="px-3 py-1 bg-gray-200 rounded text-xs"
            >
              Next
            </button>
          </div>
    </div>
    );
};

export default Shop;