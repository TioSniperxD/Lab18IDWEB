/**
 * 5. Manipular arreglos devueltos por AJAX: consultar todos los usuarios del API jsonplaceholder, mostrar en consola sólo los
nombres de los usuarios. Usa un forEach para mostrarlos. Usar fetch con promesas
*/
function listarUsuariosPromesa(){
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(users => {
        users.forEach(user=>{
            console.log(`Nombre: ${user.name}`)
        });
    });
}
listarUsuariosPromesa();
