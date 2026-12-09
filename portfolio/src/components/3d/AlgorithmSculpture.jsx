import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function AlgorithmSculpture() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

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

    const dir = new THREE.DirectionalLight(0xFFFFFF, 1.8);
    dir.position.set(3, 4, 3);
    scene.add(dir);

    // Color Palette
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.35, metalness: 0.5 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.3 });

    // 1. Array / Stack Blocks (Vertical Stack)
    const stackCubes = [];
    for (let i = 0; i < 4; i++) {
      const geo = new THREE.BoxGeometry(0.8, 0.22, 0.8);
      const mat = i === 3 ? yellowMat : i % 2 === 0 ? blackMat : lavenderMat;
      const cube = new THREE.Mesh(geo, mat);
      cube.position.set(-1.6, -0.6 + i * 0.35, 0);
      group.add(cube);
      stackCubes.push(cube);
    }

    // 2. Binary Tree Nodes (Root + 2 Children + 4 Leaves)
    const treeNodes = [
      { pos: [1.2, 1.2, 0], mat: yellowMat, r: 0.2 }, // Root
      { pos: [0.6, 0.3, 0], mat: lavenderMat, r: 0.16 }, // Left child
      { pos: [1.8, 0.3, 0], mat: blackMat, r: 0.16 }, // Right child
      { pos: [0.2, -0.6, 0], mat: blackMat, r: 0.14 },
      { pos: [0.9, -0.6, 0], mat: yellowMat, r: 0.14 },
      { pos: [1.5, -0.6, 0], mat: lavenderMat, r: 0.14 },
      { pos: [2.1, -0.6, 0], mat: blackMat, r: 0.14 }
    ];

    const treeMeshes = [];
    treeNodes.forEach(n => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(n.r, 16, 16), n.mat);
      m.position.set(...n.pos);
      group.add(m);
      treeMeshes.push(m);
    });

    // Tree edges
    const edges = [
      [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]
    ];
    const edgePoints = [];
    edges.forEach(([p1, p2]) => {
      edgePoints.push(new THREE.Vector3(...treeNodes[p1].pos));
      edgePoints.push(new THREE.Vector3(...treeNodes[p2].pos));
    });
    const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePoints);
    const edgeLine = new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0xF6F3DE, transparent: true, opacity: 0.4 }));
    group.add(edgeLine);

    // 3. Central Dynamic Partition Cube (Binary Search Divide & Conquer)
    const pivot = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), blackMat);
    pivot.position.set(-0.2, 0, 0.5);
    group.add(pivot);

    const pivotWire = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), new THREE.MeshBasicMaterial({ color: 0xF0B83D, wireframe: true }));
    pivot.add(pivotWire);

    // Mouse Interaction
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetX = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.35;
      targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.25;
    };

    container.addEventListener('mousemove', handleMouseMove);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetX - group.rotation.y) * 0.05 + 0.003;
      group.rotation.x += (targetY - group.rotation.x) * 0.05;

      pivot.rotation.x = t * 0.4;
      pivot.rotation.y = t * 0.3;

      // Animate top stack cube push/pop oscillation
      stackCubes[3].position.y = -0.6 + 3 * 0.35 + Math.sin(t * 3) * 0.08;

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
      edgeGeo.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '350px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        color: 'var(--bg-cream)',
        backgroundColor: 'rgba(23, 23, 23, 0.85)',
        border: '1px solid var(--color-lavender)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 10px'
      }}>
        [ DATA STRUCTURES & ALGORITHM SCULPTURE // 3D ]
      </div>
    </div>
  );
}

