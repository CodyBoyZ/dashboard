let contador = 0;
let marcado = false;

function darLike() {

    if (marcado == false) {
        contador++;
        marcado = true;
        document.getElementById("estado").innerHTML = "Te gusta";
        document.getElementById("corazon").classList.add("activo");

    } else {
        contador--;
        marcado = false;
        document.getElementById("estado").innerHTML = "Ya no te gusta";
        document.getElementById("corazon").classList.remove("activo");
    }

    document.getElementById("contador").innerHTML = contador;
}