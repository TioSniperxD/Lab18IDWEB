/**
 * 11. Crear la expresión regular para validar una contraseña fuerte Regla: mínimo 8 caracteres, 1 mayúscula, 1 minúscula, 1
número
 */
const passRegex= /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
console.log("Contraseña: Prueba1234", passRegex.test("Prueba1234"));
/**
 * 12. Crear la expresión regular para encontrar direcciones URL seguras en un texto
 */
const URLsegura=/https:\/\/\S+/
const textoURL= "Visita https://Prueba.com";
console.log("Url: https://Prueba.com", textoURL.match(URLsegura));
/**
 * 13. Crear la expresión regular para quitar etiquetas HTML <h1>Hola</h1> -> Hola
 */
const htmlTagRegex =/<[^>]*>/g;
const textoHTML = "<div>Hola <b>Mundo</b></div>";
console.log("Sin etiquetas:", textoHTML.replace(htmlTagRegex, ""));
/**
 * 14. Crear la expresión regular para dividir un texto en oraciones "Hola. Cómo estás? Bien!" -> ["Hola", " Cómo estás", " Bien"]
 */
const separarRegex = /[.?!]\s*/;
const parrafo ="Hola. Cómo estás? Bien!"
console.log("Oraciones: ", parrafo.split(separarRegex).filter(Boolean));
/**
 * 15. Crear la expresión regular para detectar formato de fecha (dd/mm/yyyy)
 */
const fechaRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/;
console.log("Fecha 31/12/2023 válida?:", fechaRegex.test("31/12/2023"));

