import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroSculpture() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 550;

    const scene = new THREE.Scene();
    scene.background = null; // transparent over cream background

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xFFFBF0, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xFFFFFF, 1.8);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xE5D4FF, 0.8);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    // Materials Palette matching reference:
    const blackMat = new THREE.MeshStandardMaterial({
      color: 0x171717,
      metalness: 0.65,
      roughness: 0.3,
    });

    const lavenderMat = new THREE.MeshStandardMaterial({
      color: 0xD9B9FA,
      metalness: 0.15,
      roughness: 0.45,
    });

    const yellowMat = new THREE.MeshStandardMaterial({
      color: 0xF0B83D,
      metalness: 0.2,
      roughness: 0.35,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x171717,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    // 1. Central Floating Black Cube with beveled structure
    const cubeGeo = new THREE.BoxGeometry(1.25, 1.25, 1.25);
    const cubeMesh = new THREE.Mesh(cubeGeo, blackMat);
    cubeMesh.castShadow = true;
    mainGroup.add(cubeMesh);

    // Cube wireframe outline
    const cubeWire = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.35, 1.35), wireMat);
    cubeMesh.add(cubeWire);

    // 2. Rotating Interlocking Torus Rings (Black metallic & Lavender)
    const ring1Geo = new THREE.TorusGeometry(1.9, 0.045, 16, 80);
    const ring1 = new THREE.Mesh(ring1Geo, blackMat);
    ring1.rotation.x = Math.PI / 3;
    mainGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.6, 0.035, 16, 80);
    const ring2 = new THREE.Mesh(ring2Geo, lavenderMat);
    ring2.rotation.y = Math.PI / 4;
    mainGroup.add(ring2);

    // 3. Orbiting Lavender Spheres
    const sphereGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const spheres = [];
    const spherePositions = [
      [1.6, 0.8, -0.4],
      [-1.5, -0.9, 0.6],
      [0.2, 1.8, 0.5],
      [-1.4, 1.2, -0.6]
    ];

    spherePositions.forEach((pos) => {
      const s = new THREE.Mesh(sphereGeo, lavenderMat);
      s.position.set(...pos);
      s.castShadow = true;
      mainGroup.add(s);
      spheres.push(s);
    });

    // 4. Yellow Accent Cylinders & Miniature Chip
    const chipGroup = new THREE.Group();
    const chipBase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.55), blackMat);
    const chipCore = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.3), yellowMat);
    chipGroup.add(chipBase);
    chipGroup.add(chipCore);
    chipGroup.position.set(0.9, -1.2, 0.8);
    chipGroup.rotation.set(0.4, 0.6, 0.2);
    mainGroup.add(chipGroup);

    // Small yellow marker pin
    const yellowPin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.4, 16), yellowMat);
    yellowPin.position.set(-0.7, 1.3, 0.8);
    yellowPin.rotation.z = Math.PI / 6;
    mainGroup.add(yellowPin);

    // 5. Connecting Rods & Nodes (Linear computational scaffolding)
    const rods = [];
    for (let i = 0; i < 4; i++) {
      const rodGeo = new THREE.CylinderGeometry(0.015, 0.015, 2.2, 8);
      const rod = new THREE.Mesh(rodGeo, blackMat);
      rod.rotation.set(Math.PI / (i + 2), Math.PI / (i + 1.5), 0);
      mainGroup.add(rod);
      rods.push(rod);
    }

    // Shadow catcher plane on bottom
    const shadowGeo = new THREE.PlaneGeometry(8, 8);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.12 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = -2.5;
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetX = x * 0.4;
      targetY = y * 0.3;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth slow rotation + mouse parallax lerp
      mainGroup.rotation.y += (targetX - mainGroup.rotation.y) * 0.05 + 0.003;
      mainGroup.rotation.x += (targetY - mainGroup.rotation.x) * 0.05;

      // Subtle breathing oscillations
      cubeMesh.rotation.y = t * 0.3;
      cubeMesh.rotation.x = t * 0.2;
      cubeMesh.position.y = Math.sin(t * 1.5) * 0.08;

      ring1.rotation.z = t * 0.25;
      ring2.rotation.x = -t * 0.2;

      spheres.forEach((s, idx) => {
        s.position.y += Math.sin(t * 2 + idx) * 0.003;
      });

      chipGroup.rotation.y = t * 0.4;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      cubeGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      sphereGeo.dispose();
      shadowGeo.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '480px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      {/* Editorial floating note */}
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-lavender)',
        border: '1px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 10px',
        boxShadow: '2px 2px 0 var(--color-black)',
        pointerEvents: 'none'
      }}>
        [ PHYSICAL COMPUTATIONAL SCULPTURE // 3D ]
      </div>
    </div>
  );
}

