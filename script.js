let valorTotal = 0;
let qtnBolo1 = 0
let qtnBolo2 = 0
let qtnBolo3 = 0

function adicionarItem(nome, valor){
    valorTotal = valorTotal + Number(valor)

    if(nome === "bolo1"){
        qtnBolo1 = qtnBolo1 + 1;
        document.getElementById("product-amount-1").innerText = qtnBolo1
    }
    else if(nome === "bolo2"){
        qtnBolo2 = qtnBolo2 + 1;
        document.getElementById("product-amount-2").innerText = qtnBolo2
    }
    else if(nome === "bolo3"){
        qtnBolo3 = qtnBolo3 + 1;
        document.getElementById("product-amount-3").innerText = qtnBolo3
    }

    atualizarTotal()
}

function retirarItem(nome, valor){

    if(nome === "bolo1" && qtnBolo1 > 0){
        valorTotal = valorTotal - Number(valor)
        qtnBolo1 = qtnBolo1 - 1;
        document.getElementById("product-amount-1").innerText = qtnBolo1
    }
    else if(nome === "bolo2" && qtnBolo2 > 0){
        valorTotal = valorTotal - Number(valor)
        qtnBolo2 = qtnBolo2 - 1;
        document.getElementById("product-amount-2").innerText = qtnBolo2
    }
    else if(nome === "bolo3" && qtnBolo3 > 0){
        valorTotal = valorTotal - Number(valor)
        qtnBolo3 = qtnBolo3 - 1;
        document.getElementById("product-amount-3").innerText = qtnBolo3
    }

    atualizarTotal()
}

function atualizarTotal(){
    document.getElementById("valor-total").innerText = valorTotal.toFixed(2);
}