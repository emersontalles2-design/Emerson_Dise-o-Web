// Seleccionamos el elemento HTML con id "gloton" y lo guardamos en una constante
const GLOTON = document.getElementById('gloton')
// Seleccionamos el elemento HTML con id "points" y lo guardamos en una constante
const POINTS = document.getElementById('points')
// Creamos una variable para llevar el conteo de puntos, empezando en 0
let count = 0
// Creamos una función llamada "alimentar" que se ejecutará cuando hagamos click en el botón
function alimentar() {
    // Verificamos si los puntos son menores a 10
    if (count<10) {
        // Incrementamos los puntos en 1
        count++
        // Actualizamos el texto visible en el elemento "points" con el nuevo valor de puntos
        POINTS.innerText = count
        // Aumentamos el tamaño de la fuente del elemento "gloton" dinámicamente. El tamaño base es 3rem + los puntos acumulados en rem
        GLOTON.style.fontSize = `calc(3rem + ${count}rem)`
    } else {
    // Si los puntos ya son 10 o más, ejecutamos este código
        // Removemos la clase que muestra la cara triste   
        GLOTON.classList.remove('ri-emotion-unhappy-fill')
        // Añadimos la clase que muestra la cara feliz
        GLOTON.classList.add('ri-emotion-happy-fill')
    }
}