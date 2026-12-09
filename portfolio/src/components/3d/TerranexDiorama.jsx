import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TerranexDiorama() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.8, 3.2, 4.5);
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
    dir.position.set(4, 6, 3);
    dir.castShadow = true;
    scene.add(dir);

    const warmFill = new THREE.DirectionalLight(0xF0B83D, 0.8);
    warmFill.position.set(-3, 1, -2);
    scene.add(warmFill);

    // Color Palette
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.4, metalness: 0.6 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xECE7CF, roughness: 0.85 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.35 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });

    // 1. Miniature Mine Shaft Bed (Circular Diorama Base)
    const baseGeo = new THREE.CylinderGeometry(2.3, 2.3, 0.25, 32);
    const base = new THREE.Mesh(baseGeo, creamMat);
    base.position.y = -0.125;
    base.receiveShadow = true;
    group.add(base);

    // Black ring border
    const baseBorder = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.04, 16, 64), blackMat);
    baseBorder.rotation.x = Math.PI / 2;
    group.add(baseBorder);

    // 2. Mine Arch Tunnel Segment (Stylized Timber / Steel Arches)
    for (let i = -1; i <= 1; i++) {
      const archGeo = new THREE.TorusGeometry(1.4, 0.045, 8, 24, Math.PI);
      const arch = new THREE.Mesh(archGeo, blackMat);
      arch.position.set(0, 0.1, i * 0.9);
      arch.rotation.z = Math.PI;
      group.add(arch);

      // Yellow hazard caution band on center arch
      if (i === 0) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.05, 8, 24, Math.PI / 4), yellowMat);
        band.position.set(0, 0.1, i * 0.9);
        band.rotation.z = Math.PI * 0.85;
        group.add(band);
      }
    }

    // 3. Rover Digital Twin
    const roverGroup = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.25, 1.0), blackMat);
    rBody.castShadow = true;
    roverGroup.add(rBody);

    // Lavender top instrumentation box
    const rLid = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.6), lavenderMat);
    rLid.position.set(0, 0.17, -0.05);
    roverGroup.add(rLid);

    // Camera Turret (ESP32-CAM)
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 8), yellowMat);
    turret.position.set(0, 0.28, 0.35);
    roverGroup.add(turret);

    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.14), blackMat);
    lens.position.set(0, 0.43, 0.35);
    roverGroup.add(lens);

    // Yellow laser scan cone
    const coneGeo = new THREE.ConeGeometry(0.5, 1.4, 16, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    const laserCone = new THREE.Mesh(coneGeo, new THREE.MeshBasicMaterial({ color: 0xF0B83D, wireframe: true, transparent: true, opacity: 0.4 }));
    laserCone.position.set(0, 0.43, 1.05);
    roverGroup.add(laserCone);

    // Wheels
    const wheels = [];
    for (let x of [-0.42, 0.42]) {
      for (let z of [-0.35, 0.35]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 16), blackMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(x, -0.08, z);
        roverGroup.add(w);
        wheels.push(w);
      }
    }

    roverGroup.position.set(0, 0.2, 0);
    group.add(roverGroup);

    // 4. Stylized Mine Rocks & Debris
    const rockGeo = new THREE.DodecahedronGeometry(0.18);
    for (let i = 0; i < 6; i++) {
      const rock = new THREE.Mesh(rockGeo, blackMat);
      const angle = (i / 6) * Math.PI * 2;
      rock.position.set(Math.cos(angle) * 1.7, 0.1, Math.sin(angle) * 1.7);
      rock.scale.set(1 + Math.random(), 0.6 + Math.random(), 1 + Math.random());
      group.add(rock);
    }

    // Mouse Parallax
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetX = (((e.clientX - rect.left) / rect.width) * 2 - 1) * 0.4;
      targetY = -(((e.clientY - rect.top) / rect.height) * 2 - 1) * 0.3;
    };

    container.addEventListener('mousemove', handleMouseMove);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      group.rotation.y += (targetX - group.rotation.y) * 0.05 + 0.003;
      camera.position.y = 3.2 + targetY * 0.5;
      camera.lookAt(0, 0.1, 0);

      // Rover gentle oscillation & wheels spin
      roverGroup.position.y = 0.2 + Math.sin(t * 4) * 0.01;
      wheels.forEach(w => w.rotation.x = t * 4);
      laserCone.rotation.y = Math.sin(t * 3) * 0.2;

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
      baseGeo.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '360px', backgroundColor: '#F6F3DE', borderRadius: '12px', border: '2px solid #171717', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-yellow)',
        border: '1.5px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 10px',
        fontWeight: '600'
      }}>
        [ TERRANEX MINE DIORAMA // 3D ]
      </div>
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-lavender)',
        border: '1px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 8px'
      }}>
        BEST PROJECT AWARD 🏆
      </div>
    </div>
  );
}

