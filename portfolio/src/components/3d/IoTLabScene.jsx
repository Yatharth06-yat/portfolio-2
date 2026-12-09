import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { sound } from '../../utils/audio';

export default function IoTLabScene({ onSelectHardware, activeHardwareId }) {
  const containerRef = useRef(null);
  const [hoveredPart, setHoveredPart] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 500;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
    camera.position.set(0, 4.5, 7.5);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const labGroup = new THREE.Group();
    scene.add(labGroup);

    // Interactive hardware objects
    const interactiveObjects = [];

    // 1. Motherboard PCB Base
    const pcbGeo = new THREE.BoxGeometry(6.4, 0.1, 4.4);
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x0E1B16, // Dark PCB green-graphite
      metalness: 0.3,
      roughness: 0.6,
    });
    const pcb = new THREE.Mesh(pcbGeo, pcbMat);
    pcb.position.y = -0.05;
    labGroup.add(pcb);

    // PCB Edge Trim
    const edgeGeo = new THREE.BoxGeometry(6.45, 0.05, 4.45);
    const edgeMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const edgeMesh = new THREE.Mesh(edgeGeo, edgeMat);
    labGroup.add(edgeMesh);

    // 2. Central MCU: ESP32 with RF Shield
    const espGroup = new THREE.Group();
    const espBaseGeo = new THREE.BoxGeometry(1.6, 0.12, 1.2);
    const espBaseMat = new THREE.MeshStandardMaterial({ color: 0x1A1E24, roughness: 0.5 });
    const espBase = new THREE.Mesh(espBaseGeo, espBaseMat);
    espGroup.add(espBase);

    // Metallic RF Shield
    const rfShieldGeo = new THREE.BoxGeometry(1.1, 0.16, 0.85);
    const rfShieldMat = new THREE.MeshStandardMaterial({
      color: 0xC8D0DA,
      metalness: 0.95,
      roughness: 0.2
    });
    const rfShield = new THREE.Mesh(rfShieldGeo, rfShieldMat);
    rfShield.position.y = 0.08;
    espGroup.add(rfShield);

    espGroup.position.set(0, 0.1, 0);
    espGroup.userData = {
      id: 'ESP32',
      name: 'ESP32 Dual-Core Xtensa MCU',
      category: 'Microcontroller',
      desc: 'Central computing unit in TERRANEX running FreeRTOS, reading sensor array and driving wireless packet streaming.'
    };
    interactiveObjects.push(espGroup);
    labGroup.add(espGroup);

    // 3. ESP32-CAM (Front Edge)
    const camGroup = new THREE.Group();
    const camBase = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.1, 0.8), new THREE.MeshStandardMaterial({ color: 0x152219 }));
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.1 }));
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.15, 0);
    camGroup.add(camBase);
    camGroup.add(lens);
    camGroup.position.set(-2.0, 0.1, 1.3);
    camGroup.userData = {
      id: 'ESP32-CAM',
      name: 'ESP32-CAM Video Edge Module',
      category: 'Edge Vision',
      desc: 'OV2640 camera interface delivering live underground mine video feed to custom 2D CNN model for human rescue verification.'
    };
    interactiveObjects.push(camGroup);
    labGroup.add(camGroup);

    // 4. Gas Sensor (MQ-2 / MQ-4 cylindrical mesh)
    const gasGroup = new THREE.Group();
    const gasBase = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.45, 0.15, 16), new THREE.MeshStandardMaterial({ color: 0x2A303A }));
    const gasMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.35, 16), new THREE.MeshStandardMaterial({ color: 0xA6B0BF, metalness: 0.9, wireframe: true }));
    gasMesh.position.y = 0.22;
    gasGroup.add(gasBase);
    gasGroup.add(gasMesh);
    gasGroup.position.set(2.0, 0.1, 1.2);
    gasGroup.userData = {
      id: 'MQ-2/4',
      name: 'MQ-2 & MQ-4 Gas Sensor Array',
      category: 'Hazard Detection',
      desc: 'Specialized electrochemical sensing of combustible hydrocarbons, smoke, and hazardous methane (CH4) gas inside mine shafts.'
    };
    interactiveObjects.push(gasGroup);
    labGroup.add(gasGroup);

    // 5. Ultrasonic Sensor: HC-SR04 (Back Edge)
    const usGroup = new THREE.Group();
    const usBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 0.6), new THREE.MeshStandardMaterial({ color: 0x1D2430 }));
    const trans1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.25, 16), new THREE.MeshStandardMaterial({ color: 0xC0C8D2, metalness: 0.8, roughness: 0.2 }));
    const trans2 = trans1.clone();
    trans1.position.set(-0.35, 0.15, 0);
    trans2.position.set(0.35, 0.15, 0);
    usGroup.add(usBase);
    usGroup.add(trans1);
    usGroup.add(trans2);
    usGroup.position.set(2.0, 0.1, -1.2);
    usGroup.userData = {
      id: 'HC-SR04',
      name: 'HC-SR04 Ultrasonic Ranging Transducer',
      category: 'Distance Ranging',
      desc: 'Sonar echo measurement preventing rover collisions and building real-time proximity maps in low-visibility mine sectors.'
    };
    interactiveObjects.push(usGroup);
    labGroup.add(usGroup);

    // 6. DHT11 Climate Sensor (Blue Casing)
    const dhtGroup = new THREE.Group();
    const dhtMesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.7), new THREE.MeshStandardMaterial({ color: 0x1E5FAF, roughness: 0.4 }));
    dhtMesh.position.y = 0.15;
    dhtGroup.add(dhtMesh);
    dhtGroup.position.set(-2.0, 0.1, -1.2);
    dhtGroup.userData = {
      id: 'DHT11',
      name: 'DHT11 Environmental Sensor',
      category: 'Ambient Climate',
      desc: 'Precision ambient temperature and relative humidity acquisition for mining personnel safety.'
    };
    interactiveObjects.push(dhtGroup);
    labGroup.add(dhtGroup);

    // 7. Animated Circuit Traces (Glowing particles moving along PCB)
    const traceCount = 48;
    const traceGeo = new THREE.BufferGeometry();
    const tracePositions = new Float32Array(traceCount * 3);
    for (let i = 0; i < traceCount; i++) {
      tracePositions[i * 3] = (Math.random() - 0.5) * 5.5;
      tracePositions[i * 3 + 1] = 0.05;
      tracePositions[i * 3 + 2] = (Math.random() - 0.5) * 3.5;
    }
    traceGeo.setAttribute('position', new THREE.BufferAttribute(tracePositions, 3));
    const traceMat = new THREE.PointsMaterial({
      color: 0xD5FF3F,
      size: 0.06,
      transparent: true,
      opacity: 0.8
    });
    const traceParticles = new THREE.Points(traceGeo, traceMat);
    labGroup.add(traceParticles);

    // Circuit Grid Lines on PCB
    const grid = new THREE.GridHelper(6, 16, 0xD5FF3F, 0x1E242C);
    grid.position.y = 0.01;
    labGroup.add(grid);

    // Lights
    const ambLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xD5FF3F, 1.5);
    dirLight.position.set(4, 8, 4);
    scene.add(dirLight);

    const blueLight = new THREE.PointLight(0x0099ff, 1.8, 10);
    blueLight.position.set(-3, 2, -2);
    scene.add(blueLight);

    // Mouse Interaction & Raycasting
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let targetTiltX = 0.45;
    let targetTiltY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      mouse.x = (cx / rect.width) * 2 - 1;
      mouse.y = -(cy / rect.height) * 2 + 1;

      targetTiltY = mouse.x * 0.35;
      targetTiltX = 0.45 - mouse.y * 0.25;
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, true);
      if (hits.length > 0) {
        // Find top-level userData group
        let obj = hits[0].object;
        while (obj && !obj.userData?.id && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.id) {
          sound.playClick();
          if (onSelectHardware) onSelectHardware(obj.userData);
        }
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    // Animation Loop
    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Lerp tilt
      labGroup.rotation.x += (targetTiltX - labGroup.rotation.x) * 0.05;
      labGroup.rotation.y += (targetTiltY - labGroup.rotation.y) * 0.05 + 0.001;

      // Pulse trace particles toward central MCU
      const positions = traceParticles.geometry.attributes.position.array;
      for (let i = 0; i < traceCount; i++) {
        let x = positions[i * 3];
        let z = positions[i * 3 + 2];
        // Move slightly toward center (0,0)
        x += (0 - x) * 0.015;
        z += (0 - z) * 0.015;
        // Reset when reaching center
        if (Math.abs(x) < 0.2 && Math.abs(z) < 0.2) {
          x = (Math.random() - 0.5) * 5.5;
          z = (Math.random() - 0.5) * 3.5;
        }
        positions[i * 3] = x;
        positions[i * 3 + 2] = z;
      }
      traceParticles.geometry.attributes.position.needsUpdate = true;

      // Raycast hover
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, true);

      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.id && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.id) {
          if (hoveredPart !== obj.userData.name) {
            setHoveredPart(obj.userData.name);
            sound.playHover();
          }
          obj.position.y = 0.22 + Math.sin(t * 4) * 0.04;
        }
      } else {
        if (hoveredPart !== null) setHoveredPart(null);
        interactiveObjects.forEach(o => {
          o.position.y = THREE.MathUtils.lerp(o.position.y, 0.1, 0.1);
        });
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
      pcbGeo.dispose();
      pcbMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      traceGeo.dispose();
      traceMat.dispose();
    };
  }, [onSelectHardware]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '480px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', cursor: 'pointer' }} />
      
      {/* 3D HUD Tooltip */}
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
        [ INTERACTIVE 3D SILICON BENCH // CLICK TO INSPECT MODULE ]
      </div>

      {hoveredPart && (
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'rgba(17, 19, 21, 0.95)',
          border: '1px solid var(--accent-lime)',
          borderRadius: '4px',
          padding: '8px 18px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.8rem',
          color: 'var(--text-primary)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.6)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <span style={{ color: 'var(--accent-lime)' }}>▶</span>
          <span>{hoveredPart}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>[CLICK DETAILS]</span>
        </div>
      )}
    </div>
  );
}

