"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Orb() {
  const ref = useRef<Mesh>(null);
  useFrame((state) => { if (ref.current) { ref.current.rotation.y = state.clock.elapsedTime * .22; ref.current.rotation.x = Math.sin(state.clock.elapsedTime * .3) * .15; } });
  return <Float speed={1.4} rotationIntensity={.5} floatIntensity={.75}><mesh ref={ref}><icosahedronGeometry args={[1.45,5]} /><meshStandardMaterial color="#818cf8" emissive="#4f46e5" emissiveIntensity={1.2} metalness={.72} roughness={.2} wireframe /></mesh></Float>;
}
export function AiOrb() { return <div aria-hidden className="h-[280px] w-[280px] sm:h-[380px] sm:w-[380px]"><Canvas camera={{ position:[0,0,4.6], fov:42 }} dpr={[1,1.5]}><ambientLight intensity={.6}/><pointLight position={[4,3,3]} intensity={24} color="#a78bfa"/><pointLight position={[-4,-2,2]} intensity={12} color="#22d3ee"/><Orb/></Canvas></div>; }
