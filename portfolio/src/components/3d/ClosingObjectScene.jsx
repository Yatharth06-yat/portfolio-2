import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ClosingObjectScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Revolving Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 24, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x1A1F26,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0x0E1216,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // Wireframe Overlay
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const wireMesh = new THREE.Mesh(knotGeo, wireMat);
    group.add(wireMesh);

    // Orbiting Ring
    const ringGeo = new THREE.TorusGeometry(2.1, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      transparent: true,
      opacity: 0.4
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    group.add(ringMesh);

    // Lighting
    const amb = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(amb);

    const dir1 = new THREE.DirectionalLight(0xD5FF3F, 1.8);
    dir1.position.set(4, 4, 3);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0x3060ff, 0.8);
    dir2.position.set(-4, -4, -3);
    scene.add(dir2);

    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    container.addEventListener('mousemove', handleMouseMove);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.x = t * 0.3 + mouseY * 0.4;
      group.rotation.y = t * 0.4 + mouseX * 0.5;

      ringMesh.rotation.z = -t * 0.2;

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
      knotGeo.dispose();
      knotMat.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '340px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}

