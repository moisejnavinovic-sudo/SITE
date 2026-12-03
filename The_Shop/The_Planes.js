const counter = document.getElementById('counter');
const value = document.getElementById('value');

const price = document.querySelector('.price');
let cost = 700000000;

function increment() {
let result = Number(value.textContent) + 1;
value.textContent = result;
price.textContent = Number(value.textContent) * cost + '$';}


function decrement() {
if(Number(value.textContent) > 1) {
let result = Number(value.textContent) - 1;
value.textContent = result;}
price.textContent = Number(value.textContent) * cost + '$';
}

plus.onclick = increment;
minus.onclick = decrement;

const size = document.querySelector('.size');
size.addEventListener('click', function (event) {
let clickTarget = event.target;
let currentActive = document.querySelector('.active');
if (clickTarget.classList.contains('medium')) {
cost = 700000000;

price.textContent = Number(value.textContent) * cost + '$';
clickTarget.classList.add('active');
currentActive.classList.remove('active')
 } else if (clickTarget.classList.contains('large')){
 cost = 900000000;
 price.textContent = Number(value.textContent) * cost + '$';
 clickTarget.classList.add('active');
 currentActive.classList.remove('active')
 };
 });

/////////////////////

 const counter1 = document.getElementById('counter1');
 const value1 = document.getElementById('value1');


const price1 = document.querySelector('.price1');
let cost1 = 500000000;


 function increment1 () {
 let result1 = Number(value1.textContent) + 1;
 value1.textContent = result1;
 price1.textContent = Number(value1.textContent) * cost1 + '$';
 }

 function decrement1 () {
 if(Number(value1.textContent) > 1){
 let result1 = Number(value1.textContent) - 1;
 value1.textContent = result1;}
 price1.textContent = Number(value1.textContent) * cost1 + '$';
 }
 plus1.onclick = increment1;
 minus1.onclick = decrement1;

 //

 const size1 = document.querySelector('.size1');
 size1.addEventListener('click', function (event) {
 let clickTarget = event.target;
 let currentActive = document.querySelector('.active1');
 if (clickTarget.classList.contains('medium1')){
 cost1 = 500000000;
 price1.textContent = Number(value1.textContent) * cost1 + '$';
 clickTarget.classList.add('active1');
 currentActive.classList.remove('active1')
 } else if (clickTarget.classList.contains('large1')) {
 cost1 = 700000000;
 price1.textContent = Number(value1.textContent) * cost1 + '$';
 clickTarget.classList.add('active1');
 currentActive.classList.remove('active1')
 };
 });


const counter2 = document.getElementById('counter2');
const value2 = document.getElementById('value2');

const price2 = document.querySelector('.price2');
let cost2 = 650000000;

function increment2 () {
let result2 = Number(value2.textContent) + 1;
value2.textContent = result2;
price2.textContent = Number(value2.textContent) * cost2 + '$';}

function decrement2 () {
if(Number(value2.textContent) > 1) {
let result2 = Number(value2.textContent) - 1;
value2.textContent = result2;}
price2.textContent = Number(value2.textContent) * cost2 + '$';}

plus2.onclick = increment2;
minus2.onclick = decrement2;

const size2 = document.querySelector('.size2');
size2.addEventListener('click', function (event) {
let clickTarget = event.target;
let currentActive = document.querySelector('.active2');
if (clickTarget.classList.contains('medium2')){
cost2 = 650000000;
price2.textContent = Number(value2.textContent) * cost2 + '$';
clickTarget.classList.add('active2');
currentActive.classList.remove('active2')
} else if (clickTarget.classList.contains('large2')){
cost2 = 800000000;
price2.textContent = Number(value2.textContent) * cost2 + '$';
clickTarget.classList.add('active2');
currentActive.classList.remove('active2')
};
});




