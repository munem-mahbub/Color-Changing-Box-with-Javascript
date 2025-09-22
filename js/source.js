var state = true;
var boxOne = document.querySelector(".boxOne");
var btn = document.getElementById("click");
function colorChangeClick(){
    if(state==true){
        boxOne.classList.add("boxTwo");
        state=false;
    }else{
        boxOne.classList.remove("boxTwo");
        state=true;
    }
    // boxOne.classList.add("boxTwo");
    // boxOne.classList.remove("boxTwo");
}
btn.addEventListener("click", colorChangeClick)