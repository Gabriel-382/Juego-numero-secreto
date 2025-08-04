// aqui capturo un objeto del html en este caso "h1"
//let titulo = document.querySelector("h1");
//titulo.innerHTML = "Juego del numero Secreto"

// ahora tomo un parrafo (objeto) en este caso declarado con "p"
//let parrafo = document.querySelector("p");
//parrafo.innerHTML = "Indica un Numero entre 1 y 10"

let numeroSecreto = 0;
let intentos = 0;
let listaNumeroSorteado = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

// puedo resumir lo anterior como se repite en una función
function asignarTextoElemnto(elemnto, texto){
    let elementoHTML = document.querySelector(elemnto);
    elementoHTML.innerHTML = texto;
    return;
}



//le damos una funcion  a los botones de html
function verificarIntento(){
     let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);
     console.log(typeof(numeroUsuario))
     console.log(numeroUsuario);
    if (numeroUsuario === numeroSecreto) {
        //asiganmos una nueva frase al texto ocupando la funcion asignatexto
      asignarTextoElemnto("p",`Acertaste al numero secreto, intentandolo ${intentos} ${intentos == 1 ? 'vez' : 'veces' }`);
      document.getElementById("reiniciar").removeAttribute("disabled");
     }else{
     //el usuario no axerto
      if(numeroSecreto>numeroUsuario){
       asignarTextoElemnto("p","El numero secreto es mayor");
      }else {
       asignarTextoElemnto("p","El numero secreto es menor");
      }
      intentos ++;
      limpiaCaja();
      
    }
     return;
}

function generaNumeroSecreto() {
     let numeroGenerado =  Math.floor(Math.random()*parseInt(numeroMaximo))+1;
 
     console.log(numeroGenerado);
     console.log(listaNumeroSorteado);
   if(listaNumeroSorteado.length == numeroMaximo){
     asignarTextoElemnto("p","Sorteaste todos los numeros posibles");
   }else{
          //si el numero generao esta incluido en la lista tomamos deciciones
     if (listaNumeroSorteado.includes(numeroGenerado)){
          return generaNumeroSecreto();

     }else{
          listaNumeroSorteado.push(numeroGenerado);
          return numeroGenerado;
     }
  }
}
//Esta funcion limpia la caja donde se agrega el numero del usuario 
function limpiaCaja(){
     document.querySelector("#valorUsuario").value = "";
      return;

}

//Funcion de mensajes iniciales
function conidicionesInicial (){
  asignarTextoElemnto("h1","Juego del numero Secreto");
  asignarTextoElemnto("p",`Indica un Numero entre 1 y ${numeroMaximo}`);
  numeroSecreto = generaNumeroSecreto();
  intentos = 1;
  return;
}

//vamso a crear la funcion de reiniciar juego
function reiniciaJuego(){
//limpiar caja
  limpiaCaja();
//texto indica intervale de numero
//genera nuevos numero aleatorio
//inicializar el numero e intentos
  conidicionesInicial();
//deshabilitar el boton nuevo juego
  document.querySelector("#reiniciar").setAttribute("disabled",true);
}

conidicionesInicial();