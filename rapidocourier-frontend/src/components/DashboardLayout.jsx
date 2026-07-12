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
  <div className="flex h-screen bg-slate-100 font-sans text-slate-900 overflow-hidden">


    {/* MOBILE HEADER */}
    <div
      className="
      md:hidden
      fixed top-0 left-0 right-0
      z-30

      bg-slate-900
      text-white

      px-5 py-3

      flex
      justify-between
      items-center

      shadow-md
      "
    >

      {/* SOLO LOGO */}
      <img
        src="/images/rapidoCourierLogo.png"
        alt="CourierPro"
        className="
        w-12
        h-12
        object-contain
        "
      />


      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="text-2xl"
      >

        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}

      </button>


    </div>






    {/* OVERLAY MOBILE */}
    {
      isMobileMenuOpen && (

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

      )
    }









    {/* SIDEBAR */}
    <aside

      className={`

      fixed
      md:relative

      inset-y-0
      left-0


      z-40


      w-[280px]

      max-w-[85vw]


      bg-slate-900


      border-r-4
      border-blue-600


      text-white


      flex
      flex-col


      shadow-xl


      transform

      transition-transform

      duration-300


      ${
        isMobileMenuOpen
        ?
        "translate-x-0"
        :
        "-translate-x-full md:translate-x-0"
      }

      `}

    >






      {/* LOGO AREA */}
      <div
        className="
        w-full

        h-32

        flex
        items-center
        justify-center


        border-b

        border-slate-700


        px-5
        py-4

        "
      >


        <img

          src="/images/rapidoCourierLogo.png"

          alt="CourierPro Logo"


          className="

          w-full

          h-full


          object-contain

          "

        />


      </div>









      {/* MENU */}
      <nav
        className="
        flex-1

        py-6

        px-4
        "
      >



        <p
          className="
          text-xs
          uppercase

          tracking-widest

          text-slate-500

          px-3

          mb-4
          "
        >
          Gestión
        </p>





        <ul className="space-y-2">


          {
            menuItems.map((item)=>{


              const isActive =
              location.pathname.includes(item.path);



              return (

                <li key={item.name}>


                  <Link

                    to={item.path}

                    onClick={closeMenu}


                    className={`

                    flex

                    items-center

                    gap-4


                    px-4

                    py-3


                    rounded-lg


                    transition-all


                    ${
                      isActive

                      ?

                      `
                      bg-blue-600

                      text-white

                      shadow-md
                      `

                      :

                      `
                      text-slate-300

                      hover:bg-slate-800

                      hover:text-white
                      `

                    }

                    `}

                  >



                    <span className="text-lg">

                      {item.icon}

                    </span>




                    <span className="font-medium">

                      {item.name}

                    </span>




                  </Link>


                </li>

              )


            })

          }


        </ul>



      </nav>









      {/* LOGOUT */}

      <div

        className="
        p-5

        border-t

        border-slate-700
        "

      >


        <button

          onClick={handleLogout}


          className="

          flex

          items-center

          gap-3


          w-full


          px-4

          py-3


          bg-red-500


          text-white


          rounded


          hover:bg-red-600


          transition-all

          "

        >


          <FaSignOutAlt />


          <span className="font-medium">

            Cerrar Sesión

          </span>


        </button>


      </div>



    </aside>












    {/* MAIN */}

    <main

      className="

      flex-1


      overflow-y-auto


      pt-20

      md:pt-6


      px-4

      md:px-8


      "

    >







      {/* HEADER DESKTOP */}

      <header

        className="

        hidden

        md:flex


        h-20


        bg-white


        mb-6


        items-center


        justify-between


        px-8


        shadow-sm


        border-b-4

        border-blue-600

        "

      >



        <div>


          <h1
            className="
            text-xl
            font-bold
            text-slate-800
            "
          >

            Panel de control

          </h1>


          <p
            className="
            text-sm
            text-slate-500
            "
          >

            Administración de CourierPro

          </p>


        </div>






        <div
          className="
          flex
          items-center
          gap-4
          "
        >


          <div className="text-right">


            <p className="text-sm font-semibold">

              Administrador

            </p>


            <p className="text-xs text-blue-600">

              En línea

            </p>


          </div>



          <div
            className="
            w-10
            h-10

            bg-blue-600

            rounded-full

            flex
            items-center
            justify-center

            text-white

            font-bold
            "
          >

            A

          </div>


        </div>



      </header>






      <Outlet />



    </main>


  </div>
);
};
