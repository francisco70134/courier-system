import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  FaArrowLeft,
  FaBox,
  FaMapMarkerAlt,
  FaTruck,
  FaCheckCircle,
  FaUser,
} from "react-icons/fa";

export const DetallePaquete = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [paquete, setPaquete] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  const cargarDatos = useCallback(async () => {
    try {
      setLoading(true);

      const [resPaquete, resHistorial] = await Promise.all([
        api.get(`/api/v1/paquetes/${id}`),
        api.get(`/api/v1/paquetes/${id}/historial`),
      ]);

      setPaquete(resPaquete.data?.data || resPaquete.data);
      setHistorial(resHistorial.data?.data || resHistorial.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Error al cargar la información del paquete");
      navigate("/dashboard/paquetes");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const cambiarEstado = async (nuevoEstado) => {
    setIsUpdating(true);
    try {
      await api.patch(`/api/v1/paquetes/${id}/estado`, {
        nuevoEstado: nuevoEstado,
        usuario: "Admin",
      });
      toast.success("¡Estado actualizado correctamente!");
      cargarDatos();
    } catch (error) {
      console.error(error);
      toast.error("No se pudo cambiar el estado");
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center py-20 text-blue-600 font-bold">
        Cargando detalles...
      </div>
    );
  if (!paquete) return null;

  const InfoItem = ({ icon, title, value }) => (
    <div className="flex gap-4">
      <div
        className="
    w-10
    h-10
    bg-slate-800
    text-white
    rounded
    flex
    items-center
    justify-center
    "
      >
        {icon}
      </div>

      <div>
        <p
          className="
      text-xs 
      uppercase 
      tracking-wide 
      text-slate-400
      font-bold
      "
        >
          {title}
        </p>

        <div
          className="
      text-sm
      text-slate-700
      mt-1
      "
        >
          {value}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen  p-6">
      <div className="max-w-7xl mx-auto">
        {/* REGRESAR */}
        <button
          onClick={() => navigate("/dashboard/paquetes")}
          className="
        flex items-center gap-2
        text-sm
        font-semibold
        text-gray-600
        hover:text-blue-700
        mb-5
        transition
        "
        >
          <FaArrowLeft />
          Regresar a paquetes
        </button>

        <div
          className="
        bg-white
        border
        border-gray-300
        shadow-sm
        overflow-hidden
        "
        >
          {/* CABECERA */}
          <div
            className="
          px-8
          py-5
          border-b
          border-gray-200
          flex
          justify-between
          items-center
          "
          >
            <div>
              <p
                className="
              text-xs
              uppercase
              tracking-wide
              text-gray-400
              font-semibold
              "
              >
                Código de paquete
              </p>

              <h1
                className="
              text-2xl
              font-bold
              text-gray-800
              mt-1
              "
              >
                {paquete.id}
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                {paquete.descripcion}
              </p>
            </div>

            <div
              className={`
          px-5 py-3
          rounded-md
          font-bold
          text-sm
          border
          ${
            paquete.estado === "ENTREGADO"
              ? "bg-green-700 border-green-500 text-white"
              : paquete.estado === "EN_TRANSITO"
                ? "bg-blue-700 border-blue-500 text-white"
                : paquete.estado === "EN_SUCURSAL_DESTINO"
                  ? "bg-purple-700 border-purple-500 text-white"
                  : "bg-yellow-700 border-yellow-500 text-white"
          }
          `}
            >
              {paquete.estado.replaceAll("_", " ")}
            </div>
          </div>

          <div className="p-8 grid lg:grid-cols-3 gap-8">
            {/* INFORMACION */}

            <div className="lg:col-span-2 space-y-6">
              <section
                className="
              border
              border-gray-300
              bg-white
              "
              >
                <header
                  className="
                px-5
                py-3
                border-b
                border-gray-200
                font-semibold
                text-gray-700
                "
                >
                  Información del envío
                </header>

                <div
                  className="
                grid
                md:grid-cols-2
                gap-8
                p-6
                "
                >
                  <InfoItem
                    icon={<FaMapMarkerAlt />}
                    title="Ruta"
                    value={`${paquete.sucursalOrigen} → ${paquete.sucursalDestino}`}
                  />

                  <InfoItem
                    icon={<FaBox />}
                    title="Carga"
                    value={`${paquete.pesoKg} Kg | Valor S/ ${paquete.valorDeclarado}`}
                  />

                  <InfoItem
                    icon={<FaUser />}
                    title="Remitente"
                    value={
                      <>
                        <span className="font-semibold">
                          {paquete.nombreRemitente}
                        </span>
                        <br />
                        DNI: {paquete.dniRemitente}
                      </>
                    }
                  />

                  <InfoItem
                    icon={<FaUser />}
                    title="Destinatario"
                    value={
                      <>
                        <span className="font-semibold">
                          {paquete.nombreDestinatario}
                        </span>
                        <br />
                        DNI: {paquete.dniDestinatario}
                      </>
                    }
                  />
                </div>
              </section>

              {/* ACTUALIZAR ESTADO */}

              {paquete.estado !== "ENTREGADO" && (
                <section
                  className="
                border
                border-gray-300
                bg-white
                "
                >
                  <header
                    className="
                  px-5
                  py-3
                  border-b
                  border-gray-200
                  font-semibold
                  text-gray-700
                  "
                  >
                    Control operativo
                  </header>

                  <div
                    className="
                  p-6
                  grid
                  md:grid-cols-2
                  gap-6
                  "
                  >
                    <div>
                      <label
                        className="
                      block
                      text-xs
                      uppercase
                      font-bold
                      text-gray-500
                      mb-2
                      "
                      >
                        Estado actual
                      </label>

                      <div
                        className="
                      border
                      border-gray-300
                      bg-gray-50
                      px-4
                      py-3
                      text-sm
                      font-semibold
                      text-gray-700
                      "
                      >
                        {paquete.estado.replaceAll("_", " ")}
                      </div>
                    </div>

                    <div>
                      <label
                        className="
                      block
                      text-xs
                      uppercase
                      font-bold
                      text-gray-500
                      mb-2
                      "
                      >
                        Nuevo estado
                      </label>

                      <select
                        disabled={isUpdating}
                        defaultValue=""
                        onChange={(e) => {
                          if (e.target.value) cambiarEstado(e.target.value);
                        }}
                        className="
                      w-full
                      border
                      border-gray-300
                      px-4
                      py-3
                      text-sm
                      bg-white
                      outline-none
                      focus:border-blue-600
                      "
                      >
                        <option value="">Seleccionar estado</option>

                        {paquete.estado === "REGISTRADO" && (
                          <option value="EN_TRANSITO">En tránsito</option>
                        )}

                        {paquete.estado === "EN_TRANSITO" && (
                          <option value="EN_SUCURSAL_DESTINO">
                            En sucursal destino
                          </option>
                        )}

                        {paquete.estado === "EN_SUCURSAL_DESTINO" && (
                          <option value="ENTREGADO">Entregado</option>
                        )}
                      </select>
                    </div>
                  </div>
                </section>
              )}
            </div>

            {/* HISTORIAL */}

            <aside
              className="
            border
            border-gray-300
            bg-white
            "
            >
              <header
                className="
              px-5
              py-3
              border-b
              border-gray-200
              font-semibold
              text-gray-700
              "
              >
                Historial del paquete
              </header>

              <div className="p-6">
                <div
                  className="
                border-l
                border-gray-300
                space-y-8
                "
                >
                  {historial.map((evento, index) => (
                    <div
                      key={evento.id || index}
                      className="
                      relative
                      pl-6
                      "
                    >
                      <div
                        className="
                        absolute
                        -left-[5px]
                        top-1
                        w-2.5
                        h-2.5
                        rounded-full
                        bg-blue-700
                        "
                      />

                      <p
                        className="
                        text-sm
                        font-semibold
                        text-gray-800
                        "
                      >
                        {evento.estado}
                      </p>

                      <p
                        className="
                        text-xs
                        text-gray-500
                        mt-1
                        "
                      >
                        Usuario: {evento.usuario}
                      </p>

                      <p
                        className="
                        text-xs
                        text-gray-400
                        mt-1
                        "
                      >
                        {evento.fechaCambio
                          ? new Date(evento.fechaCambio).toLocaleString("es-PE")
                          : "-"}
                      </p>
                    </div>
                  ))}

                  {historial.length === 0 && (
                    <p className="text-sm text-gray-500">
                      Sin movimientos registrados
                    </p>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};
