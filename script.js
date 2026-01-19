let E1 = document.getElementById('counter1');
let E2 = document.getElementById('status');
let count = 0;


function logic(){
    if(count >0){
    E1.style.color = "green";
   }
   else if(count <0){
    E1.style.color = "red";
   }
   else{
    E1.style.color = "black";
   }
}
function inc() {
    count += 1;
   E1.textContent = count;  
   E2.textContent = "You are increasing the count";
   logic();
   
}

function dec() {
    count -= 1;
    E1.textContent = count;
    E2.textContent = "You are decreasing the count";
    logic();

}
function reset(){
    E1.textContent = 0;
    count = 0;
    logic();
    E2.textContent = "You are currently doing nothing";
}
