function func(){
    
    let secretnumber =Math.floor(Math.random() *20) +1;
    let userinput =Number(document.getElementById("Guess").value)
    let r=""
    if(userinput ==secretnumber){
        r="win"
    }
    else if (userinput !==secretnumber){
        r="loss"
    }
    else{
        r="Error"
    }
    document.getElementById("message").innerHTML=`Random Number ${secretnumber} ${r}`
}