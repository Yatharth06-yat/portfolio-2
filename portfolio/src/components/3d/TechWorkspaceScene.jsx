import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../../utils/audio';

export default function TechWorkspaceScene({ onSelectDomain, activeDomainId }) {
  const containerRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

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

    // 5 Computational Nodes arranged in an intelligent spatial constellation
    const domains = [
      { id: 'software-engineering', name: 'Software Engineering', pos: [-2.6, 1.4, 0.5], geo: new THREE.BoxGeometry(0.7, 0.7, 0.7) },
      { id: 'aiml-research', name: 'AI/ML Research', pos: [2.6, 1.4, -0.4], geo: new THREE.IcosahedronGeometry(0.55, 1) },
      { id: 'computer-vision', name: 'Computer Vision', pos: [2.3, -1.5, 0.4], geo: new THREE.OctahedronGeometry(0.5, 0) },
      { id: 'competitive-programming', name: 'Competitive Programming', pos: [-2.3, -1.5, -0.5], geo: new THREE.DodecahedronGeometry(0.5) },
      { id: 'fullstack-development', name: 'Full-Stack Development', pos: [0, 0.1, 0], geo: new THREE.TorusGeometry(0.5, 0.2, 16, 32) }
    ];

    const nodeMeshes = [];

    const defaultMat = new THREE.MeshStandardMaterial({
      color: 0x1E242C,
      metalness: 0.8,
      roughness: 0.25,
      emissive: 0x0E1217
    });

    const activeMat = new THREE.MeshStandardMaterial({
      color: 0xD5FF3F,
      metalness: 0.4,
      roughness: 0.2,
      emissive: 0x5C7300
    });

    domains.forEach((d) => {
      const mesh = new THREE.Mesh(d.geo, defaultMat.clone());
      mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
      mesh.userData = { id: d.id, name: d.name, baseScale: 1.0 };
      group.add(mesh);
      nodeMeshes.push(mesh);

      // Wireframe shell for futuristic aesthetic
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xD5FF3F,
        wireframe: true,
        transparent: true,
        opacity: 0.35
      });
      const wireMesh = new THREE.Mesh(d.geo.clone(), wireMat);
      wireMesh.scale.set(1.2, 1.2, 1.2);
      mesh.add(wireMesh);
    });

    // Neural Network Synaptic Lines
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xD5FF3F,
      transparent: true,
      opacity: 0.25
    });

    const linePoints = [];
    for (let i = 0; i < domains.length; i++) {
      for (let j = i + 1; j < domains.length; j++) {
        linePoints.push(new THREE.Vector3(...domains[i].pos));
        linePoints.push(new THREE.Vector3(...domains[j].pos));
      }
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    group.add(networkLines);

    // Floating data stream particles along synaptic lines
    const streamCount = 180;
    const streamGeo = new THREE.BufferGeometry();
    const streamPositions = new Float32Array(streamCount * 3);
    for (let i = 0; i < streamCount; i++) {
      const idx = Math.floor(Math.random() * (linePoints.length / 2)) * 2;
      const p1 = linePoints[idx];
      const p2 = linePoints[idx + 1];
      const alpha = Math.random();
      streamPositions[i * 3] = p1.x + (p2.x - p1.x) * alpha;
      streamPositions[i * 3 + 1] = p1.y + (p2.y - p1.y) * alpha;
      streamPositions[i * 3 + 2] = p1.z + (p2.z - p1.z) * alpha;
    }
    streamGeo.setAttribute('position', new THREE.BufferAttribute(streamPositions, 3));
    const streamMat = new THREE.PointsMaterial({
      color: 0xD5FF3F,
      size: 0.05,
      transparent: true,
      opacity: 0.85
    });
    const streamParticles = new THREE.Points(streamGeo, streamMat);
    group.add(streamParticles);

    // Lighting
    const ambLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambLight);

    const light1 = new THREE.DirectionalLight(0xD5FF3F, 1.6);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.DirectionalLight(0x4090ff, 0.8);
    light2.position.set(-5, -5, -3);
    scene.add(light2);

    // Mouse Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let targetRotY = 0;
    let targetRotX = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      mouse.x = (cx / rect.width) * 2 - 1;
      mouse.y = -(cy / rect.height) * 2 + 1;

      targetRotY = mouse.x * 0.35;
      targetRotX = -mouse.y * 0.25;
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodeMeshes, false);
      if (hits.length > 0) {
        const hit = hits[0].object;
        sound.playNodeInspect();
        if (onSelectDomain) {
          onSelectDomain(hit.userData.id);
        }
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // Animation loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetRotY - group.rotation.y) * 0.05 + 0.002;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.05;

      // Animate individual node meshes
      nodeMeshes.forEach((mesh, idx) => {
        mesh.rotation.x += 0.008 * (idx + 1);
        mesh.rotation.y += 0.012 * (idx + 1);

        // Highlight if active domain
        if (activeDomainId === mesh.userData.id) {
          mesh.material.color.setHex(0xD5FF3F);
          mesh.scale.set(1.3, 1.3, 1.3);
        } else {
          mesh.material.color.setHex(0x1E242C);
          mesh.scale.set(1.0, 1.0, 1.0);
        }
      });

      // Stream particles animation
      const pos = streamParticles.geometry.attributes.position.array;
      for (let i = 0; i < streamCount; i++) {
        pos[i * 3 + 1] += Math.sin(t * 2 + i) * 0.002;
      }
      streamParticles.geometry.attributes.position.needsUpdate = true;

      // Raycast hover
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(nodeMeshes, false);
      if (hits.length > 0) {
        const hit = hits[0].object;
        if (hoveredNode !== hit.userData.name) {
          setHoveredNode(hit.userData.name);
          sound.playHover();
        }
        hit.scale.set(1.4, 1.4, 1.4);
      } else {
        if (hoveredNode !== null) setHoveredNode(null);
      }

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
      container.removeEventListener('click', handleClick);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      streamGeo.dispose();
      streamMat.dispose();
    };
  }, [activeDomainId, onSelectDomain]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '520px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', cursor: 'pointer' }} />
      
      {/* HUD Info Tag */}
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        color: 'var(--accent-lime)',
        letterSpacing: '0.08em',
        backgroundColor: 'rgba(17, 19, 21, 0.85)',
        border: '1px solid var(--border-subtle)',
        padding: '6px 12px',
        borderRadius: '4px',
        backdropFilter: 'blur(8px)',
        pointerEvents: 'none'
      }}>
        [ INTERACTIVE 3D THOUGHT ENGINE // CLICK NODE TO INSPECT ]
      </div>

      {hoveredNode && (
        <div style={{
          position: 'absolute',
          bottom: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(17, 19, 21, 0.95)',
          border: '1px solid var(--accent-lime)',
          borderRadius: '4px',
          padding: '8px 20px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: 'var(--accent-lime)',
          pointerEvents: 'none',
          boxShadow: '0 8px 30px rgba(0,0,0,0.6)'
        }}>
          NODE: {hoveredNode.toUpperCase()} [CLICK TO REVEAL SPEC]
        </div>
      )}
    </div>
  );
}

