import { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";
import { FaSearch, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export const FormularioPaquete = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    descripcion: "",
    pesoKg: "",
    valorDeclarado: "",
    sucursalOrigen: "",
    sucursalDestino: "",
    dniRemitente: "",
    dniDestinatario: "",
  });

  const [nombres, setNombres] = useState({
    remitente: null,
    destinatario: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificando, setVerificando] = useState({
    remitente: false,
    destinatario: false,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    if (e.target.name === "dniRemitente")
      setNombres((prev) => ({ ...prev, remitente: null }));
    if (e.target.name === "dniDestinatario")
      setNombres((prev) => ({ ...prev, destinatario: null }));
  };

  const verificarDni = async (tipo, dni) => {
    if (dni.length !== 8) {
      toast.error("El DNI debe tener 8 dígitos");
      return;
    }

    setVerificando((prev) => ({ ...prev, [tipo]: true }));

    try {
      const response = await api.get(`/api/v1/clientes/dni/${dni}`);
      const cliente = response.data?.data || response.data;

      const nombreEncontrado =
        cliente.nombre || cliente.email || "Cliente Verificado";

      setNombres((prev) => ({ ...prev, [tipo]: nombreEncontrado }));
      toast.success(
        `${tipo === "remitente" ? "Remitente" : "Destinatario"} encontrado`,
      );
    } catch (error) {
      console.error(error);
      setNombres((prev) => ({ ...prev, [tipo]: "NO_REGISTRADO" }));
      toast.error("Cliente no encontrado. Debe registrarlo primero.");
    } finally {
      setVerificando((prev) => ({ ...prev, [tipo]: false }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      nombres.remitente === "NO_REGISTRADO" ||
      nombres.destinatario === "NO_REGISTRADO" ||
      !nombres.remitente ||
      !nombres.destinatario
    ) {
      toast.error(
        "Verifique que ambos DNIs estén registrados antes de continuar.",
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        pesoKg: parseFloat(formData.pesoKg),
        valorDeclarado: parseFloat(formData.valorDeclarado),
      };

      await api.post("/api/v1/paquetes", payload);
      toast.success("¡Paquete registrado con éxito!");
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);
      toast.error("Ocurrió un error al registrar el paquete en el servidor.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="col-span-2">
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Descripción del Paquete
        </label>
        <input
          type="text"
          name="descripcion"
          required
          value={formData.descripcion}
          onChange={handleChange}
          className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Ej. Laptop Lenovo ThinkPad"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Peso (Kg)
          </label>
          <input
            type="number"
            step="0.1"
            name="pesoKg"
            required
            value={formData.pesoKg}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Valor Declarado (S/)
          </label>
          <input
            type="number"
            step="0.1"
            name="valorDeclarado"
            required
            value={formData.valorDeclarado}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Origen
          </label>
          <select
            name="sucursalOrigen"
            required
            value={formData.sucursalOrigen}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Seleccione...</option>
            <option value="Lima">Lima</option>
            <option value="Arequipa">Arequipa</option>
            <option value="Cusco">Cusco</option>
            <option value="Trujillo">Trujillo</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Destino
          </label>
          <select
            name="sucursalDestino"
            required
            value={formData.sucursalDestino}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Seleccione...</option>
            <option value="Lima">Lima</option>
            <option value="Arequipa">Arequipa</option>
            <option value="Cusco">Cusco</option>
            <option value="Trujillo">Trujillo</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            DNI Remitente
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              name="dniRemitente"
              required
              maxLength="8"
              value={formData.dniRemitente}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="8 dígitos"
            />
            <button
              type="button"
              onClick={() => verificarDni("remitente", formData.dniRemitente)}
              disabled={verificando.remitente}
              className="bg-slate-800 text-white px-4 rounded-lg hover:bg-slate-900 transition-colors flex items-center justify-center"
            >
              <FaSearch />
            </button>
          </div>
          {nombres.remitente && nombres.remitente !== "NO_REGISTRADO" && (
            <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
              <FaCheckCircle /> {nombres.remitente}
            </p>
          )}
          {nombres.remitente === "NO_REGISTRADO" && (
            <p className="text-xs text-red-600 font-medium mt-1 flex items-center gap-1">
              <FaTimesCircle /> DNI no registrado
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            DNI Destinatario
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              name="dniDestinatario"
              required
              maxLength="8"
              value={formData.dniDestinatario}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="8 dígitos"
            />
            <button
              type="button"
              onClick={() =>
                verificarDni("destinatario", formData.dniDestinatario)
              }
              disabled={verificando.destinatario}
              className="bg-slate-800 text-white px-4 rounded-lg hover:bg-slate-900 transition-colors flex items-center justify-center"
            >
              <FaSearch />
            </button>
          </div>

          {nombres.destinatario && nombres.destinatario !== "NO_REGISTRADO" && (
            <p className="text-xs text-green-600 font-medium mt-1 flex items-center gap-1">
              <FaCheckCircle /> {nombres.destinatario}
            </p>
          )}
          {nombres.destinatario === "NO_REGISTRADO" && (
            <p className="text-xs text-red-600 font-medium mt-1 flex items-center gap-1">
              <FaTimesCircle /> DNI no registrado
            </p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:opacity-50"
        >
          {isSubmitting ? "Registrando..." : "Registrar Paquete"}
        </button>
      </div>
    </form>
  );
};
