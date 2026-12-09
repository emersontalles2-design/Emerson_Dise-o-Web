/*
    ==
    ===
    !=
    !==
    >
    <
    >=
    <=
*/

/*
    let nota = 5

    if (nota>=5) {
        console.log('Aprobado')
    } else {
        console.error('Reprobado')
    }
*/

//-------------------

/*
    let nino = true

    if (nino) {
        console.log('Santaclavos is here')
    } else {
        console.log('Niño malo')
    }
*/


//-----------------

/*
const MAYORIA_EDAD = 18

let edad = 18
let carnet = true

if (edad >= 18 && carnet) {
    console.log ('Puede conducir.')
}
*/

//--------------------

/*
let edad = prompt()

if (edad<20) {
    console.log('joven')
} else if (edad<60) {
    console.log('adulto')
} else {
    console.log('viejo')
}
*/

//---------------

/*
function saludar(nombre) {
    console.log('Hola, ' + nombre)
}

saludar('Pedro')
*/

//---------------

/*
let nombre = prompt('Tu nombre')
let edad = prompt('Tu edad')

function nombrada(n, e) {
    console.log(`Tu nombre es ${n}, y tienes ${e} años.`)
}

nombrada(nombre, edad)

*/

let nombre = prompt("Tu nombre")

function persona(n) {
    if (n=='Pedro') {
        console.log('Eres el profe')
    } else if (n=='Emerson') {
        console.log('Eres alumno estrella')
    } else 
        console.log('Eres alumno')
}   

persona(nombre)

