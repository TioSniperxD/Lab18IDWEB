/*
 * 4. Usar fetch con async/await para leer datos de una API: crear una función cargarUsuario(), consultar al API jsonplaceholder
sobre el usuario 10, convertir la respuesta a JSON y mostrar en consola el name, username y el email del usuario
 */
async function cargarUsuarioAsync(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users/10");
        const user = await response.json();
        console.log(`Nombre: ${user.name}, Nombre de Usuario: ${user.username}, Email: ${user.email}`)
    }
    catch(error){
        console.log("Error:",error)
    }
}
cargarUsuarioAsync();
