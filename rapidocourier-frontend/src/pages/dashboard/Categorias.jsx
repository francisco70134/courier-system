import { useState, useEffect, useCallback } from "react";
import api from "../../services/api";
import { Modal } from "../../components/Modal";
import { FormularioCategoria } from "../../components/FormularioCategoria";
import { FaEdit, FaTrash } from "react-icons/fa";

export const Categorias = () => {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchCategorias = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/v1/categorias");
      const dataList = Array.isArray(response.data)
        ? response.data
        : response.data.data || [];
      setCategorias(dataList);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategorias();
  }, [fetchCategorias]);

  const handleSuccess = () => {
    setIsModalOpen(false);
    fetchCategorias();
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Categorías</h1>

            <p className="text-sm text-slate-500 mt-1">
              Administración de categorías del sistema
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
          "
          >
            + Nueva Categoría
          </button>
        </div>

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
                  <th className="px-6 py-4">ID</th>

                  <th className="px-6 py-4">Nombre</th>

                  <th className="px-6 py-4">Descripción</th>

                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>

              <tbody
                className="
              divide-y
              divide-slate-100
              "
              >
                {loading ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="
                    px-6
                    py-12
                    text-center
                    text-slate-400
                    text-sm
                    "
                    >
                      Cargando registros...
                    </td>
                  </tr>
                ) : categorias.length === 0 ? (
                  <tr>
                    <td
                      colSpan="4"
                      className="
                    px-6
                    py-12
                    text-center
                    text-slate-400
                    text-sm
                    "
                    >
                      No hay categorías registradas.
                    </td>
                  </tr>
                ) : (
                  categorias.map((cat, index) => (
                    <tr
                      key={cat.id || index}
                      className="
                  hover:bg-slate-50
                  transition
                  "
                    >
                      <td
                        className="
                    px-6
                    py-4
                    text-sm
                    text-slate-500
                    font-mono
                    "
                      >
                        #{cat.id || index + 1}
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
                        {cat.nombre}
                      </td>

                      <td
                        className="
                    px-6
                    py-4
                    text-sm
                    text-slate-600
                    "
                      >
                        {cat.descripcion || "-"}
                      </td>

                      <td
                        className="
                    px-6
                    py-4
                    "
                      >
                        <div
                          className="
                      flex
                      justify-center
                      gap-2
                      "
                        >
                          {/* EDITAR */}

                          <button
                            title="Editar"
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
                        transition
                        "
                          >
                            <FaEdit size={14} />
                          </button>

                          {/* ELIMINAR */}

                          <button
                            title="Eliminar"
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
                        transition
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
          title="Nueva Categoría"
        >
          <FormularioCategoria
            onSuccess={handleSuccess}
            onCancel={() => setIsModalOpen(false)}
          />
        </Modal>
      </div>
    </div>
  );
};
