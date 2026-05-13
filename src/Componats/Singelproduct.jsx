import { useState, useEffect } from "react";
import useFach from "../usefach";
import {  useParams,  useOutletContext } from "react-router";

const Singelproduct = () => {
  const { addToCart } = useOutletContext();
  const alldata = useFach("/product.json");
  const { id } = useParams();

  const product = alldata?.find((item) => item.id === Number(id));

  const [activeImage, setActiveImage] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // 🔥 Preload all images once product loads
  useEffect(() => {
    if (product?.images) {
      product.images.forEach((img) => {
        const image = new Image();
        image.src = img;
      });
    }
  }, [product]);

  if (!product) {
    return <h2 className="text-center mt-10 text-xl">Loading...</h2>;
  }


  
  return (
    <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10 mt-20">

      {/* LEFT SIDE IMAGE SECTION */}
      <div>
        <div className="bg-gray-100 p-8 rounded-xl relative">

          {/* Loader */}
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-gray-300 border-t-black rounded-full animate-spin"></div>
            </div>
          )}

          <img
            src={product.images[activeImage]}
            alt={product.name}
            onLoad={() => setLoaded(true)}
            className={`w-full h-[400px] object-contain transition-opacity duration-300 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Thumbnail Images */}
        <div className="flex gap-4 mt-6">
          {product.images.map((img, index) => (
            <img
              key={index}
              src={img}
              loading="lazy"
              onClick={() => {
                setLoaded(false);
                setActiveImage(index);
              }}
              className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                activeImage === index
                  ? "border-black"
                  : "border-gray-300"
              }`}
              alt=""
            />
          ))}
        </div>
      </div>

      {/* RIGHT SIDE DETAILS SECTION */}
      <div className="space-y-4">
        <p className="text-red-500 uppercase font-semibold">
          {product.brand}
        </p>

        <h1 className="text-3xl font-bold">
          {product.name}
        </h1>

        <div className="flex items-center gap-4">
          <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm">
            ⭐ {product.rating}
          </span>
          <span className="text-gray-500">
            Category: {product.category}
          </span>
        </div>

        <h2 className="text-3xl text-red-500 font-bold">
          ${product.price}
        </h2>

        {product.oldPrice && (
          <p className="text-gray-400 line-through">
            ${product.oldPrice}
          </p>
        )}

        <div className="pt-6 space-y-2">
          <p>
            <span className="font-semibold">Color:</span> {product.color}
          </p>

          <p>
            <span className="font-semibold">Availability:</span>{" "}
            {product.stock > 0 ? (
              <span className="text-green-600 font-semibold">
                In Stock ({product.stock})
              </span>
            ) : (
              <span className="text-red-500">Out of Stock</span>
            )}
          </p>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="mt-8 w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition"
        >
          ADD TO CART
        </button>
    
      </div>
    </div>
  );
};

export default Singelproduct;