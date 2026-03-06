import React, { useState } from 'react'
import ServiceProducts from '../pages/services/ServiceProducts'
import {Link} from "react-router-dom"

function FormProducts() {

    const [nombreProducto,setNombreProducto]= useState("")
    const [detalleProducto,setDetalleProducto]= useState("")
    const [precioProducto,setPrecioProducto]= useState("")

  

    async function registroProducto() {

        if (!nombreProducto || !detalleProducto || !precioProducto) {
            alert("Todos los campos deben estar llenos");
            return;
        }

        // Validación para no permitir espacios en blanco
        if (!nombreProducto.trim() || nombreProducto.trim() === '') {
            alert('El nombre del producto no puede estar vacío o contener solo espacios');
            return;
        }
        if (!detalleProducto.trim() || detalleProducto.trim() === '') {
            alert('El detalle del producto no puede estar vacío o contener solo espacios');
            return;
        }

        // Validación para no permitir precios negativos
        if (parseFloat(precioProducto) < 0) {
            alert('El precio no puede ser negativo');
            return;
        }
        if (parseFloat(precioProducto) === 0) {
            alert('El precio debe ser mayor a 0');
            return;
        }
                 
        const objProducto={
            producto:nombreProducto,
            detalle:detalleProducto,
            precio:precioProducto
        }
        const productoAlmacenado = await ServiceProducts.postProductos(objProducto)
        console.log(productoAlmacenado);
            
    }
    
  return (
    <div>

     <h2>Formulario de Registro de productos</h2>

     <h4>Nombre Producto</h4>
     <input type="text" value={nombreProducto} onChange={(evento) =>setNombreProducto(evento.target.value) } />
     <h4>Detalle Producto</h4>
     <input type="text" value={detalleProducto} onChange={(evento)=> setDetalleProducto(evento.target.value)} />
     <label >Precio Producto</label>
     <input 
       type="number" 
       value={precioProducto} 
       onChange={(evento) => {
         const value = evento.target.value;
         if (value < 0) {
           alert('El precio no puede ser negativo');
           setPrecioProducto('');
         } else {
           setPrecioProducto(value);
         }
       }} 
       min="0"
     />
     
     <button onClick={registroProducto}>Guardar</button>


 



     <div>

        <Link target='_blank' to="/market">Ir al market</Link>
       
     </div>

    </div>

    

  )
}

export default FormProducts