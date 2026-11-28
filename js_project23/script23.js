const counter = document.getElementById('counter');
const value = document.getElementById('value');



function increment() {
let result = Number(value.textContent) + 1;
value.textContent = result;
}

function decrement() {
let result = Number(value.textContent) -1;
value.textContent = result;}


plus.onclick = increment;
minus.onclick = decrement;


