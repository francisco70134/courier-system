import { useState, useEffect } from "react";
import { useFetch } from "../../hooks/useFetch";
import { FaSearch, FaBoxOpen, FaUser, FaFilter } from "react-icons/fa";
import { Modal } from "../../components/Modal";
import { FormularioPaquete } from "../../components/FormularioPaquete";
import { useNavigate } from "react-router-dom";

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
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto p-6">
        {/* CABECERA */}

        <div
          className="
        flex
        justify-between
        items-center
        mb-6
        border-b
        border-gray-200
        pb-5
        "
        >
          <div>
            <h1
              className="
            text-2xl
            font-bold
            text-gray-800
            "
            >
              Rastreo de Paquetes
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Consulta y administración de envíos registrados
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
            + Nuevo Paquete
          </button>
        </div>

        {/* FILTROS */}

        <div
          className="
        bg-white
        border
        border-gray-300
        mb-6
        "
        >
          <div
            className="
          px-5
          py-3
          border-b
          border-gray-200
          font-semibold
          text-gray-700
          "
          >
            Búsqueda y filtros
          </div>

          <form
            onSubmit={handleBuscar}
            className="
          p-5
          flex
          flex-col
          lg:flex-row
          gap-4
          "
          >
            {/* BUSQUEDA */}

            <div className="relative flex-1">
              <FaSearch
                className="
              absolute
              left-3
              top-3.5
              text-gray-400
              "
              />

              <input
                type="text"
                value={terminoBusqueda}
                onChange={(e) => {
                  setTerminoBusqueda(e.target.value);
                  setFiltroEstado("");
                  setFiltroSucursal("");
                }}
                placeholder="Buscar por DNI, código o descripción..."
                className="
              w-full
              border
              border-gray-300
              pl-10
              px-4
              py-3
              text-sm
              outline-none
              focus:border-blue-600
              "
              />
            </div>

            {/* SUCURSAL */}

            <select
              value={filtroSucursal}
              onChange={(e) => {
                setFiltroSucursal(e.target.value);
                setTerminoBusqueda("");
              }}
              className="
            border
            border-gray-300
            px-4
            py-3
            text-sm
            bg-white
            min-w-[190px]
            "
            >
              <option value="">Todas las sucursales</option>

              <option value="Lima">Lima</option>

              <option value="Arequipa">Arequipa</option>

              <option value="Cusco">Cusco</option>

              <option value="Trujillo">Trujillo</option>
            </select>

            {/* ESTADO */}

            <select
              value={filtroEstado}
              onChange={(e) => {
                setFiltroEstado(e.target.value);
                setTerminoBusqueda("");
              }}
              className="
            border
            border-gray-300
            px-4
            py-3
            text-sm
            bg-white
            min-w-[190px]
            "
            >
              <option value="">Todos los estados</option>

              <option value="REGISTRADO">Registrado</option>

              <option value="EN_TRANSITO">En tránsito</option>

              <option value="EN_SUCURSAL_DESTINO">En sucursal destino</option>

              <option value="ENTREGADO">Entregado</option>
            </select>

            <div className="flex gap-2">
              {(terminoBusqueda || filtroEstado || filtroSucursal) && (
                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="
                px-5
                py-3
                text-sm
                border
                border-gray-300
                text-gray-600
                hover:bg-gray-100
                "
                >
                  Limpiar
                </button>
              )}

              <button
                disabled={loading}
                className="
              px-6
              py-3
              bg-slate-800
              text-white
              text-sm
              font-semibold
              hover:bg-slate-900
              "
              >
                {loading ? "Consultando..." : "Buscar"}
              </button>
            </div>
          </form>
        </div>

        {/* ERROR */}

        {error && (
          <div
            className="
          border
          border-red-300
          bg-red-50
          text-red-700
          p-4
          mb-5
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
        border-gray-300
        overflow-hidden
        "
        >
          <table
            className="
          w-full
          text-left
          "
          >
            <thead>
              <tr
                className="
              bg-gray-100
              border-b
              border-gray-300
              text-xs
              uppercase
              text-gray-500
              "
              >
                <th className="px-6 py-4">Código</th>

                <th className="px-6 py-4">Descripción</th>

                <th className="px-6 py-4">Ruta</th>

                <th className="px-6 py-4">Personas</th>

                <th className="px-6 py-4">Estado</th>
              </tr>
            </thead>

            <tbody
              className="
            divide-y
            divide-gray-200
            "
            >
              {loading && !paquetes ? (
                <tr>
                  <td
                    colSpan="5"
                    className="
            text-center
            py-12
            text-gray-400
            "
                  >
                    Cargando información...
                  </td>
                </tr>
              ) : !paquetes || paquetes.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="
          text-center
          py-16
          text-gray-400
          "
                  >
                    <FaBoxOpen
                      className="
            mx-auto
            text-3xl
            mb-3
            "
                    />
                    No existen paquetes registrados
                  </td>
                </tr>
              ) : (
                paquetes.map((paquete) => (
                  <tr
                    key={paquete.id}
                    onClick={() =>
                      navigate(`/dashboard/paquetes/${paquete.id}`)
                    }
                    className="
          hover:bg-gray-50
          cursor-pointer
          "
                  >
                    <td
                      className="
            px-6
            py-4
            font-mono
            text-sm
            text-blue-700
            font-bold
            "
                    >
                      {paquete.id}
                    </td>

                    <td
                      className="
            px-6
            py-4
            text-sm
            text-gray-700
            "
                    >
                      <div className="font-semibold">{paquete.descripcion}</div>

                      <div className="text-xs text-gray-500 mt-1">
                        {paquete.pesoKg} Kg | S/ {paquete.valorDeclarado}
                      </div>
                    </td>

                    <td
                      className="
            px-6
            py-4
            text-sm
            text-gray-700
            "
                    >
                      <div>
                        <span className="text-gray-400">Origen:</span>{" "}
                        {paquete.sucursalOrigen}
                      </div>

                      <div>
                        <span className="text-gray-400">Destino:</span>{" "}
                        {paquete.sucursalDestino}
                      </div>
                    </td>

                    <td
                      className="
            px-6
            py-4
            text-sm
            "
                    >
                      <div>
                        Remitente:
                        <b className="ml-2">{paquete.dniRemitente}</b>
                      </div>

                      <div>
                        Destinatario:
                        <b className="ml-2">{paquete.dniDestinatario}</b>
                      </div>
                    </td>

                    <td
                      className="
            px-6
            py-4
            "
                    >
                      <span
                        className={`
              text-xs
              font-bold
              uppercase

              ${
                paquete.estado === "ENTREGADO"
                  ? "text-green-700"
                  : paquete.estado === "EN_TRANSITO"
                    ? "text-blue-700"
                    : paquete.estado === "EN_SUCURSAL_DESTINO"
                      ? "text-purple-700"
                      : "text-yellow-700"
              }
              `}
                      >
                        {paquete.estado.replaceAll("_", " ")}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
    </div>
  );
};
