import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../../utils/audio';

export default function HeroScene() {
  const containerRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Group for all rotating objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Futuristic Computational Core (Icosahedron with metallic finish)
    const coreGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1A1F26,
      metalness: 0.9,
      roughness: 0.18,
      wireframe: false,
      emissive: 0x0A0D10,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    // 2. Outer Wireframe Geodesic Shell (Electric Lime tint)
    const shellGeo = new THREE.IcosahedronGeometry(1.85, 2);
    const shellMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    mainGroup.add(shellMesh);

    // 3. Inner Pulsing Energy Octahedron
    const innerGeo = new THREE.OctahedronGeometry(0.8, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    mainGroup.add(innerMesh);

    // 4. Orbiting Metallic Geometric Nodes (Interactive)
    const nodes = [];
    const nodeCount = 8;
    const nodeGeometries = [
      new THREE.BoxGeometry(0.35, 0.35, 0.35),
      new THREE.TetrahedronGeometry(0.28),
      new THREE.OctahedronGeometry(0.26),
      new THREE.DodecahedronGeometry(0.25)
    ];

    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x2C333D,
      metalness: 0.85,
      roughness: 0.25,
      emissive: 0x15181D
    });

    const activeNodeMat = new THREE.MeshStandardMaterial({
      color: 0xD5FF3F,
      metalness: 0.5,
      roughness: 0.2,
      emissive: 0x668000
    });

    const nodeLabels = [
      '2D CNN Inference',
      'ESP32 Telemetry',
      'FastAPI Microservice',
      'Dijkstra / C++',
      'PyTorch Tensor Ops',
      'Multi-Exit CNN',
      'MongoDB 2dsphere',
      'React Architecture'
    ];

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;
      const radius = 2.7 + (i % 2) * 0.4;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const geo = nodeGeometries[i % nodeGeometries.length];
      const mesh = new THREE.Mesh(geo, nodeMat.clone());
      mesh.position.set(x, y, z);
      mesh.userData = {
        id: i,
        label: nodeLabels[i],
        initialPos: new THREE.Vector3(x, y, z),
        speed: 0.5 + Math.random() * 0.5,
        axis: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
      };
      nodes.push(mesh);
      mainGroup.add(mesh);
    }

    // 5. Dynamic Connection Lines (Core to Nodes and Node to Node)
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xD5FF3F,
      transparent: true,
      opacity: 0.18,
    });
    const lineGeo = new THREE.BufferGeometry();
    const linePositions = new Float32Array(nodeCount * 6 + 12 * 6);
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    mainGroup.add(linesMesh);

    // 6. Floating Orbiting Particle Field
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const r = 2.0 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      particlePositions[i] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i + 2] = r * Math.cos(phi);
      particleScales[i / 3] = Math.random() * 2 + 1;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xF4F1EA,
      size: 0.035,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    mainGroup.add(particles);

    // 7. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xD5FF3F, 1.8);
    dirLight1.position.set(5, 6, 4);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x4080ff, 0.8);
    dirLight2.position.set(-5, -4, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xD5FF3F, 2, 8);
    pointLight.position.set(0, 0, 0);
    scene.add(pointLight);

    // Raycaster for mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const clientX = event.clientX - rect.left;
      const clientY = event.clientY - rect.top;

      mouse.x = (clientX / rect.width) * 2 - 1;
      mouse.y = -(clientY / rect.height) * 2 + 1;

      targetRotationY = mouse.x * 0.45;
      targetRotationX = -mouse.y * 0.35;
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera / group rotation with lerp
      mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.05 + 0.003;
      mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.05;

      // Internal counter-rotations
      coreMesh.rotation.y = elapsedTime * 0.2;
      coreMesh.rotation.x = elapsedTime * 0.15;

      shellMesh.rotation.y = -elapsedTime * 0.12;
      shellMesh.rotation.z = elapsedTime * 0.08;

      innerMesh.rotation.x = elapsedTime * 0.4;
      innerMesh.rotation.y = elapsedTime * 0.3;
      const pulse = 1 + Math.sin(elapsedTime * 3) * 0.08;
      innerMesh.scale.set(pulse, pulse, pulse);

      // Rotate particles slowly
      particles.rotation.y = elapsedTime * 0.04;

      // Update nodes and connection lines
      const positions = linesMesh.geometry.attributes.position.array;
      let ptr = 0;

      nodes.forEach((node, idx) => {
        // Individual rotation
        node.rotation.x += 0.01;
        node.rotation.y += 0.015;

        // Line from center to node
        positions[ptr++] = 0;
        positions[ptr++] = 0;
        positions[ptr++] = 0;
        positions[ptr++] = node.position.x;
        positions[ptr++] = node.position.y;
        positions[ptr++] = node.position.z;

        // Line to next node
        const nextNode = nodes[(idx + 1) % nodes.length];
        positions[ptr++] = node.position.x;
        positions[ptr++] = node.position.y;
        positions[ptr++] = node.position.z;
        positions[ptr++] = nextNode.position.x;
        positions[ptr++] = nextNode.position.y;
        positions[ptr++] = nextNode.position.z;
      });

      linesMesh.geometry.attributes.position.needsUpdate = true;

      // Raycasting for node hover
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(nodes);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hoveredNode !== hit.userData.label) {
          setHoveredNode(hit.userData.label);
          sound.playHover();
        }
        hit.scale.set(1.4, 1.4, 1.4);
      } else {
        if (hoveredNode !== null) {
          setHoveredNode(null);
        }
        nodes.forEach(n => n.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1));
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '520px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }} />
      
      {/* Interactive HUD Node Inspection Overlay */}
      {hoveredNode && (
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(17, 19, 21, 0.88)',
          border: '1px solid rgba(213, 255, 63, 0.4)',
          borderRadius: '4px',
          padding: '8px 16px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: 'var(--accent-lime)',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
          zIndex: 10
        }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-lime)' }}></span>
          <span>NODE ACTIVE: {hoveredNode}</span>
        </div>
      )}

      {/* 3D Coordinate Calibration Stamp */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '20px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        letterSpacing: '0.06em',
        pointerEvents: 'none'
      }}>
        [ 3D COMPUTATIONAL CORE // SIM. ACTIVE ]
      </div>
    </div>
  );
}

