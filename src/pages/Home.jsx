import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-extrabold text-slate-800 mb-4">
        La Tiendita de Don Pepe 🏪
      </h1>
      <p className="text-lg text-slate-600 mb-6 max-w-xl">
        Explora nuestra colección de productos de calidad, desde ropa hasta
        accesorios y gadgets. Todo lo que buscas, en un solo lugar.
      </p>
      <Link
        to="/products"
        className="bg-emerald-600 text-white px-8 py-3 rounded-xl hover:bg-emerald-700 shadow-md transition"
      >
        🛒 Explorar Productos
      </Link>
    </div>
  );
};

export default Home;
