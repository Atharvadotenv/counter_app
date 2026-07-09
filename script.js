const decrement = document.getElementById("decrement-button");
const increment = document.getElementById("increment-button");
let val = 0;
const display = document.querySelector(".count h1");
display.textContent = val

decrement.addEventListener('click',()=>{
    val = val-1;
    display.textContent = val;
   
})
increment.addEventListener('click',()=>{
    val = val+1;
    display.textContent = val;
})