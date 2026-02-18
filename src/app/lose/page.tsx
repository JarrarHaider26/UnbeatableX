'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';

export default function LosePage() {
  const { resetGame } = useGame();
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.z = 5;
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);

    const light = new THREE.PointLight(0xffffff, 1, 100);
    light.position.set(0, 0, 5);
    scene.add(light);

    const material = new THREE.MeshStandardMaterial({ color: 0x6F00FF, roughness: 0.5 });
    const pieces: THREE.Mesh[] = [];
    for (let i = 0; i < 50; i++) {
        const geometry = Math.random() > 0.5 ? new THREE.BoxGeometry(0.2, 1, 0.2) : new THREE.TorusGeometry(0.4, 0.1, 16, 100);
        const piece = new THREE.Mesh(geometry, material);
        piece.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 10
        );
        piece.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        scene.add(piece);
        pieces.push(piece);
    }
    
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      requestAnimationFrame(animate);
      pieces.forEach(p => {
        p.position.y -= 0.5 * delta;
        p.rotation.x += 0.2 * delta;
        if(p.position.y < -6) p.position.y = 6;
      });
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      currentMount.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center">
       <div ref={mountRef} className="absolute inset-0 z-0" />
      <div className="relative z-10 p-8 bg-background/50 backdrop-blur-sm rounded-xl">
        <h1 className="text-7xl font-bold text-destructive">You lost the challenge</h1>
        <p className="mt-4 text-2xl text-foreground">Better luck next time.</p>
        <Button onClick={resetGame} className="mt-8">
          Try Again
        </Button>
      </div>
    </div>
  );
}
