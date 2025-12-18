"use client";

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PointMaterial, Points } from "@react-three/drei";
import * as THREE from "three";

// Core particle system - the "Mother" nucleus
function CoreParticles({ count = 2000, mousePosition }: { count?: number; mousePosition: THREE.Vector2 }) {
  const ref = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Create a sphere distribution for the core
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 0.5;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  const originalPositions = useMemo(() => positions.slice(), [positions]);

  useFrame((state) => {
    if (!ref.current) return;
    
    const time = state.clock.getElapsedTime();
    const positionArray = ref.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const originalX = originalPositions[i3];
      const originalY = originalPositions[i3 + 1];
      const originalZ = originalPositions[i3 + 2];
      
      // Organic pulsing motion
      const pulseFreq = 0.5 + Math.sin(i * 0.1) * 0.2;
      const pulse = 1 + Math.sin(time * pulseFreq + i * 0.05) * 0.08;
      
      // Mouse influence - particles move away from cursor
      const mouseInfluence = new THREE.Vector3(
        mousePosition.x * 2 - originalX,
        mousePosition.y * 2 - originalY,
        0
      );
      const distToMouse = mouseInfluence.length();
      const attraction = Math.exp(-distToMouse * 0.5) * 0.3;
      
      positionArray[i3] = originalX * pulse + mouseInfluence.x * attraction * 0.1;
      positionArray[i3 + 1] = originalY * pulse + mouseInfluence.y * attraction * 0.1;
      positionArray[i3 + 2] = originalZ * pulse;
    }
    
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y = time * 0.05;
    ref.current.rotation.x = Math.sin(time * 0.03) * 0.1;
    
    // Pulsing glow effect
    if (materialRef.current) {
      materialRef.current.size = 0.015 + Math.sin(time * 2) * 0.003;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        ref={materialRef}
        transparent
        color="#fbbf24"
        size={0.015}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// Child nodes that emerge when hovering
function ChildNodes({ count = 500, mousePosition, isHovering }: { count?: number; mousePosition: THREE.Vector2; isHovering: boolean }) {
  const ref = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Distribute in a wider sphere around the core
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.5 + Math.random() * 1.5;
      
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  const originalPositions = useMemo(() => positions.slice(), [positions]);

  useFrame((state) => {
    if (!ref.current) return;
    
    const time = state.clock.getElapsedTime();
    const positionArray = ref.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const originalX = originalPositions[i3];
      const originalY = originalPositions[i3 + 1];
      const originalZ = originalPositions[i3 + 2];
      
      // When hovering, particles move outward (emergence effect)
      const emergeFactor = isHovering ? 1.3 : 1;
      const orbitSpeed = 0.2 + Math.sin(i * 0.05) * 0.1;
      
      // Orbital motion around the core
      const angle = time * orbitSpeed + i * 0.1;
      const radius = Math.sqrt(originalX ** 2 + originalY ** 2);
      
      positionArray[i3] = Math.cos(angle) * radius * emergeFactor + Math.sin(time + i) * 0.05;
      positionArray[i3 + 1] = originalY * emergeFactor + Math.cos(time * 0.5 + i * 0.1) * 0.05;
      positionArray[i3 + 2] = Math.sin(angle) * radius * emergeFactor;
    }
    
    ref.current.geometry.attributes.position.needsUpdate = true;
    
    // Opacity based on hover state
    const material = ref.current.material as THREE.PointsMaterial;
    material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.8 : 0.3, 0.05);
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#d946ef"
        size={0.008}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.3}
      />
    </Points>
  );
}

// Connecting lines between core and child nodes
function ProtectiveField({ mousePosition, isHovering }: { mousePosition: THREE.Vector2; isHovering: boolean }) {
  const ref = useRef<THREE.LineSegments>(null);
  const lineCount = 50;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(lineCount * 6); // 2 points per line, 3 coords each
    for (let i = 0; i < lineCount; i++) {
      // Start point (from core)
      const theta1 = Math.random() * Math.PI * 2;
      const phi1 = Math.acos(2 * Math.random() - 1);
      const r1 = 1.5;
      
      pos[i * 6] = r1 * Math.sin(phi1) * Math.cos(theta1);
      pos[i * 6 + 1] = r1 * Math.sin(phi1) * Math.sin(theta1);
      pos[i * 6 + 2] = r1 * Math.cos(phi1);
      
      // End point (to outer shell)
      const r2 = 3 + Math.random();
      pos[i * 6 + 3] = r2 * Math.sin(phi1) * Math.cos(theta1);
      pos[i * 6 + 4] = r2 * Math.sin(phi1) * Math.sin(theta1);
      pos[i * 6 + 5] = r2 * Math.cos(phi1);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    
    const time = state.clock.getElapsedTime();
    ref.current.rotation.y = time * 0.02;
    ref.current.rotation.x = Math.sin(time * 0.01) * 0.1;
    
    const material = ref.current.material as THREE.LineBasicMaterial;
    material.opacity = THREE.MathUtils.lerp(material.opacity, isHovering ? 0.4 : 0.1, 0.05);
  });

  return (
    <lineSegments ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={lineCount * 2}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        color="#10b981"
        transparent
        opacity={0.1}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

// Ambient floating particles in background
function AmbientParticles({ count = 1000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.01;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#627d98"
        size={0.005}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.5}
      />
    </Points>
  );
}

// Scene component that handles mouse tracking
function Scene({ scrollProgress }: { scrollProgress: number }) {
  const { viewport } = useThree();
  const mousePosition = useRef(new THREE.Vector2(0, 0));
  const isHovering = useRef(false);
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mousePosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const handleMouseEnter = () => {
      isHovering.current = true;
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseenter", handleMouseEnter);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  useFrame(() => {
    if (!groupRef.current) return;
    
    // Scale and move based on scroll progress
    const targetScale = 1 - scrollProgress * 0.3;
    const targetY = scrollProgress * 2;
    
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05));
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
  });

  return (
    <group ref={groupRef}>
      <AmbientParticles count={800} />
      <CoreParticles count={2500} mousePosition={mousePosition.current} />
      <ChildNodes count={600} mousePosition={mousePosition.current} isHovering={isHovering.current} />
      <ProtectiveField mousePosition={mousePosition.current} isHovering={isHovering.current} />
    </group>
  );
}

interface NurtureCoreProps {
  scrollProgress?: number;
}

export function NurtureCore({ scrollProgress = 0 }: NurtureCoreProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <color attach="background" args={["#0a1929"]} />
        <fog attach="fog" args={["#0a1929", 5, 15]} />
        <ambientLight intensity={0.5} />
        <Scene scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}


