//Espera a pagina carregar por inteiro
debugger
document.addEventListener('DOMContentLoaded', function(){
    const botaoSimples = document.getElementById('botao-simples');
const resultadoclick = document.getElementById('resultado-click');
    botaoSimples.addEventListener('click',function(){
        resultadoclick.textContent = "você clicou no botao! Evento 'click' foi disparadp"
        resultadoclick.classList.add("pulsar")
    });
    const botaoContador = document.getElementById('botao-contador');
    let contador = 0;
     botaoContador.addEventListener('click', function(){
        contador ++
        botaoContador.textContent =`Contador: ${contador}`
        if(contador >1){
            resultadoclick.textContent =`você clicou: ${contador} vezes` 
        }
        else{
            resultadoclick.textContent =`você clicou: ${contador} vez`
        }
       
     })
    
})

const areaMouse = document.getElementById("area-mouse");
const resultado = document.getElementById('resultado-mouse');

areaMouse.addEventListener('mouseover', function(){
    resultadoMouse.testContent = "Mouse entrou na area";
    areaMouse.style.backgroundColor = "#bee3f0"
})

areaMouse.addEventListener('mouseover', function(){
    resultadoMouse.testContent = "Mouse saiu na area";
    areaMouse.style.backgroundColor = "#bee3f0"})
