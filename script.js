const min = 1
const max = 6
const button = document.getElementById("clicker")
let randomNum; 

button.onclick = function(){
    randomNum = Math.floor(Math.random() * max) + min;
    RandomLabel.textContent = randomNum; 
}
