import { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";

export const FormularioCategoria = ({ onSuccess, onCancel }) => {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    try {
      await api.post("/api/v1/categorias", {
        nombre,
        descripcion,
      });

      toast.success("Categoría creada exitosamente");

      setNombre("");
      setDescripcion("");

      if (onSuccess) onSuccess();
    } catch (error) {
      console.error(error);

      toast.error("Ocurrió un error al crear la categoría");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
      space-y-6
      "
    >
      {/* NOMBRE */}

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
          Nombre de categoría
        </label>

        <input
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Documentos"
          className="
          w-full
          border
          border-slate-300
          px-4
          py-3
          text-sm
          bg-white
          outline-none
          focus:border-blue-700
          "
        />
      </div>

      {/* DESCRIPCION */}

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
          Descripción
        </label>

        <textarea
          required
          rows="4"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          placeholder="Ej. Documentos legales, contratos, archivos importantes..."
          className="
          w-full
          border
          border-slate-300
          px-4
          py-3
          text-sm
          bg-white
          outline-none
          resize-none
          focus:border-blue-700
          "
        />
      </div>

      {/* BOTONES */}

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
          onClick={onCancel}
          className="
          px-5
          py-2.5
          border
          border-slate-300
          text-slate-600
          text-sm
          hover:bg-slate-100
          transition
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
          transition
          "
        >
          {isSubmitting ? "Guardando..." : "Guardar Categoría"}
        </button>
      </div>
    </form>
  );
};
