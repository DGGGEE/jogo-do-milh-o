let perguntasBase = [
  {q:"Quanto é 12 x 12?", op:["144","124","132","121"], c:0},
  {q:"Quanto é 9 x 9?", op:["81","72","99","90"], c:0},
  {q:"Quanto é 8 x 7?", op:["54","56","58","64"], c:1},
  {q:"Quanto é 15 x 3?", op:["30","45","60","35"], c:1},
  {q:"Quanto é 100 ÷ 4?", op:["20","25","30","40"], c:1},
  {q:"Quanto é 81 ÷ 9?", op:["7","8","9","10"], c:2},
  {q:"Raiz de 144?", op:["10","11","12","13"], c:2},
  {q:"Raiz de 81?", op:["7","8","9","10"], c:2},
  {q:"Quanto é 25 + 37?", op:["62","52","72","60"], c:0},
  {q:"Quanto é 90 - 45?", op:["35","45","55","65"], c:1},

  {q:"Quanto é 14 x 14?", op:["196","144","184","200"], c:0},
  {q:"Quanto é 11 x 11?", op:["121","111","131","141"], c:0},
  {q:"Quanto é 13 x 13?", op:["169","144","156","180"], c:0},
  {q:"Quanto é 50% de 200?", op:["100","150","200","250"], c:0},
  {q:"Quanto é 20% de 500?", op:["50","100","150","200"], c:1},

  {q:"Qual linguagem roda no navegador?", op:["Python","JavaScript","C++","Java"], c:1},
  {q:"HTML é o quê?", op:["Banco","Linguagem de marcação","Sistema","App"], c:1},
  {q:"CSS serve para?", op:["Banco","Estilo","Servidor","Hardware"], c:1},
  {q:"JS serve para?", op:["Estilo","Interação","Banco","Rede"], c:1},
  {q:"HTTP é?", op:["Protocolo web","Linguagem","Banco","Sistema"], c:0},

  {q:"Qual planeta maior?", op:["Terra","Júpiter","Marte","Vênus"], c:1},
  {q:"Planeta vermelho?", op:["Terra","Marte","Júpiter","Saturno"], c:1},
  {q:"Planeta com anéis?", op:["Marte","Saturno","Vênus","Terra"], c:1},
  {q:"Maior oceano?", op:["Atlântico","Índico","Pacífico","Ártico"], c:2},
  {q:"Maior continente?", op:["Europa","Ásia","África","América"], c:1},

  {q:"Capital do Brasil?", op:["SP","RJ","Brasília","Salvador"], c:2},
  {q:"Capital da França?", op:["Paris","Lyon","Nice","Marselha"], c:0},
  {q:"Capital da Itália?", op:["Roma","Milão","Veneza","Nápoles"], c:0},
  {q:"Capital da Espanha?", op:["Madrid","Barcelona","Sevilha","Valência"], c:0},
  {q:"Capital da Alemanha?", op:["Berlim","Munich","Hamburgo","Frankfurt"], c:0},

  {q:"Quem descobriu o Brasil?", op:["Cabral","Colombo","Napoleão","Vasco"], c:0},
  {q:"Ano de 1500 é do Brasil?", op:["Descobrimento","Independência","República","Ditadura"], c:0},
  {q:"Independência do Brasil?", op:["1500","1822","1889","1922"], c:1},
  {q:"República no Brasil?", op:["1500","1822","1889","1964"], c:2},
  {q:"Quem pintou Mona Lisa?", op:["Da Vinci","Picasso","Van Gogh","Michelangelo"], c:0},

  {q:"Quanto é 2³?", op:["6","8","9","12"], c:1},
  {q:"Quanto é 3³?", op:["9","18","27","30"], c:2},
  {q:"Quanto é 4³?", op:["16","32","64","48"], c:2},
  {q:"Quanto é 5²?", op:["10","20","25","30"], c:2},
  {q:"Quanto é 6²?", op:["12","24","36","48"], c:2},

  {q:"Quem criou a Microsoft?", op:["Bill Gates","Jobs","Musk","Zuckerberg"], c:0},
  {q:"Quem criou a Apple?", op:["Jobs","Gates","Bezos","Torvalds"], c:0},
  {q:"Quem criou Facebook?", op:["Zuckerberg","Musk","Gates","Jobs"], c:0},
  {q:"Sistema da Apple?", op:["Windows","macOS","Linux","Android"], c:1},
  {q:"Sistema aberto?", op:["Windows","Linux","iOS","macOS"], c:1},

  {q:"Quanto é 10 x 10?", op:["100","90","110","120"], c:0},
  {q:"Quanto é 20 x 5?", op:["100","90","110","80"], c:0},
  {q:"Quanto é 30 x 3?", op:["60","90","120","100"], c:1},
  {q:"Quanto é 40 ÷ 2?", op:["10","20","30","40"], c:1},
  {q:"Quanto é 60 ÷ 3?", op:["10","20","30","40"], c:1},

  {q:"Qual é o gás da respiração?", op:["CO2","Oxigênio","Hélio","Nitrogênio"], c:1},
  {q:"Qual planeta tem vida?", op:["Marte","Terra","Vênus","Júpiter"], c:1},
  {q:"Maior animal?", op:["Elefante","Baleia azul","Tubarão","Girafa"], c:1},
  {q:"Animal mais rápido?", op:["Leão","Guepardo","Tigre","Lobo"], c:1},
  {q:"Maior deserto?", op:["Saara","Gobi","Antártida","Atacama"], c:2},

  {q:"Quanto é 7 x 8?", op:["54","56","58","64"], c:1},
  {q:"Quanto é 6 x 6?", op:["30","36","42","48"], c:1},
  {q:"Quanto é 5 x 5?", op:["20","25","30","35"], c:1},
  {q:"Quanto é 4 x 4?", op:["12","16","20","24"], c:1},
  {q:"Quanto é 3 x 3?", op:["6","9","12","15"], c:1},

  {q:"Qual é a fórmula da água?", op:["CO2","H2O","O2","NaCl"], c:1},
  {q:"Qual é o símbolo do ouro?", op:["Au","Ag","Fe","Go"], c:0},
  {q:"Qual é o símbolo da prata?", op:["Ag","Au","Pt","Fe"], c:0},
  {q:"Qual é o símbolo do ferro?", op:["Fe","Fi","Fr","Fo"], c:0},
  {q:"Qual é o maior país?", op:["Brasil","Rússia","China","Canadá"], c:1},

  {q:"Quanto é 1000 - 1?", op:["999","990","998","100"], c:0},
  {q:"Quanto é 200 ÷ 4?", op:["40","50","60","70"], c:1},
  {q:"Quanto é 300 ÷ 3?", op:["90","100","110","120"], c:1},
  {q:"Quanto é 400 ÷ 2?", op:["100","150","200","250"], c:2},
  {q:"Quanto é 500 ÷ 5?", op:["80","90","100","110"], c:2},

  {q:"Qual é o maior oceano?", op:["Atlântico","Índico","Pacífico","Ártico"], c:2},
  {q:"Qual é o menor continente?", op:["Europa","Oceania","Ásia","África"], c:1},
  {q:"Qual é a capital do Japão?", op:["Pequim","Tóquio","Seul","Bangkok"], c:1},
  {q:"Qual é a capital da China?", op:["Pequim","Xangai","Hong Kong","Seul"], c:0},
  {q:"Qual é a capital da Rússia?", op:["Moscou","Kiev","São Petersburgo","Sochi"], c:0}
];

