import { Link } from "react-router-dom";

const ProductCard = ({ producto }) => {
  return (
    <Link
      to={`/products/${producto.id}`}
      className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition flex flex-col"
    >
      <img
        src={producto.image}
        alt={producto.title}
        className="h-40 object-contain mb-2"
      />
      <h3 className="font-semibold text-slate-800 mb-1">
        {producto.title.length > 40 ? producto.title.slice(0, 40) + "…" : producto.title}
      </h3>
      <p className="text-emerald-600 font-bold mb-1">S/ {producto.price}</p>
    </Link>
  );
};

export default ProductCard;