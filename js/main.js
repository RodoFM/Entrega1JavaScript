// Constante para almacenar el nombre del usuario y edad
const nombre = prompt("¡Hola! ¿Cuál es tu nombre?");
const edad = parseInt(prompt("¿Cuántos años tienes?"), 10);

alert("Bienvenido/a," + nombre);

// Array para almacenar pokemones elegidos
let pokemon = [];

// Lista de pokemones para elegir (pueden ser lo que quieras)
const pokemonesDisponibles = ["Pikachu", "Eevee", "Psyduck"];

// Función para mostrar pokemones disponibles
function mostrarOpcionesDisponibles() {
  let mensaje = "Pokemones disponibles:\n";
  for (let i = 0; i < pokemonesDisponibles.length; i++) {
    mensaje += (i + 1) +"." + pokemonesDisponibles[i] + "\n";
  }
  return mensaje;
}

// Función para seleccionar pokemones según la edad
function seleccionarPokemon(edad) {
  if (edad < 10) {
    alert("Aún te falta edad para la aventura.");
    return;
  }

  let cantidad = 0;
  if (edad >= 10 && edad <= 18) {
    cantidad = 1;
  } else if (edad > 18) {
    cantidad = 2;
  }

  alert("Puedes elegir " + cantidad + " Pokemon/es.");

  const mensaje = mostrarOpcionesDisponibles();
  
  for (let i = 0; i < cantidad; i++) {
    const eleccion = parseInt(prompt( mensaje + " Elige el número de la tarea " + "#" + (i + 1) + ":"));
    
    if (eleccion >= 1 && eleccion <= pokemonesDisponibles.length) {
      const pokemonSeleccionado = pokemonesDisponibles[eleccion - 1];
      pokemon.push(pokemonSeleccionado);
      alert(`Has seleccionado: ${pokemonSeleccionado}`);
    } else {
      alert("Selección inválida. Intenta de nuevo.");
      i--; // Reintentar esta iteración
    }
  }

  console.log("Pokemones seleccionados:", pokemon);
}

// Función para mostrar todos los pokemones seleccionados
function mostrarPokemones() {
  if (pokemon.length === 0) {
    alert("No has seleccionado ningun Pokemon.");
  } else {
    let lista = "Tus pokemones seleccionados son:\n";
    for (let i = 0; i < pokemon.length; i++) {
      lista += (i + 1) + ". " + pokemon[i] + "\n";
    }
    alert(lista);
  }
}

// Función principal
function iniciarApp() {
  seleccionarPokemon(edad);

  let opcion;
  do {
    opcion = prompt("¿Qué deseas hacer ahora?\n1. Ver pokemones seleccionados\n2. Salir");

    switch (opcion) {
      case "1":
        mostrarPokemones();
        break;
      case "2":
        alert("¡Hasta luego, " + nombre + " !");
        break;
      default:
        alert("Opción no disponible.");
    }
  } while (opcion !== "2");
}

// Ejecutar aplicación
iniciarApp();
