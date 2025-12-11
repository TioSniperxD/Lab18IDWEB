/**
 * 3. Usar fetch con promesas para leer datos de una API: crear una función cargarUsuario(), consultar al API jsonplaceholder
sobre el usuario 10, convertir la respuesta a JSON y mostrar en consola el name, username y el email del usuario
 */
function cargarUsuarioPromesa(){
    fetch("https://jsonplaceholder.typicode.com/users/10")
    .then(response=> response.json())
    .then(user=> {
        console.log(`Nombre: ${user.name}, Nombre de Usuario: ${user.username}, Email: ${user.email}`)
    })
    .catch(error=> console.log("Error:",error))
}
cargarUsuarioPromesa();