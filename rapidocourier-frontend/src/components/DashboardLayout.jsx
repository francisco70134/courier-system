import { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import {
  FaBox,
  FaUsers,
  FaTags,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const closeMenu = () => setIsMobileMenuOpen(false);

  const menuItems = [
    { name: "Categorías", path: "/dashboard/categorias", icon: <FaTags /> },
    { name: "Paquetes", path: "/dashboard/paquetes", icon: <FaBox /> },
    { name: "Clientes", path: "/dashboard/clientes", icon: <FaUsers /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50 font-sans text-gray-900 overflow-hidden">
      <div className="md:hidden bg-[#1e293b] text-white p-4 flex justify-between items-center fixed w-full z-20 shadow-md">
        <h2 className="text-xl font-black tracking-wider">
          COURIER<span className="text-blue-500">PRO</span>
        </h2>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-2xl focus:outline-none"
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity"
          onClick={closeMenu}
        ></div>
      )}

      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-[#1e293b] text-white flex flex-col shadow-xl z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 text-center border-b border-slate-700 hidden md:block">
          <h2 className="text-2xl font-black tracking-wider text-white">
            COURIER<span className="text-blue-500">PRO</span>
          </h2>
        </div>

        <div className="h-16 md:hidden flex justify-end items-center px-4 border-b border-slate-700">
          <span className="text-sm font-semibold text-gray-400">
            Menú Principal
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const isActive = location.pathname.includes(item.path);
              return (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    onClick={closeMenu}
                    className={`flex items-center gap-3 px-6 py-3 mx-2 rounded-lg transition-all duration-200 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2 text-slate-300 hover:bg-red-500 hover:text-white rounded-lg transition-all"
          >
            <FaSignOutAlt />
            <span className="font-medium">Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto w-full pt-20 md:pt-8 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
};
