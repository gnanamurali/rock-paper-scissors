let userscore=0;
let compscore=0;
const choices=document.querySelectorAll(".choice");
const uScore=document.querySelector("#userScore");
const cScore=document.querySelector("#compScore");
const msg=document.querySelector("#msg");

const showWinner=(userWin,userSel,compSel)=>{
    if(userWin===true)
    {
        msg.innerText=`You Won!!, Your ${userSel} beat computer's ${compSel}`;
        msg.style.backgroundColor="green";
        msg.style.color="white";
        userscore++;
        uScore.innerText=userscore;
    }
    else{
        msg.innerText=`Computer Won, Computer's ${compSel} beat your ${userSel}`;
        msg.style.backgroundColor="red";
        msg.style.color="white";
        compscore++;
        cScore.innerText=compscore;

    }

}

const chkWinner=(userSel,compSel)=>{
    if(userSel===compSel)
    {
        msg.innerText=`Game Drawn, Play again`;
        msg.style.backgroundColor="#F6F4F3";
        msg.style.color="black";
    }
    else
    {
        let userWin=true;
        if(userSel==="rock")
        {
            //paper,scissors
            userWin=compSel==="paper" ? false:true;
        }
        else if(userSel==="paper")
        {
            userWin=compSel==="scissors" ? false:true;
        }
        else
        {
            userWin=compSel==="rock" ? false:true

        }
        console.log(userWin===true?"user":"comp","Won");
        showWinner(userWin,userSel,compSel);
    }
}
const compGen=()=>
{
    let choices=['rock','paper','scissors'];
    let ranIdx=Math.floor(Math.random()*3);
    return choices[ranIdx];
}

const playGame=(userSel)=>{
    console.log("user chose:",userSel);
    //Comp choice
    let compSel=compGen();
    console.log("Comp chose:",compSel);
    chkWinner(userSel,compSel);
     
}

choices.forEach((choice) => {

    choice.addEventListener("click",()=>{
        let userSel=choice.getAttribute("id");
        playGame(userSel);

    })
    
});