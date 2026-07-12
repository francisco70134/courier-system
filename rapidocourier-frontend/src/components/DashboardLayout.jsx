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
  <div className="flex h-screen bg-gray-100 text-gray-900 overflow-hidden">

    {/* MOBILE HEADER */}
    <div
      className="
      md:hidden
      fixed top-0 left-0 right-0
      h-16
      bg-slate-900
      text-white
      px-4
      flex
      items-center
      justify-between
      z-40
      border-b
      border-slate-700
      "
    >

      <img
        src="/images/rapidoCourierLogo.png"
        alt="CourierPro"
        className="h-10 w-10 object-contain"
      />

      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="text-xl"
      >
        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
      </button>

    </div>


    {/* OVERLAY */}
    {isMobileMenuOpen && (
      <div
        className="
        fixed
        inset-0
        bg-black/40
        z-30
        md:hidden
        "
        onClick={closeMenu}
      />
    )}



    {/* SIDEBAR */}
    <aside
      className={`
      fixed
      md:relative
      inset-y-0
      left-0
      z-40

      w-64

      bg-slate-900

      text-white

      flex
      flex-col

      border-r
      border-slate-700

      transition-transform

      ${
        isMobileMenuOpen
        ? "translate-x-0"
        : "-translate-x-full md:translate-x-0"
      }

      `}
    >


      {/* LOGO */}

      <div
        className="
        h-24
        flex
        items-center
        justify-center
        border-b
        border-slate-700
        px-6
        "
      >

        <img
          src="/images/rapidoCourierLogo.png"
          alt="Logo"
          className="
          max-h-16
          object-contain
          "
        />

      </div>



      {/* MENU */}

      <nav className="flex-1 px-3 py-6">


        <p
          className="
          text-xs
          uppercase
          tracking-wider
          text-slate-400
          px-3
          mb-4
          "
        >
          Módulos
        </p>



        <ul className="space-y-1">


          {menuItems.map((item)=>{

            const activo =
              location.pathname.includes(item.path);


            return (

              <li key={item.name}>


                <Link
                  to={item.path}
                  onClick={closeMenu}

                  className={`
                  
                  flex
                  items-center
                  gap-3

                  px-4
                  py-3

                  text-sm

                  transition

                  border-l-4

                  ${
                    activo
                    ?
                    `
                    bg-slate-800
                    border-blue-500
                    text-white
                    `
                    :
                    `
                    border-transparent
                    text-slate-300
                    hover:bg-slate-800
                    hover:text-white
                    `
                  }

                  `}
                >

                  <span className="text-base">
                    {item.icon}
                  </span>


                  <span>
                    {item.name}
                  </span>


                </Link>


              </li>

            )

          })}


        </ul>


      </nav>




      {/* USUARIO */}

      <div
        className="
        border-t
        border-slate-700
        p-4
        "
      >


        <div
          className="
          mb-4
          "
        >

          <p className="text-sm font-semibold">
            Administrador
          </p>

          <p className="text-xs text-slate-400">
            Sesión activa
          </p>


        </div>



        <button

          onClick={handleLogout}

          className="
          w-full
          flex
          items-center
          justify-center
          gap-2

          py-2.5

          bg-red-700

          hover:bg-red-800

          text-white

          text-sm

          font-semibold

          transition
          "

        >

          <FaSignOutAlt />

          Cerrar sesión

        </button>


      </div>



    </aside>





    {/* CONTENIDO */}


    <main
      className="
      flex-1
      overflow-y-auto

      pt-16
      md:pt-0

      "
    >



      {/* HEADER */}

      <header
        className="
        hidden
        md:flex

        h-16

        bg-white

        border-b
        border-gray-300

        items-center

        justify-between

        px-8

        "
      >


        <div>

          <h1
            className="
            text-lg
            font-bold
            text-slate-800
            "
          >
            Panel de Administración
          </h1>


          <p
            className="
            text-xs
            text-gray-500
            "
          >
            Sistema de gestión CourierPro
          </p>


        </div>




        <div
          className="
          flex
          items-center
          gap-3
          "
        >

          <div className="text-right">


            <p
              className="
              text-sm
              font-semibold
              "
            >
              Administrador
            </p>


            <p
              className="
              text-xs
              text-green-600
              "
            >
              ● Conectado
            </p>


          </div>


        </div>


      </header>



      <div
        className="
        p-5
        md:p-8
        "
      >

        <Outlet />

      </div>


    </main>


  </div>
);
};
