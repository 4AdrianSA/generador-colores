const boton = document.getElementById('color-boton');

const color = document.getElementById('color');

function generarColorHexAleatorio(){
 let digitos = '0123456789ABCDEF';
 let colorHex = '#';


for (let i = 0 ; i < 6; i++){
let indiceAleatorio = Math.floor(Math.random() * 16);

console.log(`--- VUELTA ${i + 1} ---`);
        console.log(`1. El número al azar es: ${indiceAleatorio}`);
        console.log(`2. Al buscar digitos[${indiceAleatorio}], la computadora encuentra la letra: ${digitos[indiceAleatorio]}`);
colorHex += digitos [indiceAleatorio];
console.log(`3. El color se va armando así: ${colorHex}`);

}return colorHex;
console.log(`3. El color se va armando así: ${colorHex}`);
}

boton.addEventListener('click', function(){
    let colorAleatorio = generarColorHexAleatorio();
    // Cambia el texto del elemento con id "color" al color aleatorio generado
    color.textContent = colorAleatorio;
    // Cambia el color de fondo del cuerpo del documento al color aleatorio generado
    document.body.style.backgroundColor = colorAleatorio;
} )