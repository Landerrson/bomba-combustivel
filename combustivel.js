const precoDiesel = 4.80;
const precoGasolina = 5.50;
const precoEtanol = 3.90;

//variavel para gurdar o botão selecionado
var setCombustivel = null;

const botoes = document.querySelectorAll(".tipoCombustivel .btn");

//captura os botões
const color = null;

document.getElementById("diesel").addEventListener("click", () => {
    setCombustivel = "diesel";
    destacarBotao("diesel");
});
document.getElementById("gasolina").addEventListener("click", () => {
    setCombustivel = "gasolina";
    destacarBotao("gasolina")
});
document.getElementById("etanol").addEventListener("click", () => {
    setCombustivel = "etanol";
    destacarBotao("etanol")
});

//função para calcular preço relação a combustível
function calcular(){
    const valor = parseFloat(document.getElementById("valor").value);
    let preco = 0;

    if (setCombustivel === "diesel"){
        preco = precoDiesel;
    }
    else if (setCombustivel === "gasolina"){
        preco = precoGasolina;
    }
    else if (setCombustivel === "etanol"){
        preco = precoEtanol;
    }
    else{
        alert("Selecione o Tipo de Combustível");
        return;
    }

    const litros = valor / preco;
    document.getElementById("resultado").textContent = `Total a pagar: R$${valor.toFixed(2)} | Litros ${litros.toFixed(2)}`;
}

function destacarBotao(id) {
        botoes.forEach(botao => botao.classList.remove("btn-selecionado")); // tira a seleção de todos
        document.getElementById(id).classList.add("btn-selecionado"); // adiciona no clicado
    }