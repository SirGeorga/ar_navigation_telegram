const tg = window.Telegram.WebApp;
tg.expand();

const video = document.getElementById('camera');
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
const scene = new THREE.Scene();
const camera3D = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 100);
const loader = new THREE.GLTFLoader();

let arrow;

// Инициализация камеры
navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
  .then(stream => { video.srcObject = stream; })
  .catch(err => alert('Camera access denied: ' + err.message));

// Загрузка стрелки
loader.load('assets/arrow.glb', (gltf) => {
  arrow = gltf.scene;
  arrow.scale.set(0.5, 0.5, 0.5);
  scene.add(arrow);
});

// Слушаем вращение телефона
let alpha = 0, beta = 0, gamma = 0;
window.addEventListener('deviceorientation', (event) => {
  alpha = event.alpha || 0;
  beta = event.beta || 0;
  gamma = event.gamma || 0;
});

// Анимация
function animate() {
  requestAnimationFrame(animate);
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (arrow) {
    arrow.rotation.y = THREE.MathUtils.degToRad(alpha);
  }
  renderer.render(scene, camera3D);
}
animate();

// Telegram кнопки
document.getElementById('start').onclick = () => tg.MainButton.setText('Navigation started').show();
document.getElementById('finish').onclick = () => tg.MainButton.setText('Quest complete!').show();
