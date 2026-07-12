import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import api from "../services/api";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const login = useAuthStore((state) => state.login);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await api.post("/api/v1/auth/login", {
        email,
        password,
      });

      const token = response.data.data.token;

      login(token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Credenciales incorrectas o error de conexión");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="
    min-h-screen
    flex
    items-center
    justify-center
    bg-gray-100
    px-4
    "
    >
      <div
        className="
      w-full
      max-w-md

      bg-white

      border
      border-gray-300

      shadow-sm

      "
      >
        {/* CABECERA */}

        <div
          className="
        bg-slate-900

        px-8
        py-6

        text-center

        border-b
        border-slate-700

        "
        >
          <img
            src="/images/rapidoCourierLogo.png"
            alt="Courier System"
            className="
          h-20
          mx-auto
          object-contain
          mb-3
          "
          />
        </div>

        {/* FORMULARIO */}

        <div className="p-8">
          {error && (
            <div
              className="
            mb-5

            border
            border-red-300

            bg-red-50

            text-red-700

            px-4
            py-3

            text-sm

            "
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* EMAIL */}

            <div>
              <label
                className="
              block

              text-xs

              uppercase

              font-bold

              text-gray-600

              mb-2
              "
              >
                Correo electrónico
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@correo.com"
                className="
              w-full

              border
              border-gray-300

              bg-white

              px-4
              py-3

              text-sm

              outline-none

              focus:border-blue-700

              "
              />
            </div>

            {/* PASSWORD */}

            <div>
              <label
                className="
              block

              text-xs

              uppercase

              font-bold

              text-gray-600

              mb-2
              "
              >
                Contraseña
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                className="
              w-full

              border
              border-gray-300

              bg-white

              px-4
              py-3

              text-sm

              outline-none

              focus:border-blue-700

              "
              />
            </div>

            {/* BOTON */}

            <button
              type="submit"
              disabled={isLoading}
              className="
            w-full

            bg-blue-700

            hover:bg-blue-800

            text-white

            py-3

            text-sm

            font-bold

            transition

            disabled:opacity-50

            "
            >
              {isLoading ? "Validando acceso..." : "Ingresar al sistema"}
            </button>
          </form>

          <div
            className="
          mt-8

          pt-5

          border-t

          border-gray-200

          text-center
          "
          >
            <p
              className="
            text-xs
            text-gray-500
            "
            >
              Acceso restringido a personal autorizado
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
