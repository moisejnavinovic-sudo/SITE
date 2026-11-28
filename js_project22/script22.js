const counter = document.getElementById('counter');
const value = document.getElementById('value');

function increment() {
let result = Number(value.textContent) + 1;
value.textContent = result;}

function decrement() {
let result = Number(value.textContent) - 1;
value.textContent = result;}

plus.onclick = increment;
minus.onclick = decrement;

//console.log('I want a big car'.length);

//let food = 'I do not like cooking but I like eating';
//for (let x = 0; x < food.length; x++) {
//console.log(food[x]);}

//let plane = 'I want to get a journey on a huge Boing 747';
//for (let i = 0; i < plane.length; i ++) {
//console.log(plane[i]);}

//const car = 'Mersedes is the best car in the world';
//for(let w = 0; w < car.length; w ++) {
//console.log(car[w]);}

//const fruit = ['apple', 'orange', 'melon'];
//console.log(fruit[0]);
//console.log(fruit[1]);
//console.log(fruit[2]);

//let animal = ['Grey Cat', 'White Elephant', 'Black Horse', 'Blue Whale'];
//console.log(animal[0]);
//console.log(animal[1]);
//console.log(animal[2]);
//console.log(animal[3]);

//let massive = ['orange', 'apple', 'water'];
//console.log(massive.length);

//const food = ['orange', 'melon', 'watermelon', 'peach', 'appricot'];
//for(let i = 0; i < food.length; i ++) {
//console.log(food[i]);}

//let num = [111, 333, 555, 777, 999, 1111];
//for (let x = 0; x < num.length; x ++) {
//console.log(num[x]);}

//let btn = document.querySelector('#btn');
//btn.addEventListener('click', function(){
//console.log('ЧПОК')});

//let btn = document.querySelector('#btn');
//btn.addEventListener('click', function(event) {
//console.log(event)});

let btn = document.querySelector('#plus');



btn.addEventListener('click', function() {
btn.classList.toggle('active')});


//let btn = document.querySelector('#minus');
//
//btn.addEventListener('click', function() {
//btn.classList.toggle('active')});

//let btn = document.querySelector('#minus');
//btn.addEventListener('click', function() {
//btn.classList.toggle('active')});