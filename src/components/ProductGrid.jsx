import React, { useEffect, useState } from 'react';

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-sm font-semibold">Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32 bg-white dark:bg-background-dark">
      <main>
        
        <div className="grid grid-cols-2 gap-4 px-4 mt-6">
          {products.map((p) => (
            <div key={p.id} className="group flex flex-col gap-2">
              <div className="relative w-full aspect-[4/5] bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden">
                <div
                  className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${p.image})` }}
                />

                <button className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-white/80 dark:bg-black/50 backdrop-blur-sm">
                  <span className="material-symbols-outlined text-[20px]">
                    favorite
                  </span>
                </button>

                <button className="absolute bottom-2 right-2 flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg active:scale-90 transition-transform">
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>

              <div className="flex flex-col px-1">
                <p className="text-sm font-semibold truncate">
                  {p.title}
                </p>

                <p className="text-primary text-xs font-bold mt-0.5">
                  ${p.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default ProductGrid;
