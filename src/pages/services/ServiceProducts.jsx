//GET USUARIOS funcion que consulta al endpoint a traves de un fetch,conuslta al API al Endpoint


async function getProductos() {

    try {

        const respuestaServidor = await fetch("http://localhost:3000/productos")
      
        
        const datosProductos= await respuestaServidor.json();
   
        
        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al obtener los productos", error);
    }


}





//POST USUARIOS AQUI SE VA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postProductos(producto){

       try {

        const respuesta = await fetch("http://localhost:3000/productos",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(producto)

        })

        const datosProducto= await respuesta.json();

        return datosProducto;
        
    } catch (error) {
        
        console.error("Error al obtener los producto", error);
    }



}




//PUT


async function putUsuarios(usuario,id){

       try {

        const respuesta = await fetch("http://localhost:3001/usuarios/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(usuario)

        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteUsuarios(id){

       try {

        const respuesta = await fetch("http://localhost:3001/usuarios/"+id,{
            method:"DELETE",
        })

        const datosUsuarios= await respuesta.json();

        return datosUsuarios;
        
    } catch (error) {
        
        console.error("Error al Eliminar el registro", error);
    }
}




export default {postProductos,getProductos,putUsuarios,deleteUsuarios}



