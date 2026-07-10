import { useState, useEffect, useCallback } from "react";
import api from "../../services/api";
import { Modal } from "../../components/Modal";
import { FormularioCategoria } from "../../components/FormularioCategoria";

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
    <div className="max-w-6xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categorías</h1>
          <p className="text-gray-500 mt-1">
            Gestiona las clasificaciones del catálogo
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
        >
          + Nueva Categoría
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-xs uppercase tracking-widest font-semibold">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Nombre</th>
                <th className="px-6 py-4">Descripción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td
                    colSpan="3"
                    className="px-6 py-12 text-center text-gray-400 font-medium"
                  >
                    Cargando registros...
                  </td>
                </tr>
              ) : categorias.length === 0 ? (
                <tr>
                  <td
                    colSpan="3"
                    className="px-6 py-12 text-center text-gray-400 font-medium"
                  >
                    No hay categorías registradas.
                  </td>
                </tr>
              ) : (
                categorias.map((cat, index) => (
                  <tr
                    key={cat.id || index}
                    className="hover:bg-gray-50 transition-colors group"
                  >
                    <td className="px-6 py-4 text-gray-500 font-mono text-sm">
                      #{cat.id || index + 1}
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {cat.nombre}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {cat.descripcion}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Inyectado */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Crear Registro"
      >
        <FormularioCategoria
          onSuccess={handleSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
