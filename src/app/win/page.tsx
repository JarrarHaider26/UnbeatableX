'use client';

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Button } from '@/components/ui/button';
import { useGame } from '@/context/GameContext';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export default function WinPage() {
  const { playerName, resetGame } = useGame();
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

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 1.5, 0.4, 0.85));

    // Trophy
    const trophyMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.8, roughness: 0.2, emissive: 0xaa8800, emissiveIntensity: 0.5 });
    const cupGeo = new THREE.CylinderGeometry(0.5, 0.3, 1, 32);
    const baseGeo = new THREE.CylinderGeometry(0.6, 0.8, 0.5, 32);
    const cup = new THREE.Mesh(cupGeo, trophyMaterial);
    cup.position.y = 0.5;
    const base = new THREE.Mesh(baseGeo, trophyMaterial);
    base.position.y = -0.75;
    const trophy = new THREE.Group();
    trophy.add(cup, base);
    trophy.scale.set(1.5,1.5,1.5);
    scene.add(trophy);

    const light = new THREE.PointLight(0xffffff, 2, 100);
    light.position.set(2, 5, 5);
    scene.add(light);
    scene.add(new THREE.AmbientLight(0xffffff, 0.5));
    
    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 5000;
    const posArray = new Float32Array(particlesCnt * 3);
    for (let i = 0; i < particlesCnt * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({ size: 0.015, color: 0x00ffff });
    const particleMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particleMesh);

    const animate = () => {
      requestAnimationFrame(animate);
      trophy.rotation.y += 0.01;
      particleMesh.rotation.y += 0.001;
      composer.render();
    };
    animate();

    const onResize = () => {
      camera.aspect = currentMount.clientWidth / currentMount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
      composer.setSize(currentMount.clientWidth, currentMount.clientHeight);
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
        <h1 className="text-7xl font-bold glow">YOU WON!</h1>
        <p className="mt-4 text-2xl text-foreground">Congratulations, {playerName}!</p>
        <p className="mt-2 text-muted-foreground">Collect your prize from the counter.</p>
        <Button onClick={resetGame} className="mt-8">
          Play Again
        </Button>
      </div>
    </div>
  );
}
