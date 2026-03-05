let score = 0

let playerSpeed = 1
let playerJump = 1

function animate(){

requestAnimationFrame(animate)

tunnel.position.z += 0.5 * playerSpeed

updatePlayer()

checkCollision()

updateFish()

updateParticles()

updateObstacles()

updatePearls()

updateBoss()

score++

document.getElementById("score").innerText = score

checkPearlCollision()

if(score > 2000 && !boss){
spawnBoss()
}

renderer.render(scene,camera)

}

function startGame(){

playerSpeed = getCharacterSpeed();
playerJump = getCharacterJump();

document.getElementById("mainMenu").style.display="none";

animate();

}

function showTab(tabName) {
    const tabs = document.querySelectorAll('.menuContent');
    const buttons = document.querySelectorAll('.menuTab');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    buttons.forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');
}

function goToCharacterSelection() {
    showTab('characterTab');
    document.querySelector('.menuTab:nth-child(2)').classList.add('active');
}

function gameOver(){

document.getElementById("gameOver").style.display = "block"

document.getElementById("finalScore").innerText = "Score: " + score

}

function restartGame(){

location.reload()

}