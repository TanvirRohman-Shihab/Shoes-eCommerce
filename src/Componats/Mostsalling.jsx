import { useMemo } from "react";
import ProductColumn from "./ProductColumn"; 

const Mostsalling = ({ alldatas }) => {
  
 
  if (!alldatas || !Array.isArray(alldatas)) {
    return <div className="p-10 text-center">Loading products...</div>;
  }

 
  const popular = useMemo(() => {
    return [...alldatas].sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
  }, [alldatas]);

 
  const recent = useMemo(() => {
    return [...alldatas].reverse();
  }, [alldatas]);

  
  const selling = useMemo(() => {
    return [...alldatas];
  }, [alldatas]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-wrap lg:flex-nowrap gap-10">
     
        <ProductColumn title="Most Popular" products={popular} />
        <ProductColumn title="Recent Product" products={recent} />
        <ProductColumn title="Most Selling" products={selling} />
      </div>
    </div>
  );
};

export default Mostsalling;