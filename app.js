// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []

function agregarAmigo(){
const input = document.getElementById("amigo");
const nombre = input.value.trim();

//validar entrada
if(nombre == ""){
    alert("Ingresa un nombre valido")
    return;
}
//Agregar los amigos a la lista
amigos.push(nombre)
//Limpiar campo
input.value = "";
//Actualizar la lista de amigos
mostrarAmigos();
}


// Mostrar lista 
function mostrarAmigos() {
    let lista = "";
    for (let i = 0; i < amigos.length; i++) {
        lista += "<li>" + amigos[i] + "</li>";
    }
    document.getElementById("listaAmigos").innerHTML = lista;
}

// Función para sortear
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Primero agrega al menos un nombre.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const seleccionado = amigos[indice];

    document.getElementById("resultado").innerHTML =
        "<li>🎉 El amigo secreto es: <strong>" + seleccionado + "</strong></li>";
}

