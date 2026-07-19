const cells=document.querySelectorAll(".cell");

const status=document.getElementById("status");

const restart=document.getElementById("restart");

const xScore=document.getElementById("x-score");
const oScore=document.getElementById("o-score");
const drawScore=document.getElementById("draw-score");

let board=["","","","","","","","",""];

let currentPlayer="X";

let gameActive=true;

let xWins=0;
let oWins=0;
let draws=0;

const winPatterns=[

[0,1,2],
[3,4,5],
[6,7,8],

[0,3,6],
[1,4,7],
[2,5,8],

[0,4,8],
[2,4,6]

];

cells.forEach(cell=>{

cell.addEventListener("click",cellClicked);

});

restart.addEventListener("click",restartGame);

function cellClicked(){

const index=this.dataset.index;

if(board[index]!=="" || !gameActive){

return;

}

board[index]=currentPlayer;

this.textContent=currentPlayer;

checkWinner();

}

function checkWinner(){

let won=false;

for(let pattern of winPatterns){

const[a,b,c]=pattern;

if(board[a]&&board[a]===board[b]&&board[a]===board[c]){

won=true;

pattern.forEach(i=>cells[i].classList.add("win"));

break;

}

}

if(won){

status.textContent=`Player ${currentPlayer} Wins!`;

gameActive=false;

if(currentPlayer==="X"){

xWins++;

xScore.textContent=xWins;

}

else{

oWins++;

oScore.textContent=oWins;

}

return;

}

if(!board.includes("")){

status.textContent="It's a Draw!";

draws++;

drawScore.textContent=draws;

gameActive=false;

return;

}

currentPlayer=currentPlayer==="X"?"O":"X";

status.textContent=`Player ${currentPlayer} Turn`;

}

function restartGame(){

board=["","","","","","","","",""];

gameActive=true;

currentPlayer="X";

status.textContent="Player X Turn";

cells.forEach(cell=>{

cell.textContent="";

cell.classList.remove("win");

});

}