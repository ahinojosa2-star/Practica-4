
function esPar(numero) {
    if (numero % 2 == 0) {
        return "par";
    } else {
        return "impar";
    }
}
document.getElementById("tradicional").innerHTML =
    "10 es " + esPar(10);



var factorial = function(num) {
    var resultado = 1;
    for (var i = 1; i <= num; i++) {
        resultado = resultado * i;
    }
    return resultado;
}
document.getElementById("anonima").innerHTML =
    "Factorial de 5: " + factorial(5);



var suma = (numeros) => {
    var total = 0;
    for (var i = 0; i < numeros.length; i++) {
        total = total + numeros[i];
    }
    return total;
}
document.getElementById("arrow").innerHTML =
    "Suma del arreglo: " + suma([1,2,3,4]);



function cuadrado1(n) {
    return n * n;
}
var cuadrado2 = function(n) {
    return n * n;
}
var cuadrado3 = (n) => {
    return n * n;
}
document.getElementById("cuadrados").innerHTML =
    "Cuadrado tradicional: " + cuadrado1(4) + "<br>" +
    "Cuadrado anónima: " + cuadrado2(4) + "<br>" +
    "Cuadrado arrow: " + cuadrado3(4);
const ultimaFuncion = (mensaje) => {
    return "Arrow function ejecutada: " + mensaje;
}



function funcionPrincipal() {
    var texto = "Iniciando función tradicional...<br>";
    const funcionAnonima = function() {
        texto += "Entrando a la función anónima...<br>";
        texto += ultimaFuncion("Todo salió bien");
        return texto;
    }
    return funcionAnonima();
}
document.getElementById("combinacion").innerHTML =
    funcionPrincipal();