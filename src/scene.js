import * as THREE from 'three';

export function initScene() {
  const canvas = document.getElementById('bg-canvas');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x030014, 1);

  // ========== STARFIELD ==========
  const starCount = 3000;
  const starGeo = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);
  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    starSizes[i] = Math.random() * 2 + 0.5;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeo.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

  const starMat = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 0.3,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Second starfield layer (warm color)
  const starGeo2 = new THREE.BufferGeometry();
  const starPositions2 = new Float32Array(1500 * 3);
  for (let i = 0; i < 1500; i++) {
    starPositions2[i * 3] = (Math.random() - 0.5) * 250;
    starPositions2[i * 3 + 1] = (Math.random() - 0.5) * 250;
    starPositions2[i * 3 + 2] = (Math.random() - 0.5) * 250;
  }
  starGeo2.setAttribute('position', new THREE.BufferAttribute(starPositions2, 3));
  const starMat2 = new THREE.PointsMaterial({
    color: 0xb300ff,
    size: 0.2,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });
  const stars2 = new THREE.Points(starGeo2, starMat2);
  scene.add(stars2);

  // ========== FLOATING WIREFRAMES ==========
  const wireframes = [];

  // Icosahedron
  const icoGeo = new THREE.IcosahedronGeometry(3, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.15,
  });
  const ico = new THREE.Mesh(icoGeo, wireMat);
  ico.position.set(-15, 5, -10);
  scene.add(ico);
  wireframes.push({ mesh: ico, rotSpeed: { x: 0.003, y: 0.005 }, floatSpeed: 0.8, floatAmp: 2 });

  // Torus
  const torusGeo = new THREE.TorusGeometry(4, 0.8, 16, 50);
  const torusMat = new THREE.MeshBasicMaterial({
    color: 0xb300ff,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
  });
  const torus = new THREE.Mesh(torusGeo, torusMat);
  torus.position.set(18, -3, -15);
  scene.add(torus);
  wireframes.push({ mesh: torus, rotSpeed: { x: 0.004, y: 0.002 }, floatSpeed: 0.6, floatAmp: 3 });

  // Octahedron
  const octGeo = new THREE.OctahedronGeometry(2.5, 0);
  const octMat = new THREE.MeshBasicMaterial({
    color: 0xff0080,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
  });
  const oct = new THREE.Mesh(octGeo, octMat);
  oct.position.set(10, 12, -20);
  scene.add(oct);
  wireframes.push({ mesh: oct, rotSpeed: { x: 0.002, y: 0.006 }, floatSpeed: 1.0, floatAmp: 1.5 });

  // Dodecahedron
  const dodGeo = new THREE.DodecahedronGeometry(2, 0);
  const dodMat = new THREE.MeshBasicMaterial({
    color: 0x00f0ff,
    wireframe: true,
    transparent: true,
    opacity: 0.1,
  });
  const dod = new THREE.Mesh(dodGeo, dodMat);
  dod.position.set(-12, -10, -12);
  scene.add(dod);
  wireframes.push({ mesh: dod, rotSpeed: { x: 0.005, y: 0.003 }, floatSpeed: 0.9, floatAmp: 2.5 });

  // Torus Knot
  const tkGeo = new THREE.TorusKnotGeometry(2, 0.5, 64, 8);
  const tkMat = new THREE.MeshBasicMaterial({
    color: 0xb300ff,
    wireframe: true,
    transparent: true,
    opacity: 0.08,
  });
  const tk = new THREE.Mesh(tkGeo, tkMat);
  tk.position.set(-20, 15, -25);
  scene.add(tk);
  wireframes.push({ mesh: tk, rotSpeed: { x: 0.001, y: 0.004 }, floatSpeed: 0.5, floatAmp: 3 });

  // ========== PARTICLE RING ==========
  const ringCount = 500;
  const ringGeo = new THREE.BufferGeometry();
  const ringPositions = new Float32Array(ringCount * 3);
  for (let i = 0; i < ringCount; i++) {
    const angle = (i / ringCount) * Math.PI * 2;
    const radius = 20 + (Math.random() - 0.5) * 3;
    ringPositions[i * 3] = Math.cos(angle) * radius;
    ringPositions[i * 3 + 1] = (Math.random() - 0.5) * 2;
    ringPositions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  ringGeo.setAttribute('position', new THREE.BufferAttribute(ringPositions, 3));
  const ringMat = new THREE.PointsMaterial({
    color: 0xff0080,
    size: 0.15,
    transparent: true,
    opacity: 0.5,
  });
  const ring = new THREE.Points(ringGeo, ringMat);
  ring.position.z = -20;
  scene.add(ring);

  // ========== GRID PLANE ==========
  const gridHelper = new THREE.GridHelper(100, 40, 0x00f0ff, 0x00f0ff);
  gridHelper.material.opacity = 0.05;
  gridHelper.material.transparent = true;
  gridHelper.position.y = -15;
  scene.add(gridHelper);

  // ========== MOUSE TRACKING ==========
  const mouse = { x: 0, y: 0 };
  const targetCam = { x: 0, y: 0 };

  document.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // ========== RESIZE ==========
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // ========== SCROLL-BASED CAMERA ==========
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  });

  // ========== ANIMATE ==========
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Stars rotation
    stars.rotation.y += 0.0002;
    stars.rotation.x += 0.0001;
    stars2.rotation.y -= 0.0003;
    stars2.rotation.x -= 0.0001;

    // Ring rotation
    ring.rotation.y += 0.002;
    ring.rotation.x = Math.sin(elapsed * 0.3) * 0.1;

    // Wireframes float & rotate
    wireframes.forEach((wf) => {
      wf.mesh.rotation.x += wf.rotSpeed.x;
      wf.mesh.rotation.y += wf.rotSpeed.y;
      wf.mesh.position.y += Math.sin(elapsed * wf.floatSpeed) * 0.01 * wf.floatAmp;
    });

    // Mouse parallax
    targetCam.x += (mouse.x * 3 - targetCam.x) * 0.02;
    targetCam.y += (mouse.y * 2 - targetCam.y) * 0.02;
    camera.position.x = targetCam.x;
    camera.position.y = targetCam.y;

    // Scroll-based camera Z movement
    camera.position.z = 30 + scrollY * 0.005;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();
}
