import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// 3D Core with Scroll-Linked & Mouse-Interactive Kinematics
function CoreMesh({ mode = 'core', isAudioPlaying = false }) {
  const groupRef = useRef();
  const meshRef = useRef();
  const wireframeRef = useRef();
  const scrollRef = useRef(0);

  // Sync scroll position for 3D camera/rotation linkage
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Custom geometries based on mode
  const { geometry, wireGeometry } = useMemo(() => {
    let geo;
    if (mode === 'torus') {
      geo = new THREE.TorusKnotGeometry(1.4, 0.45, 128, 32, 2, 3);
    } else if (mode === 'nebula') {
      geo = new THREE.OctahedronGeometry(1.8, 4);
    } else {
      geo = new THREE.IcosahedronGeometry(1.65, 3);
    }
    return {
      geometry: geo,
      wireGeometry: geo.clone()
    };
  }, [mode]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const speed = isAudioPlaying ? 1.7 : 1.0;
    const scroll = scrollRef.current; // 0 to 1

    // Scroll-linked rotation & tilt
    groupRef.current.rotation.y = t * 0.25 * speed + scroll * Math.PI * 3;
    groupRef.current.rotation.x = t * 0.18 * speed + Math.sin(scroll * Math.PI) * 0.8;
    groupRef.current.rotation.z = Math.cos(scroll * Math.PI * 2) * 0.3;

    // Mouse parallax tracking with spring interpolation
    const mouseX = state.pointer.x * 1.2;
    const mouseY = state.pointer.y * 1.2;
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, mouseX, 0.06);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, mouseY, 0.06);

    // Audio reactive & scroll scale
    const audioScale = 1 + Math.sin(t * (isAudioPlaying ? 4.5 : 2)) * (isAudioPlaying ? 0.08 : 0.03);
    const scrollScale = 1 - scroll * 0.25; // subtly recedes on deep scroll
    const finalScale = audioScale * scrollScale;
    groupRef.current.scale.set(finalScale, finalScale, finalScale);

    // Dynamic wireframe pulsing
    if (wireframeRef.current) {
      wireframeRef.current.rotation.y = -t * 0.3 * speed;
      wireframeRef.current.rotation.x = -t * 0.2 * speed;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Glossy Obsidian Dark Core */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshPhysicalMaterial
          color="#0d0407"
          roughness={0.12}
          metalness={0.92}
          clearcoat={1.0}
          clearcoatRoughness={0.08}
          reflectivity={0.95}
        />
      </mesh>

      {/* Cyber Glowing Crimson Wireframe Shell */}
      <mesh ref={wireframeRef} geometry={wireGeometry} scale={1.035}>
        <meshBasicMaterial
          color="#ff283b"
          wireframe
          transparent
          opacity={isAudioPlaying ? 0.75 : 0.45}
        />
      </mesh>

      {/* Inner Glowing Point Light */}
      <pointLight color="#ff283b" intensity={isAudioPlaying ? 3.0 : 1.8} distance={5} />
    </group>
  );
}

// Orbiting Particle Cloud with Scroll Dispersion
function ParticleRing({ count = 900 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorCrimson = new THREE.Color('#ff283b');
    const colorWhite = new THREE.Color('#ffffff');
    const colorDarkRed = new THREE.Color('#440008');

    for (let i = 0; i < count; i++) {
      const radius = 2.4 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI * 0.85;

      pos[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pos[i * 3 + 1] = radius * Math.sin(phi);
      pos[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      const mixed = Math.random() > 0.45 ? colorCrimson : (Math.random() > 0.5 ? colorWhite : colorDarkRed);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.07;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.2;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export default function InteractiveCore({ mode = 'core', isAudioPlaying = false, className = '' }) {
  return (
    <div className={`relative w-full h-full pointer-events-auto ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        {/* Intense Crimson Key Light */}
        <pointLight position={[4, 3, 4]} color="#ff283b" intensity={4.0} distance={12} />
        {/* Cool Rim Light */}
        <pointLight position={[-4, -3, -2]} color="#00f0ff" intensity={1.5} distance={10} />
        {/* Deep Violet Back Fill */}
        <pointLight position={[0, -4, 3]} color="#9333ea" intensity={1.2} distance={8} />

        <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.8}>
          <CoreMesh mode={mode} isAudioPlaying={isAudioPlaying} />
          <ParticleRing count={850} />
        </Float>
      </Canvas>
    </div>
  );
}
