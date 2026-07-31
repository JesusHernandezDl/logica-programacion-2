let temperatura;
do {
    //Se castea a tipo Numbre() el dato ingresado por prompt
    temperatura = Number(prompt("Ingresa la temperatura en Celsisus ºC"))
    if (isNaN(temperatura)) {
        alert('Error: In gresa un dato valido');


    }

} while (isNaN(temperatura));

//Conversiones
let kelvin = temperatura + 273.15;
let fahrenheit = (temperatura * 1.8) + 32;

console.log("La temperatura ingresada en ºC es: " + temperatura +
    "\nEn grados Kelvin ºK: " + kelvin +
    "\nEn grados Fahrenheit: " + fahrenheit
);