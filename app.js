let numeroSecreto = 0;
let listaNumerosSorteados = [];
let numeroMáximo = 10;

function asignarTextoElemento(elemento,texto){ 
    let elementoHTML = document.querySelector(elemento); 
    elementoHTML.innerHTML = texto; 
    return; 
} 
function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);

    if (numeroUsuario === numeroSecreto) {
        asignarTextoElemento(
            'p',
            `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`
        );
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}
    
    function limpiarCaja() {
         document.querySelector('#valorUsuario').value = '';

         }

         function generarNumeroSecreto() { 
            let numeroGenerado = Math.floor(Math.random()*numeroMáximo)+1;

            console.log(numeroGenerado);
            console.log(listaNumerosSorteados) 
            if(listaNumerosSorteados.length == numeroMáximo) {
                 asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
            } else{
            //si ya sorteamos todos los numeros          
            //si el numero generado esta incluido en la lista 
            if(listaNumerosSorteados.includes(numeroGenerado)) {   
                return generarNumeroSecreto();
            } else {
                listaNumerosSorteados.push(numeroGenerado);
                return numeroGenerado;
            }
    
        }
    }
        function condicionesIniciales() { 
        asignarTextoElemento('h1', 'Juego del número secreto'); 
        asignarTextoElemento('p', `Indica un número del 1 al ${numeroMáximo}`);
        numeroSecreto = generarNumeroSecreto(); 
        intentos = 1;
    } 
    function reiniciarJuego() { 
        //limpiar caja 
        limpiarCaja(); 
        //Indicar mensaje de intervalo de números 
        //Generar el número aleatorio 
        //Inicializar el número de intentos 
        condicionesIniciales(); 
        //Deshabilitar el boton de nuevo juego 
        document.querySelector('#reiniciar').setAttribute('disabled', 'true'); 
    } 
    condicionesIniciales();
