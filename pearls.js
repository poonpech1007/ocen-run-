// pearls.js - Collectible pearls system

const pearls = [];

function createPearl() {
    const geo = new THREE.SphereGeometry(0.2, 16, 16);
    const mat = new THREE.MeshBasicMaterial({
        color: 0xffff00
    });

    const pearl = new THREE.Mesh(geo, mat);

    pearl.position.x = (Math.random() - 0.5) * 8;
    pearl.position.y = (Math.random() - 0.5) * 5;
    pearl.position.z = -50;

    scene.add(pearl);
    pearls.push(pearl);
}

for (let i = 0; i < 10; i++) {
    createPearl();
}

function updatePearls() {
    pearls.forEach((pearl, index) => {
        pearl.position.z += 0.3;

        if (pearl.position.z > 5) {
            scene.remove(pearl);
            pearls.splice(index, 1);
            createPearl();
        }
    });
}

function checkPearlCollision() {
    pearls.forEach((pearl, index) => {
        const dx = player.position.x - pearl.position.x;
        const dy = player.position.y - pearl.position.y;
        const dz = player.position.z - pearl.position.z;

        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(dz) < 0.5) {
            score += 100;
            scene.remove(pearl);
            pearls.splice(index, 1);
            createPearl();
        }
    });
}
