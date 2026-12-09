import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function DeskScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 450;
    const height = container.clientHeight || 450;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(2.5, 3.2, 4.2);
    camera.lookAt(0, 0.2, 0);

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

    const dir = new THREE.DirectionalLight(0xFFFFFF, 1.6);
    dir.position.set(3, 5, 2);
    dir.castShadow = true;
    scene.add(dir);

    const softFill = new THREE.DirectionalLight(0xD9B9FA, 0.7);
    softFill.position.set(-3, 2, -2);
    scene.add(softFill);

    // Palette Materials
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.35, metalness: 0.5 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xF6F3DE, roughness: 0.8 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.3 });

    // 1. Desk Surface
    const deskGeo = new THREE.CylinderGeometry(2.2, 2.2, 0.1, 32);
    const deskMat = new THREE.MeshStandardMaterial({ color: 0xECE7CF, roughness: 0.7 });
    const desk = new THREE.Mesh(deskGeo, deskMat);
    desk.position.y = -0.05;
    desk.receiveShadow = true;
    group.add(desk);

    // Desk edge ring
    const edge = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.03, 16, 64), blackMat);
    edge.rotation.x = Math.PI / 2;
    group.add(edge);

    // 2. Miniature Laptop with Code Screen
    const laptopGroup = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.04, 0.7), blackMat);
    base.castShadow = true;
    laptopGroup.add(base);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.65, 0.04), blackMat);
    lid.position.set(0, 0.32, -0.35);
    lid.rotation.x = 0.2;
    lid.castShadow = true;
    laptopGroup.add(lid);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), lavenderMat);
    screen.position.set(0, 0.32, -0.32);
    screen.rotation.x = 0.2;
    laptopGroup.add(screen);

    laptopGroup.position.set(-0.5, 0.04, 0.2);
    laptopGroup.rotation.y = 0.25;
    group.add(laptopGroup);

    // 3. Miniature Circuit Board (ESP32 / PCB)
    const pcbGroup = new THREE.Group();
    const pcb = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.5), blackMat);
    pcb.castShadow = true;
    pcbGroup.add(pcb);

    const chip = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.06, 0.2), lavenderMat);
    chip.position.set(0, 0.03, 0);
    pcbGroup.add(chip);

    const pin1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 8), yellowMat);
    pin1.position.set(-0.25, 0.04, 0.15);
    pcbGroup.add(pin1);

    pcbGroup.position.set(0.7, 0.04, 0.6);
    pcbGroup.rotation.y = -0.4;
    group.add(pcbGroup);

    // 4. Engineering Notebook & Pen
    const bookGroup = new THREE.Group();
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.05, 0.85), yellowMat);
    book.castShadow = true;
    bookGroup.add(book);

    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.7, 8), blackMat);
    pen.rotation.z = Math.PI / 2;
    pen.position.set(0, 0.04, 0);
    bookGroup.add(pen);

    bookGroup.position.set(0.8, 0.04, -0.5);
    bookGroup.rotation.y = 0.5;
    group.add(bookGroup);

    // 5. Miniature TERRANEX Rover Model
    const roverGroup = new THREE.Group();
    const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.18, 0.7), blackMat);
    roverGroup.add(rBody);

    const rMast = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 8), yellowMat);
    rMast.position.set(0, 0.2, 0.15);
    roverGroup.add(rMast);

    const rCam = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.1), lavenderMat);
    rCam.position.set(0, 0.35, 0.15);
    roverGroup.add(rCam);

    for (let i = -1; i <= 1; i += 2) {
      for (let j = -1; j <= 1; j += 2) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 12), blackMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(i * 0.3, -0.05, j * 0.25);
        roverGroup.add(w);
      }
    }

    roverGroup.position.set(-0.6, 0.12, -0.8);
    roverGroup.rotation.y = 0.8;
    group.add(roverGroup);

    // Mouse Interaction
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

      // Gentle turntable rotation
      group.rotation.y = t * 0.15 + mouseX * 0.3;
      camera.position.y = 3.2 + mouseY * 0.4;
      camera.lookAt(0, 0.2, 0);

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
      deskGeo.dispose();
      deskMat.dispose();
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: '420px' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        bottom: '12px',
        left: '12px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-lavender)',
        border: '1px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '3px 10px',
        boxShadow: '2px 2px 0 var(--color-black)'
      }}>
        [ MINIATURE 3D ENGINEERING BENCH ]
      </div>
    </div>
  );
}

