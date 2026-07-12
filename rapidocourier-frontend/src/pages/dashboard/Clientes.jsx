import { useState, useEffect } from "react";
import { useFetch } from "../../hooks/useFetch";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  FaSearch,
  FaUserPlus,
  FaUsers,
  FaIdCard,
  FaEnvelope,
  FaPhoneAlt,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import { Modal } from "../../components/Modal";

export const Clientes = () => {
  const [terminoBusqueda, setTerminoBusqueda] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

 
  const { data: clientes, loading, error, execute } = useFetch();


  const [formData, setFormData] = useState({
    dni: "",
    email: "",
    telefono: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);


  useEffect(() => {
    execute("get", "/api/v1/clientes");
  }, [execute]);


  const handleBuscar = async (e) => {
    e.preventDefault();
    if (!terminoBusqueda.trim()) {
      await execute("get", "/api/v1/clientes"); // Si está vacío, trae todos
      return;
    }

    if (terminoBusqueda.length === 8) {
     
      await execute("get", `/api/v1/clientes/dni/${terminoBusqueda}`);
     
    } else {
      toast.error("Ingrese un DNI válido de 8 dígitos para buscar");
    }
  };


  const handleCrear = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post("/api/v1/clientes", formData);
      toast.success("¡Cliente registrado exitosamente!");

      setIsModalOpen(false);
      setFormData({ dni: "", email: "", telefono: "" });

    
      await execute("get", "/api/v1/clientes");
    } catch (err) {
      console.error(err);
      toast.error(
        "Error al registrar. Verifique que el DNI no esté duplicado.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  
  const listaClientes = Array.isArray(clientes)
    ? clientes
    : clientes
      ? [clientes]
      : [];

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div
          className="
        flex
        flex-col
        sm:flex-row
        justify-between
        items-start
        sm:items-end
        gap-4
        mb-6
      "
        >
          <div>
            <h1
              className="
            text-2xl
            font-bold
            text-slate-800
          "
            >
              Directorio de Clientes
            </h1>

            <p
              className="
            text-sm
            text-slate-500
            mt-1
          "
            >
              Gestión de remitentes y destinatarios registrados
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="
          bg-blue-700
          text-white
          px-5
          py-2.5
          text-sm
          font-semibold
          hover:bg-blue-800
          transition
          flex
          items-center
          gap-2
          "
          >
            <FaUserPlus />
            Nuevo Cliente
          </button>
        </div>

        {/* BUSCADOR */}

        <div
          className="
        bg-white
        border
        border-slate-200
        p-4
        mb-6
      "
        >
          <form
            onSubmit={handleBuscar}
            className="
          flex
          gap-3
          "
          >
            <div
              className="
            relative
            flex-1
          "
            >
              <div
                className="
              absolute
              inset-y-0
              left-0
              pl-4
              flex
              items-center
              text-slate-400
            "
              >
                <FaIdCard />
              </div>

              <input
                type="text"
                maxLength="8"
                value={terminoBusqueda}
                onChange={(e) => {
                  setTerminoBusqueda(e.target.value);

                  if (e.target.value === "") execute("get", "/api/v1/clientes");
                }}
                placeholder="Buscar por DNI..."
                className="
              w-full
              border
              border-slate-300
              px-4
              py-3
              pl-11
              text-sm
              outline-none
              focus:border-blue-700
              "
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
            bg-slate-800
            text-white
            px-6
            text-sm
            font-semibold
            hover:bg-slate-900
            transition
            flex
            items-center
            gap-2
            "
            >
              {loading ? (
                "Buscando..."
              ) : (
                <>
                  <FaSearch />
                  Buscar
                </>
              )}
            </button>
          </form>
        </div>

        {error && (
          <div
            className="
          bg-red-50
          border
          border-red-200
          text-red-700
          p-4
          mb-6
          text-sm
        "
          >
            {error}
          </div>
        )}

        {/* TABLA */}

        <div
          className="
        bg-white
        border
        border-slate-200
        shadow-sm
      "
        >
          <div className="overflow-x-auto">
            <table
              className="
            w-full
            text-left
            border-collapse
            min-w-[800px]
            "
            >
              <thead>
                <tr
                  className="
                bg-slate-50
                border-b
                border-slate-200
                text-xs
                uppercase
                tracking-wide
                text-slate-500
              "
                >
                  <th className="px-6 py-4">DNI</th>

                  <th className="px-6 py-4">Nombre Completo</th>

                  <th className="px-6 py-4">Contacto</th>

                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>

              <tbody
                className="
              divide-y
              divide-slate-100
            "
              >
                {loading && listaClientes.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="
                    px-6
                    py-12
                    text-center
                    text-slate-400
                    "
                    >
                      Cargando clientes...
                    </td>
                  </tr>
                ) : listaClientes.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="
                    px-6
                    py-16
                    text-center
                    text-slate-400
                    "
                    >
                      <FaUsers
                        className="
                      mx-auto
                      text-4xl
                      mb-3
                      "
                      />
                      No hay clientes registrados.
                    </td>
                  </tr>
                ) : (
                  listaClientes.map((cli, index) => (
                    <tr
                      key={cli.id || cli.dni || index}
                      className="
                  hover:bg-slate-50
                  transition
                  "
                    >
                      <td
                        className="
                    px-6
                    py-4
                    font-mono
                    text-sm
                    font-bold
                    text-slate-700
                  "
                      >
                        {cli.dni}
                      </td>

                      <td
                        className="
                    px-6
                    py-4
                    text-sm
                    font-semibold
                    text-slate-800
                  "
                      >
                        {cli.nombreCompleto || "Cliente Verificado"}
                      </td>

                      <td
                        className="
                    px-6
                    py-4
                    text-sm
                    text-slate-600
                  "
                      >
                        <div className="flex items-center gap-2">
                          <FaEnvelope className="text-slate-400" />

                          {cli.email || "-"}
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          <FaPhoneAlt className="text-slate-400" />

                          {cli.telefono || "-"}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div
                          className="
                      flex
                      justify-center
                      gap-2
                    "
                        >
                          <button
                            className="
                        w-9
                        h-9
                        border
                        border-slate-300
                        text-slate-600
                        hover:bg-slate-100
                        flex
                        items-center
                        justify-center
                        "
                          >
                            <FaEdit size={14} />
                          </button>

                          <button
                            className="
                        w-9
                        h-9
                        border
                        border-red-300
                        text-red-600
                        hover:bg-red-50
                        flex
                        items-center
                        justify-center
                        "
                          >
                            <FaTrash size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* MODAL */}

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Registrar Cliente"
        >
          <form onSubmit={handleCrear} className="space-y-6">
            <div>
              <label
                className="
              block
              text-xs
              uppercase
              font-bold
              text-slate-500
              mb-2
            "
              >
                DNI
              </label>

              <input
                type="text"
                required
                maxLength="8"
                value={formData.dni}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    dni: e.target.value,
                  })
                }
                placeholder="8 dígitos"
                className="
              w-full
              border
              border-slate-300
              px-4
              py-3
              font-mono
              outline-none
              focus:border-blue-700
              "
              />
            </div>

            <div>
              <label
                className="
              block
              text-xs
              uppercase
              font-bold
              text-slate-500
              mb-2
            "
              >
                Correo electrónico
              </label>

              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                placeholder="cliente@correo.com"
                className="
              w-full
              border
              border-slate-300
              px-4
              py-3
              outline-none
              focus:border-blue-700
              "
              />
            </div>

            <div>
              <label
                className="
              block
              text-xs
              uppercase
              font-bold
              text-slate-500
              mb-2
            "
              >
                Teléfono
              </label>

              <input
                type="text"
                required
                value={formData.telefono}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    telefono: e.target.value,
                  })
                }
                placeholder="999 888 777"
                className="
              w-full
              border
              border-slate-300
              px-4
              py-3
              outline-none
              focus:border-blue-700
              "
              />
            </div>

            <div
              className="
            flex
            justify-end
            gap-3
            border-t
            border-slate-200
            pt-5
          "
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="
              px-5
              py-2.5
              border
              border-slate-300
              text-slate-600
              text-sm
              hover:bg-slate-100
              "
              >
                Cancelar
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="
              px-6
              py-2.5
              bg-blue-700
              text-white
              text-sm
              font-semibold
              hover:bg-blue-800
              disabled:opacity-50
              "
              >
                {isSubmitting ? "Guardando..." : "Registrar Cliente"}
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};
