function comprobarColor() {

    let color = document.getElementById("color").value.toLowerCase();

    let resultado = document.getElementById("resultado");

    if (color === "rojo") {
        resultado.innerHTML = "No puedes pasar";
    }
    else if (color === "amarillo") {
        resultado.innerHTML = "Precaución";
    }
    else if (color === "verde") {
        resultado.innerHTML = "Adelante";
    }
    else {
        resultado.innerHTML = "Error: escribe un color válido";
    }
}