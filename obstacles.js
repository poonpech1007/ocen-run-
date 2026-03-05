// obstacles.js - Obstacle management

const obstacles = [];

function createObstacle() {
    const geo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const mat = new THREE.MeshBasicMaterial({
        color: 0xff0000
    });

    const obstacle = new THREE.Mesh(geo, mat);

    obstacle.position.x = (Math.random() - 0.5) * 8;
    obstacle.position.y = (Math.random() - 0.5) * 5;
    obstacle.position.z = -50;

    scene.add(obstacle);
    obstacles.push(obstacle);
}

for (let i = 0; i < 15; i++) {
    createObstacle();
}

function updateObstacles() {
    obstacles.forEach(obs => {
        obs.position.z += 0.4;

        if (obs.position.z > 5) {
            obs.position.z = -50;
            obs.position.x = (Math.random() - 0.5) * 8;
            obs.position.y = (Math.random() - 0.5) * 5;
        }
    });
}
