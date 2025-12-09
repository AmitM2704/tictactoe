const playerStates=["X","O"];
var currentPlayer="";
const cells=["","","","","","","","",""];
let gameActive=false;

document.querySelector(".start").addEventListener("click",()=>{gameActive=true;})
var info = document.getElementById("info");

const st = document.getElementById("st");
const wintxt=document.getElementById("win");
var playCellsX=[];
var playCellsO=[];

let comb = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];


const grid = document.querySelector(".cont").children;
const start = document.getElementById("str");
var strcheck;

start.addEventListener("click",()=>{
    // gameActive=true;
    for(var i=0;i<9;i++){
        cell[i]=document.getElementById(`cell${i}`);
        cell[i].addEventListener("click",handleClick)
    }
    console.log("started");
    strcheck=1;
    
});
if(strcheck==1){
    gameActive=true;
}


const boxes= new Map();



const cell=[];
    
        
    




const cellindex=[];
for (var i=0;i<9;i++){
    cellindex.push(document.getElementById(`cell${i}`).getAttribute("cell"));
}
console.log(cellindex);
//info = document.getElementById("stat");

//cell.addEventListener("click",handleClick);
function reset() {
    document.getElementById('str').style.display="block";
    document.getElementById('row1').style.width="";
    if (!gameActive){
        gameActive=false;
        for(var i=0;i<9;i++){
            cell[i].innerText="";
        }
        //window.alert('!');
        console.log("clear!");
        info.innerHTML="";
        st.innerHTML="";
        wintxt.innerText="";
        playCellsO=[];
        playCellsX=[];
        //boxes.delete(0);
        for(var k=1;k<=comb.length;k++){
            document.getElementById(`row${k}`).style.display="none";
        }
        
        
    }
    
    
}
var resetBoard = document.getElementById("reset").addEventListener("click", reset);
        



function handleClick() {
    if(strcheck==1){
        if(gameActive&&currentPlayer!=""){
            console.log("Current Player:",currentPlayer);
            this.innerText=currentPlayer;
            this.removeEventListener("click",handleClick);
            //boxes.push(this.innerText);

            console.log(gameActive);


        }
        if(currentPlayer==""){
            window.alert("You didn't Choose Starting Player! Default: X")
            currentPlayer="O"
        }
        boxes.set(parseInt(this.getAttribute("cell")),currentPlayer);
        
        if(currentPlayer=="X")
            {
                currentPlayer="O";
                playCellsX.push(this.getAttribute("cell"));
                //boxes.splice(parseInt(this.getAttribute("cell")),0,currentPlayer);
                //boxes.set(parseInt(this.getAttribute("cell")),currentPlayer);
                console.log("Player X clicked on cells:",playCellsX);
                st.innerHTML=`Player X clicked on cells:${playCellsX}`
            }
        else{
            currentPlayer="X";
            playCellsO.push(this.getAttribute("cell"));
            //boxes.splice(parseInt(this.getAttribute("cell")),0,currentPlayer);
            //boxes.set(parseInt(this.getAttribute("cell")),currentPlayer);
            console.log("Player O clicked on cells:",playCellsO);
            st.innerHTML=`Player O clicked on cells:${playCellsO}`
        }
        info.innerHTML=`Current Player is: ${currentPlayer}`;
        Check();


    }
}

function Check(){
    var flag,count;
    
    for(var i of comb){
        if(strcheck==1&&boxes.get(i[0])==boxes.get(i[1])&& boxes.get(i[1])==boxes.get(i[2])&& boxes.get(i[0])!=null)
            {
                
                //console.log('WINNER IS :' , currentPlayer);
                //console.log(boxes.get(comb[i][0]),boxes.get(comb[i][1]));
                console.log(boxes.get(i[0]),boxes.get(i[1]),boxes.get(i[2]));
                console.log((i[0]),(i[1]),(i[2]));                
                flag=boxes.get(i[0]);
                console.log("win");
                gameActive=false;
                boxes.delete(i[0]);
                boxes.delete(i[1]);
                boxes.delete(i[2]);
                for(var c =0;c<9;c++){
                    cell[c].removeEventListener("click",handleClick);
                }
                console.log(i.join()==comb[0].join())

                if(i.join()==comb[0].join()){
                    document.getElementById('row1').style.display="block";
                }
                if(i.join()==comb[1].join()){
                    document.getElementById('row2').style.display="block";
                }
                if(i.join()==comb[2].join()){
                    document.getElementById('row3').style.display="block";
                }
                if(i.join()==comb[3].join()){
                    document.getElementById('col1').style.display="block";
                }
                if(i.join()==comb[4].join()){
                    document.getElementById('col2').style.display="block";
                }
                if(i.join()==comb[5].join()){
                    document.getElementById('col3').style.display="block";
                }
                if(i.join()==comb[6].join()){
                    document.getElementById('diag2').style.display="block";
                }
                if(i.join()==comb[7].join()){
                    document.getElementById('diag1').style.display="block";
                }
                count++;
                info.innerHTML=`${flag} Wins! \n Reset to Play Again!`;
                wintxt.innerHTML=`${flag} Wins!`;
                document.getElementById('str').style.display="none";

                
                
            }
            else if(boxes.size==9){
                window.alert("Draw!");
                gameActive=false;
                info.innerHTML="Its A Draw!\n \nPlease Reset to Play Again!";
                // playCellsO=[];
                // playCellsX=[];
                for(var z=0;z<9;z++){
                    boxes.delete(z);    
                    }
                    console.log(boxes)
                break;
                
                
                
                
            }
            
    }
    if (count>2){
        console.log("Winner is:",flag);
        
    }
    


    
}
    
    





