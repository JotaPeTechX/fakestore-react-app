import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProductos(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  const filteredProductos = productos.filter(prod =>
    prod.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="text-center mt-20">Cargando productos...</p>;

  return (
    <div className="max-w-6xl mx-auto px-6 mt-6">
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto..."
          className="w-full sm:w-2/3 md:w-1/2 rounded-lg border-2 border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProductos.length > 0 ? (
          filteredProductos.map(prod => (
            <ProductCard key={prod.id} producto={prod} />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500 mt-10">
            No se encontraron productos.
          </p>
        )}
      </div>
    </div>
  );
};

export default Products;