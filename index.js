let lbpTo$ = document.getElementById("lbp to d");
let $Tolbp =document.getElementById("d to lbp");

let result =document.getElementById("result");

let textbox =document.getElementById("textbox");
let convertButton = document.getElementById("covertButton");
let diposit;
function convert(){
if($Tolbp.checked){
    diposit=Number(textbox.value);
    diposit= diposit*89500;

result.textContent = diposit+" LBP";

;
}else if(lbpTo$.checked ){
    diposit=Number(textbox.value);
diposit=diposit/89500

result.textContent = diposit+" $";
}
else{ result.textContent = "ERORR TRY AGAIN";}
}