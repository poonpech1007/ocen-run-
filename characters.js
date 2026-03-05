// characters.js - Player and character management

let player = null;

const characters = [

{
name:"Diver",
speed:1,
jump:1,
price:0
},

{
name:"Explorer",
speed:1.2,
jump:1,
price:50
},

{
name:"Robot",
speed:1,
jump:1.3,
price:100
},

{
name:"Guardian",
speed:1.5,
jump:1.2,
price:200
}

];

let selectedCharacter = characters[0];

function createPlayer() {
    const geo = new THREE.BoxGeometry(0.3, 0.3, 0.3);
    const mat = new THREE.MeshBasicMaterial({
        color: 0xff00ff
    });
    
    player = new THREE.Mesh(geo, mat);
    player.position.set(0, 0, 0);
    
    scene.add(player);
}

function updatePlayer() {
    if (!player) return;
    
    // Player movement will be handled by input controls
}

// Initialize player on load
createPlayer();
