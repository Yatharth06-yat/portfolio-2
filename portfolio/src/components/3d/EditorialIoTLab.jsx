import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function EditorialIoTLab({ onSelectHardware }) {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 550;
    const height = container.clientHeight || 450;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 3.8, 6.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    // Studio Lighting
    const amb = new THREE.AmbientLight(0xFFFBF0, 1.5);
    scene.add(amb);

    const dir = new THREE.DirectionalLight(0xFFFFFF, 1.8);
    dir.position.set(4, 6, 4);
    dir.castShadow = true;
    scene.add(dir);

    const fill = new THREE.DirectionalLight(0xD9B9FA, 0.7);
    fill.position.set(-4, -2, -2);
    scene.add(fill);

    // Color Palette
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.35, metalness: 0.5 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.3 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xECE8CE, roughness: 0.8 });

    // 1. Floating Circular Lab Plinth
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 2.8, 0.12, 48), creamMat);
    plinth.position.y = -0.06;
    plinth.receiveShadow = true;
    group.add(plinth);

    const plinthEdge = new THREE.Mesh(new THREE.TorusGeometry(2.8, 0.035, 16, 64), blackMat);
    plinthEdge.rotation.x = Math.PI / 2;
    group.add(plinthEdge);

    const interactiveObjs = [];

    // 2. ESP32 Microcontroller (Center)
    const espGroup = new THREE.Group();
    const espBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.08, 1.0), blackMat);
    espBase.castShadow = true;
    espGroup.add(espBase);

    const espShield = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.65), lavenderMat);
    espShield.position.y = 0.06;
    espGroup.add(espShield);

    const espAntenna = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.09, 0.2), yellowMat);
    espAntenna.position.set(0.5, 0.05, 0);
    espGroup.add(espAntenna);

    espGroup.position.set(0, 0.1, 0);
    espGroup.userData = {
      name: 'ESP32 Dual-Core Xtensa MCU',
      purpose: 'Core computing unit running FreeRTOS, sensor telemetry acquisition, and wireless streaming.',
      tech: 'Embedded C++, FreeRTOS, Wi-Fi, BLE',
      project: 'TERRANEX Rescue Rover'
    };
    interactiveObjs.push(espGroup);
    group.add(espGroup);

    // 3. ESP32-CAM (Front Left)
    const camGroup = new THREE.Group();
    const camBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.7), blackMat);
    camGroup.add(camBase);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.2, 16), yellowMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, 0.12, 0);
    camGroup.add(lens);
    camGroup.position.set(-1.6, 0.1, 1.0);
    camGroup.userData = {
      name: 'ESP32-CAM Edge Vision Module',
      purpose: 'Low-latency MJPEG video transmission to 2D CNN model for human rescue verification.',
      tech: 'OV2640, JPEG compression, Socket streaming',
      project: 'TERRANEX Mine Inspection'
    };
    interactiveObjs.push(camGroup);
    group.add(camGroup);

    // 4. Gas Sensor Module (MQ-2/4) (Front Right)
    const gasGroup = new THREE.Group();
    const gasBase = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.38, 0.1, 16), blackMat);
    gasGroup.add(gasBase);
    const gasCap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.25, 16), lavenderMat);
    gasCap.position.y = 0.15;
    gasGroup.add(gasCap);
    gasGroup.position.set(1.6, 0.1, 0.9);
    gasGroup.userData = {
      name: 'MQ-2 & MQ-4 Gas Sensor Array',
      purpose: 'Electrochemical detection of hazardous methane (CH4) gas and combustible smoke inside mine shafts.',
      tech: 'Analog ADC, Calibration curve, Threshold trigger',
      project: 'TERRANEX Environmental Safety'
    };
    interactiveObjs.push(gasGroup);
    group.add(gasGroup);

    // 5. Ultrasonic Sensor (HC-SR04) (Back Right)
    const usGroup = new THREE.Group();
    const usBase = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.06, 0.5), blackMat);
    usGroup.add(usBase);
    const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 16), yellowMat);
    t1.position.set(-0.3, 0.1, 0);
    const t2 = t1.clone();
    t2.position.set(0.3, 0.1, 0);
    usGroup.add(t1);
    usGroup.add(t2);
    usGroup.position.set(1.4, 0.1, -1.2);
    usGroup.userData = {
      name: 'HC-SR04 Ultrasonic Distance Sensor',
      purpose: 'Contactless sonar ranging for obstacle avoidance and underground spatial mapping.',
      tech: 'Echo pulse timing, Sound velocity calculation',
      project: 'TERRANEX Navigation'
    };
    interactiveObjs.push(usGroup);
    group.add(usGroup);

    // 6. DHT11 Climate Sensor (Back Left)
    const dhtGroup = new THREE.Group();
    const dhtMesh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.25, 0.6), lavenderMat);
    dhtMesh.position.y = 0.12;
    dhtGroup.add(dhtMesh);
    dhtGroup.position.set(-1.5, 0.1, -1.1);
    dhtGroup.userData = {
      name: 'DHT11 Temperature & Humidity Sensor',
      purpose: 'Continuous ambient climate telemetry for personnel safety and equipment monitoring.',
      tech: 'Single-bus digital signal, Capacitive humidity',
      project: 'TERRANEX Environmental Heatmap'
    };
    interactiveObjs.push(dhtGroup);
    group.add(dhtGroup);

    // 7. Stylized Connecting Circuit Traces & Wires
    const wirePoints = [
      new THREE.Vector3(-1.6, 0.05, 1.0),
      new THREE.Vector3(-0.8, 0.05, 0.5),
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0.8, 0.05, 0.4),
      new THREE.Vector3(1.6, 0.05, 0.9),
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(1.4, 0.05, -1.2),
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(-1.5, 0.05, -1.1),
    ];
    const wireGeo = new THREE.BufferGeometry().setFromPoints(wirePoints);
    const wireLine = new THREE.Line(wireGeo, new THREE.LineBasicMaterial({ color: 0x171717, linewidth: 2 }));
    group.add(wireLine);

    // Raycasting Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let targetRotY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 + 1);
      targetRotY = mouse.x * 0.35;
    };

    const handleClick = () => {
      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactiveObjs, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.name && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.name && onSelectHardware) {
          onSelectHardware(obj.userData);
        }
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleClick);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetRotY - group.rotation.y) * 0.05 + 0.002;

      raycaster.setFromCamera(mouse, camera);
      const hits = raycaster.intersectObjects(interactiveObjs, true);

      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.name && obj.parent) {
          obj = obj.parent;
        }
        if (obj && obj.userData?.name) {
          if (hovered?.name !== obj.userData.name) {
            setHovered(obj.userData);
          }
          obj.position.y = 0.2 + Math.sin(t * 5) * 0.03;
        }
      } else {
        if (hovered !== null) setHovered(null);
        interactiveObjs.forEach(o => {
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
      plinth.geometry.dispose();
      wireGeo.dispose();
    };
  }, [onSelectHardware]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '460px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%', cursor: 'pointer' }} />
      {hovered && (
        <div style={{
          position: 'absolute',
          bottom: '16px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'var(--color-yellow)',
          color: 'var(--color-black)',
          border: '2px solid var(--color-black)',
          borderRadius: 'var(--radius-sm)',
          padding: '8px 16px',
          boxShadow: '4px 4px 0 var(--color-black)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          pointerEvents: 'none',
          whiteSpace: 'nowrap'
        }}>
          ▶ {hovered.name} [CLICK TO INSPECT]
        </div>
      )}
    </div>
  );
}

