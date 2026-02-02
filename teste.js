let cor = "azul";

function pintar() {
    cor = "vermelho";
    console.log("Dentro da função:", cor);
}

pintar(); 
console.log ("Fora da função:", cor);
