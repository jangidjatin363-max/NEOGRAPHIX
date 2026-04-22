let scene, camera, renderer, starGeo, stars;
let mouseX = 0, mouseY = 0;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 1;
    camera.rotation.x = Math.PI / 2;

    renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('threejs-canvas').appendChild(renderer.domElement);

    starGeo = new THREE.BufferGeometry();
    let positions = new Float32Array(6000 * 3);
    for(let i=0; i<6000; i++){
        positions[i*3] = Math.random() * 600 - 300;
        positions[i*3+1] = Math.random() * 600 - 300;
        positions[i*3+2] = Math.random() * 600 - 300;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    let starMaterial = new THREE.PointsMaterial({
        color: 0xff0000,
        size: 0.7,
        transparent: true
    });
    stars = new THREE.Points(starGeo, starMaterial);
    scene.add(stars);

    animate();
}
function animate() {
    stars.rotation.y += 0.002;
    // Mouse Parallax movement
    camera.position.x += (mouseX - camera.position.x) * 0.05;
    camera.position.y += (-mouseY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

document.addEventListener('mousemove', onMouseMove, false);
function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

init();