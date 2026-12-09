import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function NeuralSculpture() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.8);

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

    // Studio Lighting
    const amb = new THREE.AmbientLight(0xFFFBF0, 1.4);
    scene.add(amb);

    const dir = new THREE.DirectionalLight(0xFFFFFF, 1.6);
    dir.position.set(3, 4, 3);
    scene.add(dir);

    // Materials Palette
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.35, metalness: 0.6 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.3 });

    // Multi-Layer Neural Network Graph Nodes
    const layers = [
      [-1.8, [-0.9, -0.3, 0.3, 0.9]], // Input layer (4 nodes)
      [-0.6, [-1.2, -0.6, 0.0, 0.6, 1.2]], // Hidden Conv Block 1 (5 nodes)
      [0.6, [-0.9, -0.3, 0.3, 0.9]], // Early Exit / Hidden 2 (4 nodes)
      [1.8, [-0.4, 0.4]] // Output decision heads (2 nodes)
    ];

    const nodeMeshes = [];
    const nodeCoords = [];

    layers.forEach(([x, yList], lIdx) => {
      yList.forEach((y, nIdx) => {
        const isYellow = (lIdx === 1 && nIdx === 2) || (lIdx === 2 && nIdx === 1);
        const isLavender = lIdx === 2 || lIdx === 3;
        const mat = isYellow ? yellowMat : isLavender ? lavenderMat : blackMat;

        const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), mat);
        sphere.position.set(x, y, (Math.random() - 0.5) * 0.4);
        group.add(sphere);
        nodeMeshes.push(sphere);
        nodeCoords.push({ layer: lIdx, pos: sphere.position });
      });
    });

    // Connecting Synapses
    const linePoints = [];
    for (let i = 0; i < nodeCoords.length; i++) {
      for (let j = 0; j < nodeCoords.length; j++) {
        if (nodeCoords[j].layer === nodeCoords[i].layer + 1) {
          if (Math.random() > 0.35) {
            linePoints.push(nodeCoords[i].pos);
            linePoints.push(nodeCoords[j].pos);
          }
        }
      }
    }

    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x171717, transparent: true, opacity: 0.3 });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lines);

    // Mouse Parallax
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseX = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.35;
      mouseY = -(((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.25;
    };

    container.addEventListener('mousemove', handleMouseMove);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (mouseX - group.rotation.y) * 0.05 + 0.003;
      group.rotation.x += (mouseY - group.rotation.x) * 0.05;

      nodeMeshes.forEach((m, idx) => {
        m.position.z += Math.sin(t * 2 + idx) * 0.001;
      });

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
      lineGeo.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '320px', backgroundColor: '#F6F3DE', borderRadius: '12px', border: '2px solid #171717', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-lavender)',
        border: '1.5px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 10px',
        fontWeight: '600'
      }}>
        [ MULTI-EXIT CNN ARCHITECTURE // 3D ]
      </div>
    </div>
  );
}