if (!gameActive){
    //stat.innerText="Choose Starting Player"
    document.getElementById("confirm").addEventListener("click",()=>{
        //gameActive=true;
        window.alert("Press Start to Play!")
        var first=document.getElementById("first").value;
        currentPlayer=first;
        console.log("started by", currentPlayer);
        info.innerHTML=`Starting Player is: <b> ${currentPlayer}</b> \n Press <i>Start</i> to Play!`;
    })
}













// let map= new Map();
// const gridcells=[]
// for(var i=0;i<9;i++){
//     var box=document.getElementById("cell".concat(i));
//     gridcells.push(box);
// }
// //console.log(gridcells[8]);


// for(var i=0;i<9;i++){
//       map.set(cells[i],i)
//  }
//  //console.log(map);


// cells.forEach((btn)=>btn.addEventListener("click" ,()=>{if(gameActive&&btn.innerText==""){
//     //playCells.push[gridcells[0]]
//     handleClick(btn)}}))
// cells.forEach((btn)=>btn.addEventListener("click",()=>{if (gameActive&&btn.innerText==""){btn.innerText=currentPlayer}
// checkWin();}) )


// //console.log(map.get())   



// //console.log(playCells);

// //cells.forEach((btn)=>btn.addEventListener("click",()=>{
//     //playCells.push() 

// var num=0;
// function checkWin(){
//     //window.alert(playCellsO.slice(0,3))
//     if(num<9){
//         var flag=""
//         for(var i =0;i<winCells.length;i++){
//             //console.log(winCells[i])
//             for(var j =0;j<=winCells.length-1;j++){
//                 //console.log(winCells[j]);

//                 if(playCellsO.length>=3 && winCells[j]===playCellsO.slice(0,3)){
//                     console.log("O wins");
//                     //console.log(winCells[j]);
//                     //gameActive=false;
//                     flag ="O"

//                 }
//                 else if(playCellsX.length>=3 && winCells[j]===playCellsX.slice(0,3)){
//                     //console.log("X wins");
//                     flag = "X";
//                     //gameActive=false;
//                 }
//             }
//             if (flag!="")
//             console.log("Player"+flag+"wins!")
//         }
//     }
//     if(num==9) {
//         console.log("Draw");
//         window.alert("DRAW!");
//         gameActive=false;
//     }
// }

// var currentPlayer;
// function switchPlayer() {
//     if (currentPlayer=="O"){
//         currentPlayer="X";
//     }
//     else currentPlayer="O"
//     return currentPlayer; 
    
// }



// function handleClick(btn) {
//     //console.log("clicked");
//     console.log(switchPlayer(currentPlayer));
//     switchPlayer(currentPlayer);
//     console.log("Next Move: Player", switchPlayer(currentPlayer))
//     num++;
//     if(currentPlayer=="O"){
//     playCellsO.push((map.get(btn)))
//     console.log("O CLicked Cells:", map.get(btn))
//     console.log(playCellsO);}
//     else{
//         playCellsX.push((map.get(btn)))
//         console.log("X CLicked Cells:", map.get(btn))
//         console.log(playCellsX);}
//     }
// function Win(){
//     if(playCellsO.length>=3 && playCellsX.length>=3){
        

//         if(playCellsO in winCells){
//             window.alert("O");
//             console.log("O wins")

//         }
//         else if(playCellsX in winCells){
//             window.alert("X");
//             console.log("X wins")
//         }
//     }
// }
    
    
    
    
    
//     //window.alert(num);
        


// // function checkTie() {
// //     if (num==9){
// //         window.alert("TIE!");
// //         gameActive=false;
// //     }
// // }
    
    
