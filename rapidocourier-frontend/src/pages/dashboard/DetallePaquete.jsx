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

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      {/* Botón de retroceso */}
      <button
        onClick={() => navigate("/dashboard/paquetes")}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition-colors font-medium"
      >
        <FaArrowLeft /> Volver a la lista
      </button>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-[2] space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-100">
              <div>
                <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                  {paquete.id}
                </h1>
                <p className="text-gray-500 font-medium">
                  {paquete.descripcion}
                </p>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-bold tracking-wide ${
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
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                  Ruta
                </p>
                <div className="flex items-center gap-2 text-gray-800 font-medium">
                  <FaMapMarkerAlt className="text-red-500" />{" "}
                  {paquete.sucursalOrigen} ➔ {paquete.sucursalDestino}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                  Detalles de Envío
                </p>
                <div className="flex items-center gap-2 text-gray-800 font-medium">
                  <FaBox className="text-amber-500" /> {paquete.pesoKg} Kg —
                  Valor: S/ {paquete.valorDeclarado}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                  Remitente
                </p>
                <div className="flex items-center gap-2 text-gray-800 font-medium">
                  <FaUser className="text-blue-500" /> DNI:{" "}
                  {paquete.dniRemitente}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">
                  Destinatario
                </p>
                <div className="flex items-center gap-2 text-gray-800 font-medium">
                  <FaUser className="text-purple-500" /> DNI:{" "}
                  {paquete.dniDestinatario}
                </div>
              </div>
            </div>
          </div>

          {paquete.estado !== "ENTREGADO" && (
            <div className="bg-slate-800 p-6 rounded-2xl shadow-sm text-white">
              <h3 className="text-lg font-bold mb-4">
                Actualizar Estado de Envío
              </h3>
              <div className="flex flex-wrap gap-3">
                {paquete.estado === "REGISTRADO" && (
                  <button
                    onClick={() => cambiarEstado("EN_TRANSITO")}
                    disabled={isUpdating}
                    className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 px-5 py-2.5 rounded-lg font-semibold transition-colors disabled:opacity-50"
                  >
                    <FaTruck /> Marcar En Tránsito
                  </button>
                )}
                {paquete.estado === "EN_TRANSITO" && (
                  <button
                    onClick={() => cambiarEstado("EN_SUCURSAL_DESTINO")}
                    disabled={isUpdating}
                    className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 px-5 py-2.5 rounded-lg font-semibold transition-colors disabled:opacity-50"
                  >
                    <FaMapMarkerAlt /> Llegó a Destino
                  </button>
                )}
                {paquete.estado === "EN_SUCURSAL_DESTINO" && (
                  <button
                    onClick={() => cambiarEstado("ENTREGADO")}
                    disabled={isUpdating}
                    className="flex items-center gap-2 bg-green-500 hover:bg-green-600 px-5 py-2.5 rounded-lg font-semibold transition-colors disabled:opacity-50"
                  >
                    <FaCheckCircle /> Marcar Entregado
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-6 border-b border-gray-100 pb-2">
            Historial de Movimientos
          </h3>

          <div className="relative border-l-2 border-gray-100 ml-3 space-y-8">
            {historial.map((evento, index) => (
              <div key={evento.id || index} className="relative pl-6">
                {/* Punto en la línea */}
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-500"></div>

                <h4 className="font-bold text-gray-800 text-sm">
                  {evento.estado}
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  Registrado por: {evento.usuario}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(evento.fechaHora).toLocaleString("es-PE", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
            ))}

            {historial.length === 0 && (
              <p className="text-sm text-gray-500 pl-4">
                No hay historial registrado.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
