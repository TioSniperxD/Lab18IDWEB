/**
 * 6. Manipular arreglos devueltos por AJAX: consultar todos los usuarios del API jsonplaceholder, mostrar en consola sólo los
nombres de los usuarios. Usa un forEach para mostrarlos. Usar fetch con async/await
 */
async function listarUsuariosAsync(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await response.json();
        users.forEach(user=>{
            console.log(`Nombre: ${user.name}`)
        });
    }
    catch(error){
        console.log("Error:",error)
    }
}
listarUsuariosAsync();
