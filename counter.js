let sunCount = 0;   
let waterCount = 0; 
let breakCount = 0; 


const displaySun = document.getElementById('sun-value');
const displayWater = document.getElementById('water-value');
const displayBreak = document.getElementById('break-value');

const displayTotal = document.getElementById('total-value');
const displayMessage = document.getElementById('goal-message');


const btnSun = document.getElementById('btn-sun');
const btnWater = document.getElementById('btn-water');
const btnBreak = document.getElementById('btn-break');
const btnReset = document.getElementById('btn-reset'); 


function updateUI() {
    

    const total = sunCount + waterCount + breakCount; 

    displaySun.textContent = sunCount;
    displayWater.textContent = waterCount;
    displayBreak.textContent = breakCount;
    displayTotal.textContent = total;
    

    const goal = 10; 
    if (total >= goal) {
        displayMessage.textContent = "🏆 Objectif bien-être atteint !";
    } else if (total > 0) {
        displayMessage.textContent = `Progression : ${total} actions. Encore ${goal - total} actions à faire.`;
    } else {
        displayMessage.textContent = "Lancez le suivi de vos activités bien-être.";
    }
}



function handleSun() {
    sunCount += 1; 
    updateUI();    
}

function handleWater() {
    waterCount += 1;
    updateUI();          
}

function handleBreak() {
    breakCount += 1;
    updateUI();          
}

function resetTracker() {

    sunCount = 0;
    waterCount = 0;
    breakCount = 0;

    updateUI();
}

btnSun.addEventListener('click', handleSun);
btnWater.addEventListener('click', handleWater);
btnBreak.addEventListener('click', handleBreak); 
btnReset.addEventListener('click', resetTracker);

updateUI();