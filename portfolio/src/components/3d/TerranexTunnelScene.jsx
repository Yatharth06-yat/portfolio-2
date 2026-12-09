import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function TerranexTunnelScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x111315, 0.12);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 3.8);
    camera.lookAt(0, 0.4, -2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    // 1. Underground Mine Tunnel (Segmented Cylinder)
    const tunnelGeo = new THREE.CylinderGeometry(2.4, 2.4, 24, 24, 24, true);
    tunnelGeo.rotateX(Math.PI / 2);
    const tunnelMat = new THREE.MeshStandardMaterial({
      color: 0x181C22,
      roughness: 0.9,
      metalness: 0.2,
      side: THREE.BackSide
    });
    const tunnel = new THREE.Mesh(tunnelGeo, tunnelMat);
    tunnel.position.z = -6;
    world.add(tunnel);

    // Tunnel Support Arches
    for (let z = 2; z > -18; z -= 3) {
      const archGeo = new THREE.TorusGeometry(2.35, 0.05, 8, 24, Math.PI);
      const archMat = new THREE.MeshBasicMaterial({ color: 0xD5FF3F, wireframe: true, transparent: true, opacity: 0.35 });
      const arch = new THREE.Mesh(archGeo, archMat);
      arch.position.set(0, 0, z);
      arch.rotation.z = Math.PI;
      world.add(arch);
    }

    // 2. Rover Digital Twin
    const roverGroup = new THREE.Group();
    roverGroup.position.set(0, -0.6, 0);
    world.add(roverGroup);

    // Rover Chassis
    const chassisGeo = new THREE.BoxGeometry(0.9, 0.35, 1.4);
    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x222831, metalness: 0.8, roughness: 0.3 });
    const chassis = new THREE.Mesh(chassisGeo, chassisMat);
    roverGroup.add(chassis);

    // Wheels
    const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.2, 16);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x111315, roughness: 0.8 });

    const wheelFL = new THREE.Mesh(wheelGeo, wheelMat);
    wheelFL.position.set(-0.55, -0.15, 0.45);
    const wheelFR = wheelFL.clone();
    wheelFR.position.set(0.55, -0.15, 0.45);
    const wheelBL = wheelFL.clone();
    wheelBL.position.set(-0.55, -0.15, -0.45);
    const wheelBR = wheelFL.clone();
    wheelBR.position.set(0.55, -0.15, -0.45);

    roverGroup.add(wheelFL);
    roverGroup.add(wheelFR);
    roverGroup.add(wheelBL);
    roverGroup.add(wheelBR);

    // Sensor Mast & Camera Turret (ESP32-CAM)
    const mastGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.5, 8);
    const mast = new THREE.Mesh(mastGeo, new THREE.MeshBasicMaterial({ color: 0xD5FF3F }));
    mast.position.set(0, 0.35, 0.3);
    roverGroup.add(mast);

    const headGeo = new THREE.BoxGeometry(0.3, 0.18, 0.22);
    const head = new THREE.Mesh(headGeo, new THREE.MeshStandardMaterial({ color: 0x1A1E24 }));
    head.position.set(0, 0.6, 0.3);
    roverGroup.add(head);

    // Laser Scanning Cone
    const coneGeo = new THREE.ConeGeometry(0.6, 2.5, 16, 1, true);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0xD5FF3F,
      wireframe: true,
      transparent: true,
      opacity: 0.35
    });
    const laserCone = new THREE.Mesh(coneGeo, coneMat);
    laserCone.position.set(0, 0.6, 1.55);
    roverGroup.add(laserCone);

    // Lighting
    const amb = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(amb);

    const roverHeadlight = new THREE.SpotLight(0xD5FF3F, 3, 15, Math.PI / 4, 0.4);
    roverHeadlight.position.set(0, 0.7, 0.4);
    roverHeadlight.target.position.set(0, -0.5, 6);
    scene.add(roverHeadlight);
    scene.add(roverHeadlight.target);

    let animId;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Rover gentle oscillation & wheel rotation
      roverGroup.position.y = -0.6 + Math.sin(t * 8) * 0.015;
      wheelFL.rotation.x = t * 6;
      wheelFR.rotation.x = t * 6;
      wheelBL.rotation.x = t * 6;
      wheelBR.rotation.x = t * 6;

      // Laser scanning sweep
      laserCone.rotation.y = Math.sin(t * 3) * 0.25;

      // Camera subtle parallax
      camera.position.x = Math.sin(t * 0.8) * 0.3;
      camera.position.y = 1.2 + Math.cos(t * 0.6) * 0.1;
      camera.lookAt(0, 0.1, -1);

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
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      tunnelGeo.dispose();
      tunnelMat.dispose();
      chassisGeo.dispose();
      chassisMat.dispose();
      wheelGeo.dispose();
      wheelMat.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '340px', backgroundColor: '#0B0D0F', borderRadius: '8px', overflow: 'hidden' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--accent-lime)',
        letterSpacing: '0.08em',
        backgroundColor: 'rgba(17, 19, 21, 0.85)',
        padding: '4px 10px',
        borderRadius: '3px',
        border: '1px solid var(--border-subtle)'
      }}>
        [ TERRANEX DIGITAL TWIN // MINE SIMULATION ]
      </div>
      <div style={{
        position: 'absolute',
        bottom: '12px',
        right: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.65rem',
        color: '#A1A6AD',
        backgroundColor: 'rgba(17, 19, 21, 0.85)',
        padding: '4px 8px',
        borderRadius: '3px'
      }}>
        LIDAR / SONAR: ACTIVE | AUTONOMOUS ROVER
      </div>
    </div>
  );
}