let perguntas=[];
let atual=0;
let premio=0;
let tempo=15;
let timer;

let suspense=document.getElementById("suspense");
let win=document.getElementById("win");
let lose=document.getElementById("lose");

function startGame(){

  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("game").classList.remove("hidden");

  perguntas = shuffle([...perguntasBase]);

  atual=0;
  premio=0;

  next();
}

/* 🔀 embaralhar */
function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    let j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

/* ➡ próxima pergunta */
function next(){

  if(atual>=perguntas.length){
    finalWin();
    return;
  }

  let p=perguntas[atual];

  document.getElementById("pergunta").innerText=p.q;
  render(p);

  startTimer();
  suspense.play();
}

/* 🎲 render */
function render(p){

  let html="";

  p.op.forEach((o,i)=>{
    html+=`<div class="option" onclick="answer(${i})">${o}</div>`;
  });

  document.getElementById("opcoes").innerHTML=html;

  document.getElementById("nivel").innerText=atual+1;
}

/* ⏱ timer */
function functionstartTimer(){

  clearInterval(timer);
  tempo = 30; // ⏱️ agora 30 segundos

  document.getElementById("tempo").innerText = tempo;

  timer = setInterval(()=>{

    tempo--;

    document.getElementById("tempo").innerText = tempo;

    document.getElementById("progress").style.width =
      (tempo/30)*100 + "%";

    // ⚠️ alerta visual nos últimos 5s
    if(tempo <= 5){
      document.getElementById("tempo").style.color = "red";
    } else {
      document.getElementById("tempo").style.color = "white";
    }

    if(tempo <= 0){
      clearInterval(timer);
      gameOver();
    }

  },1000);
}
/* ✔ resposta */
function answer(i){

  let p=perguntas[atual];

  if(i===p.c){

    win.play();

    premio += (atual+1)*1000;
    atual++;

    clearInterval(timer);

    setTimeout(next,800);

  } else {
    gameOver();
  }
}

/* 💀 game over */
function gameOver(){

  clearInterval(timer);
  lose.play();

  document.getElementById("game").classList.add("hidden");
  document.getElementById("endScreen").classList.remove("hidden");

  document.getElementById("finalText").innerText="💀 VOCÊ PERDEU!";
  document.getElementById("finalMoney").innerText="Você levou: R$ "+premio;
}

/* 🏆 vitória */
function finalWin(){

  document.getElementById("game").classList.add("hidden");
  document.getElementById("endScreen").classList.remove("hidden");

  document.getElementById("finalText").innerText="🏆 VOCÊ GANHOU O MILHÃO!";
  document.getElementById("finalMoney").innerText="Prêmio final: R$ "+premio;
}