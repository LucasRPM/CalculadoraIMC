function calcularIMC(){
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    let imc = peso/(altura*altura);
    
    document.getElementById("resultado").textContent = "Seu IMC: " + imc;
    definirCategoria(imc);
}

function definirCategoria(imc){
    if(imc < 18.5){
        document.getElementById("categoria").textContent = "Você está abaixo do peso";
    }
    else if(imc >= 18.5 && imc < 24.9){
        document.getElementById("categoria").textContent = "Você está dentro da média de peso";
    }
    else {
        document.getElementById("categoria").textContent = "Você está acima do peso";
    }
}