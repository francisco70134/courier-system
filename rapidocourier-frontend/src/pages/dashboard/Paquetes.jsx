import { useState, useEffect } from "react";
import { useFetch } from "../../hooks/useFetch";
import { FaSearch, FaBoxOpen, FaUser, FaFilter } from "react-icons/fa";
import { Modal } from "../../components/Modal";
import { FormularioPaquete } from "../../components/FormularioPaquete";
import { useNavigate } from 'react-router-dom';

export const Paquetes = () => {
  const navigate = useNavigate();
  const [terminoBusqueda, setTerminoBusqueda] = useState("");
  const [filtroSucursal, setFiltroSucursal] = useState("");
  const [filtroEstado, setFiltroEstado] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const { data: paquetes, loading, error, execute } = useFetch();

  useEffect(() => {
    execute("get", "/api/v1/paquetes/busqueda?texto=RC-");
  }, [execute]);

  const handleBuscar = async (e) => {
    e.preventDefault();

    if (filtroSucursal || filtroEstado) {
      const params = new URLSearchParams();
      if (filtroSucursal) params.append("sucursal", filtroSucursal);
      if (filtroEstado) params.append("estado", filtroEstado);

      await execute("get", `/api/v1/paquetes/filtro?${params.toString()}`);

      setTerminoBusqueda("");
    } else if (terminoBusqueda.trim()) {
      await execute(
        "get",
        `/api/v1/paquetes/busqueda?texto=${terminoBusqueda}`,
      );
    } else {
      await execute("get", "/api/v1/paquetes/busqueda?texto=RC-");
    }
  };

  const handleSuccess = async () => {
    setIsModalOpen(false);
    setTerminoBusqueda("");
    setFiltroEstado("");
    setFiltroSucursal("");
    await execute("get", "/api/v1/paquetes/busqueda?texto=RC-");
  };

  const limpiarFiltros = async () => {
    setTerminoBusqueda("");
    setFiltroEstado("");
    setFiltroSucursal("");
    await execute("get", "/api/v1/paquetes/busqueda?texto=RC-");
  };

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Rastreo de Paquetes
          </h1>
          <p className="text-gray-500 mt-1">
            Busca o filtra los envíos del sistema
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white font-semibold py-2.5 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-all"
        >
          + Nuevo Paquete
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-200 mb-6">
        <form
          onSubmit={handleBuscar}
          className="flex flex-col lg:flex-row gap-3"
        >
          {/* Barra de Texto */}
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
              <FaSearch />
            </div>
            <input
              type="text"
              value={terminoBusqueda}
              onChange={(e) => {
                setTerminoBusqueda(e.target.value);
                setFiltroEstado("");
                setFiltroSucursal("");
              }}
              placeholder="DNI, ID o descripción..."
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-48">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <FaFilter size={12} />
              </div>
              <select
                value={filtroSucursal}
                onChange={(e) => {
                  setFiltroSucursal(e.target.value);
                  setTerminoBusqueda("");
                }}
                className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Todas las Sucursales</option>
                <option value="Lima">Lima</option>
                <option value="Arequipa">Arequipa</option>
                <option value="Cusco">Cusco</option>
                <option value="Trujillo">Trujillo</option>
              </select>
            </div>

            <div className="relative w-full sm:w-48">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                <FaFilter size={12} />
              </div>
              <select
                value={filtroEstado}
                onChange={(e) => {
                  setFiltroEstado(e.target.value);
                  setTerminoBusqueda("");
                }}
                className="w-full pl-8 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all appearance-none cursor-pointer"
              >
                <option value="">Todos los Estados</option>
                <option value="REGISTRADO">Registrado</option>
                <option value="EN_TRANSITO">En Tránsito</option>
                <option value="EN_SUCURSAL_DESTINO">En Destino</option>
                <option value="ENTREGADO">Entregado</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            {(terminoBusqueda || filtroEstado || filtroSucursal) && (
              <button
                type="button"
                onClick={limpiarFiltros}
                className="px-4 py-3 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors font-medium"
              >
                Limpiar
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-900 transition-colors disabled:opacity-70 whitespace-nowrap"
            >
              {loading ? "Cargando..." : "Buscar"}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-center font-medium">
          {error}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 text-xs uppercase tracking-widest font-semibold">
                <th className="px-6 py-4">Tracking ID</th>
                <th className="px-6 py-4">Descripción</th>
                <th className="px-6 py-4">Ruta</th>
                <th className="px-6 py-4">Involucrados (DNI)</th>
                <th className="px-6 py-4">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading && !paquetes ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-12 text-center text-gray-400"
                  >
                    Cargando paquetes...
                  </td>
                </tr>
              ) : !paquetes || paquetes.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-16 text-center text-gray-400"
                  >
                    <FaBoxOpen className="mx-auto text-4xl mb-3 opacity-50" />
                    <p>No se encontraron paquetes con esos filtros.</p>
                  </td>
                </tr>
              ) : (
                paquetes.map((paquete) => (
                 <tr 
                    key={paquete.id} 
                    onClick={() => navigate(`/dashboard/paquetes/${paquete.id}`)}
                    className="hover:bg-blue-50 transition-colors group cursor-pointer"
                >
                    <td className="px-6 py-4 font-mono text-sm text-blue-600 font-bold">
                      {paquete.id}
                    </td>
                    <td className="px-6 py-4 text-gray-800 font-medium">
                      {paquete.descripcion} <br />
                      <span className="text-xs text-gray-500 font-normal">
                        {paquete.pesoKg} Kg • S/ {paquete.valorDeclarado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm font-medium">
                      <span className="text-slate-400">De:</span>{" "}
                      {paquete.sucursalOrigen} <br />
                      <span className="text-slate-400">A:</span>{" "}
                      {paquete.sucursalDestino}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <FaUser className="text-slate-400 text-xs" />
                        <span className="text-xs font-bold text-gray-400 w-8">
                          REM:
                        </span>{" "}
                        {paquete.dniRemitente}
                      </div>
                      <div className="flex items-center gap-2">
                        <FaUser className="text-slate-400 text-xs" />
                        <span className="text-xs font-bold text-gray-400 w-8">
                          DES:
                        </span>{" "}
                        {paquete.dniDestinatario}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide ${
                          paquete.estado === "ENTREGADO"
                            ? "bg-green-100 text-green-700"
                            : paquete.estado === "EN_TRANSITO"
                              ? "bg-blue-100 text-blue-700"
                              : paquete.estado === "EN_SUCURSAL_DESTINO"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {paquete.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Registrar Envío"
      >
        <FormularioPaquete
          onSuccess={handleSuccess}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
