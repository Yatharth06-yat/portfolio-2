import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export default function ContactEnvelope() {
  const containerRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.5);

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
    dir.position.set(3, 4, 3);
    scene.add(dir);

    // Palette Materials
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.35, metalness: 0.5 });
    const lavenderMat = new THREE.MeshStandardMaterial({ color: 0xD9B9FA, roughness: 0.4 });
    const yellowMat = new THREE.MeshStandardMaterial({ color: 0xF0B83D, roughness: 0.3 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.6 });

    // 1. Envelope Body (Lavender)
    const envBodyGeo = new THREE.BoxGeometry(2.0, 1.3, 0.08);
    const envBody = new THREE.Mesh(envBodyGeo, lavenderMat);
    group.add(envBody);

    // Black border outline
    const envEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(envBodyGeo),
      new THREE.LineBasicMaterial({ color: 0x171717, linewidth: 2 })
    );
    envBody.add(envEdge);

    // 2. Inner Letter Card (White with yellow marker)
    const letterGeo = new THREE.BoxGeometry(1.8, 1.1, 0.04);
    const letter = new THREE.Mesh(letterGeo, whiteMat);
    letter.position.set(0, 0, 0.02);
    group.add(letter);

    const stamp = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.35, 0.05), yellowMat);
    stamp.position.set(0.65, 0.35, 0.03);
    letter.add(stamp);

    // 3. Envelope Flap (Hinged at top)
    const flapPivot = new THREE.Group();
    flapPivot.position.set(0, 0.65, 0.04);
    group.add(flapPivot);

    const flapGeo = new THREE.ConeGeometry(1.0, 0.8, 4);
    flapGeo.rotateY(Math.PI / 4);
    flapGeo.rotateX(Math.PI / 2);
    const flap = new THREE.Mesh(flapGeo, lavenderMat);
    flap.position.set(0, -0.4, 0);
    flapPivot.add(flap);

    // Seal
    const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.06, 16), blackMat);
    seal.rotation.x = Math.PI / 2;
    seal.position.set(0, -0.4, 0.04);
    flapPivot.add(seal);

    // Click handler to toggle open
    const handleClick = () => {
      setIsOpen(prev => !prev);
    };

    container.addEventListener('click', handleClick);

    // Mouse Interaction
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

      group.rotation.y += (targetX - group.rotation.y) * 0.05 + Math.sin(t * 1.5) * 0.003;
      group.rotation.x += (targetY - group.rotation.x) * 0.05;

      // Animate flap opening and letter slide
      const targetFlapAngle = isOpen ? -Math.PI * 0.75 : 0;
      flapPivot.rotation.x = THREE.MathUtils.lerp(flapPivot.rotation.x, targetFlapAngle, 0.1);

      const targetLetterY = isOpen ? 0.75 : 0;
      letter.position.y = THREE.MathUtils.lerp(letter.position.y, targetLetterY, 0.1);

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
      envBodyGeo.dispose();
      letterGeo.dispose();
      flapGeo.dispose();
    };
  }, [isOpen]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '360px', cursor: 'pointer' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <div style={{
        position: 'absolute',
        bottom: '12px',
        left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.75rem',
        color: 'var(--color-black)',
        backgroundColor: 'var(--color-yellow)',
        border: '1.5px solid var(--color-black)',
        borderRadius: 'var(--radius-pill)',
        padding: '4px 12px',
        boxShadow: '3px 3px 0 var(--color-black)',
        whiteSpace: 'nowrap'
      }}>
        {isOpen ? '✉ ENVELOPE OPENED' : '✉ CLICK TO OPEN 3D LETTER'}
      </div>
    </div>
  );
}

