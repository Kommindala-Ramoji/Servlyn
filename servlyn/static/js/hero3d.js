/**
 * SERVLYN Interactive 3D Architectural Home Scene (Three.js)
 */
(function initHero3D() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const container = canvas.parentElement;
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    42,
    container.clientWidth / Math.max(container.clientHeight, 1),
    0.1,
    100
  );
  camera.position.set(4.2, 3.2, 5.4);
  camera.lookAt(0, 0.35, 0);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (err) {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);

  // Studio Lighting
  const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(5, 8, 6);
  scene.add(keyLight);

  const cyanRim = new THREE.PointLight(0x22d3ee, 2.2, 16);
  cyanRim.position.set(-4, 2.5, 3);
  scene.add(cyanRim);

  const violetRim = new THREE.PointLight(0x8b5cf6, 2.0, 16);
  violetRim.position.set(4, 1.5, -3);
  scene.add(violetRim);

  // Root Pivot Group
  const houseGroup = new THREE.Group();
  scene.add(houseGroup);

  // Floating Base Platform
  const platformMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.28,
    metalness: 0.55,
  });
  const platform = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.26, 3.2), platformMat);
  platform.position.y = -0.55;
  houseGroup.add(platform);

  // Neon Base Rim
  const rimMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
  const baseRim = new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.05, 3.26), rimMat);
  baseRim.position.y = -0.43;
  houseGroup.add(baseRim);

  // Main House Body (Modern White/Slate)
  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.35,
    metalness: 0.1,
  });
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.35, 1.9), wallMat);
  mainBody.position.set(-0.2, 0.25, 0);
  houseGroup.add(mainBody);

  // Secondary Royal Blue Wing
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x2563eb,
    roughness: 0.28,
    metalness: 0.32,
  });
  const sideWing = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.95, 1.45), wingMat);
  sideWing.position.set(0.95, 0.05, 0.18);
  houseGroup.add(sideWing);

  // Architectural Pitched Roof (Prism via 4-sided Cone)
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.38,
    metalness: 0.45,
  });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.95, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.set(-0.2, 1.38, 0);
  houseGroup.add(roof);

  // Wing Flat Roof Trim (Violet accent)
  const wingRoofMat = new THREE.MeshStandardMaterial({
    color: 0x7c3aed,
    roughness: 0.3,
    metalness: 0.4,
  });
  const wingRoof = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.1, 1.56), wingRoofMat);
  wingRoof.position.set(0.95, 0.56, 0.18);
  houseGroup.add(wingRoof);

  // Glowing Cyan Glass Windows & Door
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x22d3ee,
    emissive: 0x0891b2,
    emissiveIntensity: 0.65,
    roughness: 0.1,
    metalness: 0.8,
  });

  const frontWindow1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.06), glassMat);
  frontWindow1.position.set(-0.62, 0.42, 0.96);
  houseGroup.add(frontWindow1);

  const frontWindow2 = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.06), glassMat);
  frontWindow2.position.set(0.95, 0.12, 0.91);
  houseGroup.add(frontWindow2);

  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.35,
    metalness: 0.4,
  });
  const frontDoor = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.07), doorMat);
  frontDoor.position.set(0.18, -0.06, 0.96);
  houseGroup.add(frontDoor);

  // Orbiting Tech Ring
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.45,
    roughness: 0.2,
    metalness: 0.75,
  });
  const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.032, 16, 90), ringMat);
  orbitRing.rotation.x = Math.PI / 2.35;
  orbitRing.rotation.y = 0.28;
  scene.add(orbitRing);

  // Floating 3D Geometric Service Orbs
  const floaters = [];
  const orbColors = [0x22d3ee, 0x8b5cf6, 0x3b82f6, 0x34d399];
  const orbCoords = [
    [-2.0, 1.35, 0.7],
    [2.1, 1.15, -0.4],
    [-1.65, -0.1, -1.5],
    [1.85, 0.2, 1.5],
  ];

  orbCoords.forEach((pos, idx) => {
    const geom = idx % 2 === 0
      ? new THREE.OctahedronGeometry(0.18, 0)
      : new THREE.IcosahedronGeometry(0.16, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: orbColors[idx],
      emissive: orbColors[idx],
      emissiveIntensity: 0.35,
      roughness: 0.2,
      metalness: 0.6,
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    scene.add(mesh);
    floaters.push({ mesh, baseY: pos[1], phase: idx * 1.4 });
  });

  // Mouse Parallax Tracking
  let targetRotY = -0.35;
  let targetRotX = 0.08;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = -0.35 + nx * 0.42;
    targetRotX = 0.08 + ny * 0.18;
  });

  container.addEventListener('mouseleave', () => {
    targetRotY = -0.35;
    targetRotX = 0.08;
  });

  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = Math.max(container.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    houseGroup.rotation.y += (targetRotY - houseGroup.rotation.y) * 0.06;
    houseGroup.rotation.x += (targetRotX - houseGroup.rotation.x) * 0.06;
    houseGroup.position.y = Math.sin(t * 1.3) * 0.09;

    orbitRing.rotation.z = t * 0.25;

    floaters.forEach((item) => {
      item.mesh.position.y = item.baseY + Math.sin(t * 1.8 + item.phase) * 0.16;
      item.mesh.rotation.x += 0.012;
      item.mesh.rotation.y += 0.016;
    });

    renderer.render(scene, camera);
  }

  animate();
})();
