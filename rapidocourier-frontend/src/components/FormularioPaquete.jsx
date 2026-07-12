import { useState } from "react";
import api from "../services/api";
import toast from "react-hot-toast";
import { FaSearch } from "react-icons/fa";


const Label = ({ children }) => (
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
    {children}
  </label>
);


const Input = ({ className = "", ...props }) => (
  <input
    {...props}
    className={`
      w-full
      border
      border-gray-300
      px-4
      py-3
      text-sm
      bg-white
      outline-none
      focus:border-blue-600
      ${className}
    `}
  />
);


const Select = ({ children, className = "", ...props }) => (
  <select
    {...props}
    className={`
      w-full
      border
      border-gray-300
      px-4
      py-3
      text-sm
      bg-white
      outline-none
      focus:border-blue-600
      ${className}
    `}
  >
    {children}
  </select>
);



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
    remitente:false,
    destinatario:false,
  });



  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });


    if(e.target.name==="dniRemitente"){
      setNombres(prev=>({
        ...prev,
        remitente:null
      }));
    }


    if(e.target.name==="dniDestinatario"){
      setNombres(prev=>({
        ...prev,
        destinatario:null
      }));
    }

  };





  const verificarDni = async(tipo,dni)=>{


    if(dni.length!==8){

      toast.error("El DNI debe tener 8 dígitos");
      return;

    }



    setVerificando(prev=>({
      ...prev,
      [tipo]:true
    }));


    try{


      const response = await api.get(
        `/api/v1/clientes/dni/${dni}`
      );


      const cliente =
      response.data?.data ||
      response.data;


      const nombre =
      cliente.nombre ||
      cliente.email ||
      "Cliente verificado";



      setNombres(prev=>({
        ...prev,
        [tipo]:nombre
      }));


      toast.success(
        `${tipo==="remitente"
        ?"Remitente"
        :"Destinatario"} encontrado`
      );



    }catch(error){


      console.error(error);


      setNombres(prev=>({
        ...prev,
        [tipo]:"NO_REGISTRADO"
      }));


      toast.error(
        "Cliente no encontrado. Debe registrarlo primero."
      );


    }finally{


      setVerificando(prev=>({
        ...prev,
        [tipo]:false
      }));

    }


  };






  const handleSubmit = async(e)=>{

    e.preventDefault();


    if(
      !nombres.remitente ||
      !nombres.destinatario ||
      nombres.remitente==="NO_REGISTRADO" ||
      nombres.destinatario==="NO_REGISTRADO"
    ){

      toast.error(
        "Verifique ambos DNIs antes de continuar"
      );

      return;

    }



    setIsSubmitting(true);


    try{


      const payload={
        ...formData,
        pesoKg:parseFloat(formData.pesoKg),
        valorDeclarado:parseFloat(formData.valorDeclarado)
      };



      await api.post(
        "/api/v1/paquetes",
        payload
      );


      toast.success(
        "Paquete registrado correctamente"
      );


      onSuccess && onSuccess();



    }catch(error){

      console.error(error);

      toast.error(
        "Error al registrar el paquete"
      );


    }finally{

      setIsSubmitting(false);

    }


  };






return (

<form
onSubmit={handleSubmit}
className="space-y-6"
>



{/* DESCRIPCION */}

<div>

<Label>
Descripción del paquete
</Label>


<Input
type="text"
name="descripcion"
required
value={formData.descripcion}
onChange={handleChange}
placeholder="Ej. Laptop Lenovo ThinkPad"
/>


</div>





<div
className="
grid
grid-cols-1
md:grid-cols-2
gap-5
"
>


<div>

<Label>
Peso (Kg)
</Label>


<Input
type="number"
step="0.1"
name="pesoKg"
required
value={formData.pesoKg}
onChange={handleChange}
/>

</div>





<div>

<Label>
Valor declarado (S/)
</Label>


<Input
type="number"
step="0.1"
name="valorDeclarado"
required
value={formData.valorDeclarado}
onChange={handleChange}
/>

</div>





<div>

<Label>
Sucursal origen
</Label>


<Select
name="sucursalOrigen"
required
value={formData.sucursalOrigen}
onChange={handleChange}
>


<option value="">
Seleccione...
</option>

<option value="Lima">
Lima
</option>

<option value="Arequipa">
Arequipa
</option>

<option value="Cusco">
Cusco
</option>

<option value="Trujillo">
Trujillo
</option>


</Select>


</div>






<div>

<Label>
Sucursal destino
</Label>


<Select
name="sucursalDestino"
required
value={formData.sucursalDestino}
onChange={handleChange}
>


<option value="">
Seleccione...
</option>

<option value="Lima">
Lima
</option>

<option value="Arequipa">
Arequipa
</option>

<option value="Cusco">
Cusco
</option>

<option value="Trujillo">
Trujillo
</option>


</Select>


</div>






{/* DNI REMITENTE */}


<div>


<Label>
DNI Remitente
</Label>


<div className="flex gap-2">


<Input
type="text"
name="dniRemitente"
maxLength="8"
required
value={formData.dniRemitente}
onChange={handleChange}
placeholder="8 dígitos"
/>



<button
type="button"
disabled={verificando.remitente}
onClick={()=>
verificarDni(
"remitente",
formData.dniRemitente
)
}
className="
w-12
border
border-gray-300
bg-gray-100
hover:bg-gray-200
flex
items-center
justify-center
"
>

<FaSearch/>

</button>


</div>



{
nombres.remitente &&
nombres.remitente!=="NO_REGISTRADO"
&&

<p
className="
text-xs
text-green-700
mt-2
font-semibold
"
>
✓ {nombres.remitente}
</p>
}



{
nombres.remitente==="NO_REGISTRADO"
&&

<p
className="
text-xs
text-red-700
mt-2
font-semibold
"
>
DNI no registrado
</p>
}



</div>







{/* DNI DESTINATARIO */}


<div>


<Label>
DNI Destinatario
</Label>


<div className="flex gap-2">


<Input
type="text"
name="dniDestinatario"
maxLength="8"
required
value={formData.dniDestinatario}
onChange={handleChange}
placeholder="8 dígitos"
/>



<button
type="button"
disabled={verificando.destinatario}
onClick={()=>
verificarDni(
"destinatario",
formData.dniDestinatario
)
}
className="
w-12
border
border-gray-300
bg-gray-100
hover:bg-gray-200
flex
items-center
justify-center
"
>

<FaSearch/>

</button>


</div>



{
nombres.destinatario &&
nombres.destinatario!=="NO_REGISTRADO"
&&

<p
className="
text-xs
text-green-700
mt-2
font-semibold
"
>
✓ {nombres.destinatario}
</p>
}



{
nombres.destinatario==="NO_REGISTRADO"
&&

<p
className="
text-xs
text-red-700
mt-2
font-semibold
"
>
DNI no registrado
</p>
}



</div>




</div>







{/* BOTONES */}

<div
className="
flex
justify-end
gap-3
border-t
border-gray-200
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
border-gray-300
text-gray-600
text-sm
hover:bg-gray-100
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
{
isSubmitting
?
"Registrando..."
:
"Registrar Paquete"
}
</button>



</div>



</form>

);


};