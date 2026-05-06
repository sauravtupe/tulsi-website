/* ============================================================
   TULSI — three-scene.js
   Hero canvas (full viewport) + About canvas (square panel)
   ============================================================ */

(function () {
  'use strict';

  /* ── Colour helpers ─────────────────────────────────── */
  const GOLD   = 0xC9A84C;
  const CRIMSON= 0x8B1A1A;
  const CREAM  = 0xF5EDD8;
  const GREEN  = 0x2D5A27;
  const PALETTE= [GOLD, CRIMSON, CREAM];

  function randPalette() { return PALETTE[Math.floor(Math.random() * PALETTE.length)]; }
  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ================================================================
     HERO SCENE
  ================================================================ */
  function initHeroScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const W = () => canvas.clientWidth;
    const H = () => canvas.clientHeight;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(W(), H());
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    /* Camera */
    const camera = new THREE.PerspectiveCamera(75, W() / H(), 0.1, 100);
    camera.position.set(0, 0, 5);

    /* Mouse parallax target */
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    /* ── Lights ──────────────────────────────────────── */
    scene.add(new THREE.AmbientLight(0x1A1208, 0.6));

    const lightGold = new THREE.PointLight(GOLD, 2.5, 20);
    lightGold.position.set(3, 3, 3);
    scene.add(lightGold);

    const lightCrimson = new THREE.PointLight(CRIMSON, 1.8, 18);
    lightCrimson.position.set(-3, -2, 2);
    scene.add(lightCrimson);

    const lightGreen = new THREE.PointLight(GREEN, 1.2, 15);
    lightGreen.position.set(0, 4, -3);
    scene.add(lightGreen);

    /* ── 800 Floating Particles ──────────────────────── */
    const particleCount = 800;
    const positions = new Float32Array(particleCount * 3);
    const colors    = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3]     = rand(-18, 18);
      positions[i * 3 + 1] = rand(-18, 18);
      positions[i * 3 + 2] = rand(-12, 4);

      const col = new THREE.Color(randPalette());
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color',    new THREE.BufferAttribute(colors,    3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    /* ── Central TorusKnot ───────────────────────────── */
    const knotGeo = new THREE.TorusKnotGeometry(1, 0.3, 128, 16, 2, 3);
    const knotMat = new THREE.MeshPhongMaterial({
      color: GOLD,
      emissive: 0x3A2800,
      shininess: 90,
      specular: new THREE.Color(GOLD).multiplyScalar(0.5),
    });
    const torusKnot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(torusKnot);

    /* ── Wireframe Sphere ────────────────────────────── */
    const wireSphereGeo = new THREE.SphereGeometry(2.2, 16, 16);
    const wireSphereMat = new THREE.MeshBasicMaterial({
      color: CREAM,
      wireframe: true,
      transparent: true,
      opacity: 0.055,
    });
    const wireSphere = new THREE.Mesh(wireSphereGeo, wireSphereMat);
    scene.add(wireSphere);

    /* ── 6 Orbiting Spheres ──────────────────────────── */
    const orbiters = [];
    const orbitParams = [
      { radius: 2.6, speed: 0.45, y: 0.3,  color: GOLD,    size: 0.09 },
      { radius: 3.2, speed: 0.28, y: -0.4, color: CRIMSON, size: 0.11 },
      { radius: 3.8, speed: 0.62, y: 0.5,  color: CREAM,   size: 0.07 },
      { radius: 2.9, speed: 0.38, y: -0.2, color: GOLD,    size: 0.08 },
      { radius: 4.2, speed: 0.52, y: 0.15, color: CRIMSON, size: 0.10 },
      { radius: 3.5, speed: 0.33, y: -0.6, color: CREAM,   size: 0.09 },
    ];

    orbitParams.forEach((p, idx) => {
      const geo = new THREE.SphereGeometry(p.size, 12, 12);
      const mat = new THREE.MeshPhongMaterial({
        color: p.color,
        emissive: new THREE.Color(p.color).multiplyScalar(0.2),
        shininess: 60,
      });
      const mesh = new THREE.Mesh(geo, mat);
      scene.add(mesh);
      orbiters.push({ mesh, ...p, angle: (idx / 6) * Math.PI * 2 });
    });

    /* ── Resize ──────────────────────────────────────── */
    function onResize() {
      camera.aspect = W() / H();
      camera.updateProjectionMatrix();
      renderer.setSize(W(), H());
    }
    window.addEventListener('resize', onResize);

    /* ── Animation Loop ──────────────────────────────── */
    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      t += 0.01;

      /* Rotate TorusKnot */
      torusKnot.rotation.x += 0.003;
      torusKnot.rotation.y += 0.004;

      /* Rotate wireframe sphere slowly */
      wireSphere.rotation.y += 0.001;
      wireSphere.rotation.x += 0.0005;

      /* Drift particles */
      particles.rotation.y += 0.0003;
      particles.rotation.x += 0.0001;

      /* Orbit spheres */
      orbiters.forEach((o) => {
        o.angle += o.speed * 0.01;
        o.mesh.position.set(
          Math.cos(o.angle) * o.radius,
          Math.sin(o.angle * 0.7) * o.radius * o.y + Math.sin(t * 0.5) * 0.15,
          Math.sin(o.angle) * o.radius * 0.6
        );
      });

      /* Pulsing lights */
      lightGold.intensity   = 2.5 + Math.sin(t * 0.9) * 0.5;
      lightCrimson.intensity= 1.8 + Math.sin(t * 1.3 + 1) * 0.4;

      /* Mouse parallax (lerp camera) */
      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ================================================================
     ABOUT SCENE
  ================================================================ */
  function initAboutScene() {
    const canvas = document.getElementById('about-canvas');
    if (!canvas) return;

    /* Size canvas to its container — with 400px fallback for zero-layout */
    function size() {
      const rect = canvas.parentElement ? canvas.parentElement.getBoundingClientRect() : {};
      const w = rect.width || 400;
      return Math.min(w, 460);
    }

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const s = size();
    renderer.setSize(s, s, false); /* false = don't override CSS width/height */

    const scene  = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 50);
    camera.position.set(0, 0, 4.5);

    /* Lights */
    scene.add(new THREE.AmbientLight(0x1A1208, 0.5));
    const lg = new THREE.PointLight(GOLD,   2, 12); lg.position.set(2, 2, 2); scene.add(lg);
    const lc = new THREE.PointLight(CRIMSON,1.5,10); lc.position.set(-2,-1,2); scene.add(lc);

    /* 300 particles */
    const n = 300;
    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      pos[i*3]   = rand(-8, 8);
      pos[i*3+1] = rand(-8, 8);
      pos[i*3+2] = rand(-6, 2);
      const c = new THREE.Color(randPalette());
      col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute('color',    new THREE.BufferAttribute(col, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.06, vertexColors: true, transparent: true, opacity: 0.8 });
    scene.add(new THREE.Points(pGeo, pMat));

    /* Central Torus */
    const torusGeo = new THREE.TorusGeometry(1, 0.35, 32, 80);
    const torusMat = new THREE.MeshPhongMaterial({
      color: GOLD,
      emissive: 0x3A2800,
      shininess: 100,
      specular: new THREE.Color(GOLD).multiplyScalar(0.4),
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    scene.add(torus);

    /* Wireframe ring */
    const ringGeo = new THREE.TorusGeometry(1.7, 0.01, 4, 80);
    const ringMat = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.12 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    scene.add(ring);

    /* Resize */
    window.addEventListener('resize', () => {
      const ns = size();
      renderer.setSize(ns, ns, false);
    });

    /* Animate */
    let t = 0;
    function animate() {
      requestAnimationFrame(animate);
      t += 0.01;
      torus.rotation.x += 0.006;
      torus.rotation.y += 0.004;
      ring.rotation.z  += 0.008;
      ring.rotation.y  += 0.003;
      lg.intensity = 2 + Math.sin(t * 0.8) * 0.6;
      renderer.render(scene, camera);
    }
    animate();
  }

  /* ── Boot ────────────────────────────────────────────── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { initAboutScene(); });
  } else {
    initAboutScene();
  }

})();
