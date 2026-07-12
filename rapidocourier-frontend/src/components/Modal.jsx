export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      flex
      items-center
      justify-center
      bg-black/40
      "
    >

      <div
        className="
        bg-white
        border
        border-gray-300
        shadow-lg
        w-full
        max-w-lg
        mx-4
        "
      >


        {/* CABECERA */}

        <div
          className="
          px-6
          py-4
          border-b
          border-gray-200
          flex
          justify-between
          items-center
          "
        >

          <h3
            className="
            text-lg
            font-semibold
            text-gray-800
            "
          >
            {title}
          </h3>


          <button
            onClick={onClose}
            className="
            text-gray-400
            hover:text-gray-700
            text-xl
            font-bold
            transition
            "
          >
            ×
          </button>


        </div>




        {/* CONTENIDO */}

        <div
          className="
          p-6
          "
        >
          {children}
        </div>


      </div>

    </div>
  );
};