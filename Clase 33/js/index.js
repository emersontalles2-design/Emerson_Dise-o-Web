let alumno = {
    nombre: 'Juanito',
    edad: 30,
    saludar: (persona) => {
        console.log(`Hola, ${persona}. Me llamo ${alumno.nombre} y tengo ${alumno.edad} años.`)
    }
}

alumno.saludar('Pedro')



// Array
let carrito = [
    {nombre: 'Zapatilhas', precio: 50, cantidad: 2},
    {nombre: 'Fregona', precio: 20, cantidad: 5},
    {nombre: 'Casco', precio: 80, cantidad: 10},
]

let count = 0
console.log(carrito[count].nombre)

document.getElementById('seguinte-producto').addEventListener('click', () => {
    count++
    console.log(carrito[count].nombre)
}) 

// Date

let fecha = new Date()

console.log(fecha.getHours())

// RegExp
let patron = /@/
console.log(patron.test('emersontalles2@alumno.cei.es'))