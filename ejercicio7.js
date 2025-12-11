/**
 * 7. Actualizar el DOM usando datos obtenidos por AJAX: crear un botón en HTML que diga: "Cargar usuario", cuando el usuario
haga click en el botón obtener los datos del usuario 2, mostrar en el HTML nombre, email, ciudad (address.city). Usar fetch
con promesas
 */
const boton = document.getElementById("cargarUsuarioBtn");
const nombreElemento = document.getElementById("nombre");

boton.addEventListener("click",()=>{
    fetch("https://jsonplaceholder.typicode.com/users/2")
    .then(response => response.json())
    .then(user => {
        nombreElemento.innerHTML = `Nombre: ${user.name}, Email: ${user.email}, Ciudad: ${user.address.city}`;
    })
    .catch(error => console.log("Error:",error));
})

