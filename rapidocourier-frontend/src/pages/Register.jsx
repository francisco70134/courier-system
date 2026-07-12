import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export const Register = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    if (password.length < 8) {
      setError("La contraseña debe tener mínimo 8 caracteres");
      setIsLoading(false);
      return;
    }

    try {
      await api.post("/api/v1/auth/register", {
        nombre,
        email,
        password,
        role,
      });

      setSuccess("Usuario registrado correctamente. Redirigiendo...");

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error(err);
      const errorMsg =
        err.response?.data?.message ||
        "Ocurrió un error al registrar el usuario";
      setError(errorMsg);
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
      py-8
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

          {success && (
            <div
              className="
              mb-5
              border
              border-green-300
              bg-green-50
              text-green-700
              px-4
              py-3
              text-sm
              "
            >
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* NOMBRE */}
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
                Nombre Completo
              </label>
              <input
                type="text"
                required
                minLength={3}
                maxLength={120}
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. Juan Pérez"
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
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 8 caracteres"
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

            {/* ROL */}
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
                Rol del Usuario
              </label>
              <select
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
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
                appearance-none
                cursor-pointer
                "
              >
                <option value="" disabled>
                  Seleccione un rol...
                </option>
                <option value="CLIENTE">Cliente</option>
                <option value="OPERADOR">Operador</option>
                <option value="ADMIN">Administrador</option>
              </select>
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
              mt-2
              "
            >
              {isLoading ? "Registrando..." : "Crear cuenta"}
            </button>
          </form>

          {/* FOOTER - ENLACE A LOGIN */}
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
              text-sm
              text-gray-600
              "
            >
              ¿Ya tienes una cuenta?{" "}
              <Link
                to="/login"
                className="text-blue-700 font-bold hover:underline"
              >
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
