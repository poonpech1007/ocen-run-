// PLAYER VARIABLES

let player
let velocityY = 0

let gravity = -0.01
let jumpForce = 0.2

let lane = 0



// CREATE PLAYER

function createPlayer(){

const geometry = new THREE.BoxGeometry(0.6,1,0.6)

const material = new THREE.MeshStandardMaterial({
color:0x00ffff
})

player = new THREE.Mesh(geometry,material)

player.position.set(0,-1,2)

scene.add(player)

}



// MOVE LEFT

function moveLeft(){

if(lane > -1){
lane--
}

}



// MOVE RIGHT

function moveRight(){

if(lane < 1){
lane++
}

}



// UPDATE LANE POSITION

function updateLane(){

player.position.x = lane * 1.5

}



// JUMP SYSTEM

function jump(){

if(player.position.y <= -1){

velocityY = jumpForce * playerJump

}

}



// PLAYER PHYSICS UPDATE

function updatePlayer(){

velocityY += gravity

player.position.y += velocityY

if(player.position.y < -1){

player.position.y = -1
velocityY = 0

}

updateLane()

}

// CHECK COLLISION WITH OBSTACLES

function checkCollision(){

obstacles.forEach(obs=>{

const dx = player.position.x - obs.position.x
const dz = player.position.z - obs.position.z

if(Math.abs(dx) < 0.7 && Math.abs(dz) < 0.7){

gameOver()

}

})

}



// KEYBOARD CONTROLS

document.addEventListener("keydown",(event)=>{

if(event.key === "ArrowLeft"){

moveLeft()

}

if(event.key === "ArrowRight"){

moveRight()

}

if(event.key === "ArrowUp"){

jump()

}

})