const selecionarMoeda = document.querySelector(".selecionar-moeda")
const botaoConverter = document.querySelector(".botao-converter")

function convertervalores (){
const valorDigitado = document.querySelector(".valor-digitado").value
const valordeReal = document.querySelector(".valor-de-real")
const valordeDolar = document.querySelector(".valor-de-dolar")
const valordeEuro = document.querySelector(".valor-de-euro")
const valordeLibra =document.querySelector(".valor-de-libra")


const cotacaodoDolar = 5.30
const cotacaodoEuro = 6.20
const cotacaodeLibra = 7.20

if(selecionarMoeda.value === "Dolar"){
valordeDolar.innerHTML = new Intl.NumberFormat("en-US",{
    style:"currency",
    currency:"USD"
}).format(valorDigitado/cotacaodoDolar)
}
valordeReal.innerHTML =new Intl.NumberFormat("pt-BR",{
    style:"currency",
    currency:"BRL"
}).format(valorDigitado)
if(selecionarMoeda.value ==='Euro'){
    valordeEuro.innerHTML = new Intl.NumberFormat("de-DE",{
        style:"currency",
        currency:"EUR"
    }).format(valorDigitado/cotacaodoEuro)
}
if(selecionarMoeda.value ==="Libra"){
    valordeLibra.innerHTML =new Intl.NumberFormat("en-GB",{
        style:"currency",
        currency:"GBP"
    }).format(valorDigitado/cotacaodeLibra)
}
}
function mudarmoedas (){
    convertervalores()
}

botaoConverter.addEventListener("click", convertervalores)
selecionarMoeda.addEventListener("change", mudarmoedas)