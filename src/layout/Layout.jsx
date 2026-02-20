import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
  const linkStyles = ({ isActive }) =>
    isActive
      ? "text-white border-b-2 border-emerald-400 pb-1"
      : "text-gray-300 hover:text-white transition";

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-slate-100 to-slate-200">
      <nav className="fixed top-0 left-0 w-full bg-slate-900 text-white shadow-md z-50">
        <div className="flex justify-between items-center px-8 py-4">
          <h1 className="text-2xl font-bold hover:text-emerald-400 transition">
            🏪 La Tiendita de Don Pepe
          </h1>
          <div className="flex gap-6">
            <NavLink to="/" end className={linkStyles}>Inicio</NavLink>
            <NavLink to="/products" className={linkStyles}>Productos</NavLink>
          </div>
        </div>
      </nav>
      <main className="pt-24 px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;