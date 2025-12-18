"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PointMaterial } from "@react-three/drei";
import * as THREE from "three";

interface ChaosToOrderProps {
  scrollProgress?: number;
  count?: number;
}

function ChaosToOrder({ scrollProgress = 0, count = 3000 }: ChaosToOrderProps) {
  const ref = useRef<THREE.Points>(null);
  
  const { chaosPositions, orderPositions, colors } = useMemo(() => {
    const chaos = new Float32Array(count * 3);
    const order = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const chaosColor = new THREE.Color("#627d98");
    
    for (let i = 0; i < count; i++) {
      chaos[i * 3] = (Math.random() - 0.5) * 15;
      chaos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      chaos[i * 3 + 2] = (Math.random() - 0.5) * 8;
      
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.2 + Math.random() * 0.3;
      order[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      order[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      order[i * 3 + 2] = r * Math.cos(phi);
      
      cols[i * 3] = chaosColor.r;
      cols[i * 3 + 1] = chaosColor.g;
      cols[i * 3 + 2] = chaosColor.b;
    }
    
    return { chaosPositions: chaos, orderPositions: order, colors: cols };
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(chaosPositions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [chaosPositions, colors]);

  useFrame((state) => {
    if (!ref.current) return;
    const time = state.clock.getElapsedTime();
    const positionArray = ref.current.geometry.attributes.position.array as Float32Array;
    const colorArray = ref.current.geometry.attributes.color.array as Float32Array;
    const chaosColor = new THREE.Color("#627d98");
    const orderColor = new THREE.Color("#fbbf24");
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const easeProgress = easeInOutCubic(scrollProgress);
      const individualDelay = (i / count) * 0.3;
      const adjustedProgress = Math.max(0, Math.min(1, (easeProgress - individualDelay) / (1 - individualDelay)));
      
      positionArray[i3] = THREE.MathUtils.lerp(chaosPositions[i3], orderPositions[i3], adjustedProgress);
      positionArray[i3 + 1] = THREE.MathUtils.lerp(chaosPositions[i3 + 1], orderPositions[i3 + 1], adjustedProgress);
      positionArray[i3 + 2] = THREE.MathUtils.lerp(chaosPositions[i3 + 2], orderPositions[i3 + 2], adjustedProgress);
      
      if (adjustedProgress > 0.9) {
        const pulse = Math.sin(time * 2 + i * 0.1) * 0.02;
        positionArray[i3] *= 1 + pulse;
        positionArray[i3 + 1] *= 1 + pulse;
        positionArray[i3 + 2] *= 1 + pulse;
      }
      
      const lerpedColor = new THREE.Color().lerpColors(chaosColor, orderColor, adjustedProgress);
      colorArray[i3] = lerpedColor.r;
      colorArray[i3 + 1] = lerpedColor.g;
      colorArray[i3 + 2] = lerpedColor.b;
    }
    
    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.geometry.attributes.color.needsUpdate = true;
    ref.current.rotation.y = time * 0.05 + scrollProgress * Math.PI * 0.5;
  });

  return (
    <points ref={ref} geometry={geometry} frustumCulled={false}>
      <PointMaterial transparent vertexColors size={0.02} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.8} />
    </points>
  );
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export interface ParticleFieldProps {
  scrollProgress?: number;
}

export function ParticleField({ scrollProgress = 0 }: ParticleFieldProps) {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
        <color attach="background" args={["#0a1929"]} />
        <fog attach="fog" args={["#0a1929", 4, 12]} />
        <ChaosToOrder scrollProgress={scrollProgress} count={4000} />
      </Canvas>
    </div>
  );
}
