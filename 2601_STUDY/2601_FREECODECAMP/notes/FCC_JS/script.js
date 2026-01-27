// Comentario de una línea
/* Comentario de varias líneas */

var myVariable = "freeCodeCamp";

// Valores de asignación
var a; // Declarada
var b = 2; //Inicializada
a = 3; // Asignación 

console.log(a,b);

// Operaciones
var suma = 1 + 2;
var resta = 1 - 2;
var multiplicación = 1 * 2;
var división = 1 / 2;
var residuo = 1 % 2;

console.log(suma, resta, multiplicación, división, residuo);

// Incremento y Decremento
var  a = 1;
a++; // Incremento
a--; // Decremento
a += 5; // Incremento Personalizado
a -= 5; // Decremento Personalizado

// Secuencias de escape
// Referencias en cadenas de texto para hacer algo en especifico por consola

// Concatenación, Cantidad de Caracteres y Acceso
// La cadena es inmutable, no se puede cambiar solo un caracter
a = "David" + " " + "Paez";
console.log(a, a.length, a[0], a[a.length - 1]);


// Arreglos (Array), Anidados, Agregar (.push)
// Remover (.pop = último || .shift = primero)
var myArray = ["David", 22];
var mySuperArray = [["Yara", 26], myArray];
console.log(myArray, mySuperArray, myArray[1], mySuperArray[0][1]);
mySuperArray.push(["Pepito", 20]);
mySuperArray.push(["Eliminado", 15]);
myFirstDeleted = mySuperArray.shift();
myLastDeleted = mySuperArray.pop();
mySuperArray.unshift(["Super Yara", 26])
console.log(mySuperArray, `Elementos eliminados "${myFirstDeleted}" y "${myLastDeleted}"`);

// Funciones
// Variables: Globales (fuera de función, aplicable para varias) || Locales (dentro de función, solo sirve en esa)
function myFunction() {
    console.log(`**\n** ...empezando tema de funciones > ¡Jelou Güorl!`)
};
myFunction();

function mySum(a, b) {
    var sum = a + b;
    console.log(`**\n** ...calculando\n** resultado: ${sum} (valores: ${a}, ${b})`)
}
mySum(4, 2);

function myConcatenate(a, b, c) {
    var result = a + " " + b + " " + c
    console.log(`**\n** ...concatenando\n** " ${result} "`)
}
myConcatenate("Programando", "ando", ";d");

// Funciones: Retornando valores

function myValue(a, b){
    return a + b;
}
console.log(`**\n** uso del return: ${myValue(4, 2)}`);

// Booleanos, Comparadores (Igualdad, Igualdad estricta, Desigualdad, Desigualdad Estricta)
console.log(true, false, 5 == "5", 5 == 4, 5 === 5, 5 === "5", 5 != 4, 5 != "5", 5 !== "5", 5 !== 5);