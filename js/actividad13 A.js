let counter = 0;
let VisibleDetail = false;

const pi = 3.14;
const gravity = 9.8;
let text1 = document.getElementById("nota1").value;
let text2 = document.getElementById("nota2").value;
let text3 = document.getElementById("nota3").value;

function calculateMedia() {

    if (text1 === "" || text2 === "" || text3 === "") {
        document.getElementById("resultado").textContent = "ERROR: Introduce 3 notas.";

    } else {
        let nota1 = Number(text1);
        let nota2 = Number(text2);
        let nota3 = Number(text3);

        if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10 || nota3 < 0 || nota3 > 10) {
            document.getElementById("resultado").textContent = "ERROR: Las notas deben estar entre 0 y 10.";


        } else {

            let Media = (nota1 + nota2 + nota3) / 3;

            let message = "";

            if (Media < 5) {
                message = " Suspenso";

            } else if (Media < 7) {
                message = " Aprobado";

            } else if (Media < 9) {
                message = " Notable";

            } else {
                message = " Sobresaliente";

            }

            document.getElementById("resultado").textContent = "La media es "+Media+message;



        }
    }

}
