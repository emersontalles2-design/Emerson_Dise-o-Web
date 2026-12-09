// Seleccionamos el elemento HTML con id "gloton" y lo guardamos en una constante
const GLOTON = document.getElementById('gloton')
// Seleccionamos el elemento HTML con id "points" y lo guardamos en una constante
const POINTS = document.getElementById('points')
// Seleccionamos el botón para subir de nivel y lo guardamos en una constante
const SUBIR_NIVEL = document.getElementById('btn-subir-nivel')
// Ocultamos el botón de subir nivel al cargar la página
SUBIR_NIVEL.style.display = 'none'
// Creamos una variable para llevar el conteo de puntos, empezando en 0
let count = 0
// Creamos una variable que indica cuántos puntos se necesitan para el siguiente nivel
let nextlevel = 10
// Creamos una variable para llevar el conteo del nivel, empezando en 1
let level = 1
// Creamos una función llamada "alimentar" que se ejecutará cuando se haga clic en el botón
function alimentar() {
    // Verificamos si los puntos son menores al objetivo del siguiente nivel
    if (count<nextlevel) {
        // Incrementamos los puntos en 1 (sumamos 1 al valor actual)
        count++        
        // Actualizamos el texto visible en el elemento "points" con el nuevo valor de puntos
        POINTS.innerText = count      
        // Mantenemos oculto el botón de subir nivel mientras se alimenta
        SUBIR_NIVEL.style.display = 'none'
    // Si los puntos ya alcanzaron el objetivo del siguiente nivel, ejecutamos este código
      } else {
        // Removemos la clase que muestra la cara triste 
        GLOTON.classList.remove('ri-emotion-unhappy-fill')       
        // Añadimos la clase que muestra la cara feliz 
        GLOTON.classList.add('ri-emotion-happy-fill')       
        // Mostramos el botón para subir de nivel
        SUBIR_NIVEL.style.display = 'flex'
    }
}
// Creamos una función llamada "subirNivel" que se ejecutará cuando se haga clic en el botón
function subirNivel() {
    // Incrementamos el nivel en 1 (sumamos 1 al valor actual)
    level++
    // Actualizamos el texto visible en el elemento "points" con el valor actual de puntos
    POINTS.innerText = count    
    // Aumentamos el tamaño de la fuente del elemento "gloton" según los puntos acumulados
    GLOTON.style.fontSize = `calc(3rem + ${count}rem)`   
    // Ocultamos nuevamente el botón de subir nivel
    SUBIR_NIVEL.style.display = 'none'    
    // Aumentamos en 10 el objetivo de puntos para el siguiente nivel
    nextlevel+=10
}