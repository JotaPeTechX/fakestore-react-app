import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const ProductDetail = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showFullDesc, setShowFullDesc] = useState(false);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        const data = await res.json();
        setProducto(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducto();
  }, [id]);

  if (loading) return <p className="text-center mt-20">Cargando...</p>;
  if (!producto) return <p className="text-center mt-20">Producto no encontrado.</p>;

  return (
    <div className="min-h-screen bg-emerald-50 px-6 py-12">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:flex md:gap-12">
        
        <div className="md:flex-1 flex justify-center items-center bg-gray-100 rounded-xl p-4">
          <img src={producto.image} alt={producto.title} className="h-80 object-contain" />
        </div>

        <div className="md:flex-1 mt-6 md:mt-0 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{producto.title}</h1>
            <p className="text-emerald-600 text-2xl font-bold mb-4">S/ {producto.price}</p>
            
            <p className="text-slate-600 mb-2 leading-relaxed">
              {showFullDesc
                ? producto.description
                : producto.description.substring(0, 200) + (producto.description.length > 200 ? "…" : "")
              }
            </p>
            {producto.description.length > 200 && (
              <button
                onClick={() => setShowFullDesc(!showFullDesc)}
                className="text-emerald-600 hover:underline mt-1 block"
              >
                {showFullDesc ? "Mostrar menos" : "Leer más"}
              </button>
            )}

            <p className="text-sm text-slate-500 mt-4 mb-1">Categoría: {producto.category}</p>
            <p className="text-sm text-slate-500">Rating: {producto.rating.rate} ⭐ ({producto.rating.count} reviews)</p>
          </div>

          <div className="mt-6">
            <button className="w-full md:w-auto bg-emerald-600 text-white py-3 px-6 rounded-xl hover:bg-emerald-700 transition shadow-lg">
              🛒 Agregar al Carrito
            </button>
            <Link to="/products" className="block mt-4 text-emerald-600 hover:text-emerald-700">
              ← Volver a Productos
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;