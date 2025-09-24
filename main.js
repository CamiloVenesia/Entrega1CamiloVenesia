function mostrarMenu() {
    return parseInt(
        prompt(
            "Elige una comida:\n1: Hamburguesa\n2: Pizza\n3: Empanada\n4: Papas Fritas\n5: Pancho"
        )
    );
}

function mostrarResultado(opcion) {
    if (opcion == 1) {
        alert("Elegiste Hamburguesa");
        console.log("Elegiste Hamburguesa");
    }
    if (opcion == 2) {
        alert("Elegiste Pizza");
        console.log("Elegiste Pizza");
    }
    if (opcion == 3) {
        alert("Elegiste Empanada");
        console.log("Elegiste Empanada");
    }
    if (opcion == 4) {
        alert("Elegiste Papas Fritas");
        console.log("Elegiste Papas Fritas");
    }
    if (opcion == 5) {
        alert("Elegiste Pancho");
        console.log("Elegiste Pancho");
    }
    if (opcion < 1 || opcion > 5) {
        alert("Por favor elegí un número del 1 al 5");
        console.log("Opción inválida ingresada");
    }
}

function preguntarOtra() {
    let otra = prompt("¿Querés elegir otra comida? si/no");
    return otra;
}


let continuar = true;

while (continuar) {
    let opcion = mostrarMenu();
    mostrarResultado(opcion);

    let otra = preguntarOtra();
    if (otra == "no") {
        continuar = false;
        alert("Gracias por usar el menú de comidas rápidas");
        console.log("El programa terminó");
    }
}
