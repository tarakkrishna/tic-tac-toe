let btn=document.querySelectorAll(".btn");
let resetbtn=document.querySelector(".reset");
let msg=document.querySelector(".msg-box");
let msg_text=document.querySelector(".msg");

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let turn=true;
let clicks=0;

resetbtn.addEventListener("click",reset);

btn.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        clicks++;
        if (clicks===9){
            msg_text.innerText="Draw";
            msg.style.display="block";
        }
        if(turn){
            btn.innerText="X";
            turn=false;
        }
        else{
            btn.innerText="O";
            turn=true;
        }
        btn.disabled=true;

        checkwinner();
    })
})

function checkwinner(){
    for(let pattern of winpatterns){
        let pos1=btn[pattern[0]].innerText;
        let pos2=btn[pattern[1]].innerText;
        let pos3=btn[pattern[2]].innerText;

        if (pos1!="" && pos2!="" && pos3!=""){
            if (pos1 === pos2 && pos2===pos3){
                winner(pos1);
            }
        }
    }
}

function reset(){
    clicks=0;
    for(let bt of btn){
        bt.innerText="";
        bt.disabled=false;
        turn=true;
        msg.style.display="none";
    }
}

function winner(winner){
    msg_text.innerText="Congratulations "+ winner + " wins";
    msg.style.display="block";
    clicks=0;
    for (let bt of btn){
        bt.disabled=true;
    }
    resetbtn.innerHTML="New Game";
}