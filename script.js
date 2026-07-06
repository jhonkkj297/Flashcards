const flashcards = [

{
pergunta:"Qual é o nome verdadeiro do Matuê?",
resposta:"Matheus Brasileiro Aguiar."
},

{
pergunta:"Em que estado Matuê ficou conhecido?",
resposta:"Ceará."
},

{
pergunta:"Qual é a gravadora fundada por Matuê?",
resposta:"30PRAUM."
},

{
pergunta:"Qual é o principal gênero musical de Matuê?",
resposta:"Trap e Rap."
},

{
pergunta:"Qual álbum tornou Matuê ainda mais famoso?",
resposta:"Máquina do Tempo."
},

{
pergunta:"Em que ano nasceu Matuê?",
resposta:"1993."
},

{
pergunta:"Qual cidade é associada ao início da carreira de Matuê?",
resposta:"Fortaleza."
},

{
pergunta:"Complete: 'Máquina do ____'.",
resposta:"Tempo."
},

{
pergunta:"Qual música de Matuê tem o nome de um instrumento musical?",
resposta:"Kenny G."
},

{
pergunta:"Qual é uma característica marcante do estilo visual de Matuê?",
resposta:"Visual futurista e estética moderna."
}

];

const container = document.getElementById("container");

flashcards.forEach(card=>{

const div = document.createElement("div");

div.className="card";

div.innerHTML=`

<div class="card-inner">

<div class="front">
${card.pergunta}
</div>

<div class="back">
${card.resposta}
</div>

</div>

`;

div.addEventListener("click",()=>{

div.classList.toggle("flip");

});

container.appendChild(div);

});