import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Generates node positions on a sphere
function generateNodes(count, radius) {
  const positions = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    positions.push([
      Math.cos(theta) * r * radius,
      y * radius,
      Math.sin(theta) * r * radius,
    ]);
  }
  return positions;
}

function Nodes({ mouseRef }) {
  const groupRef = useRef();
  const nodeCount = 22;
  const radius = 2.2;
  const nodePositions = useMemo(() => generateNodes(nodeCount, radius), []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.12;
    groupRef.current.rotation.x = Math.sin(t * 0.07) * 0.15;
    // Mouse tilt
    if (mouseRef.current) {
      const mx = (mouseRef.current.x / window.innerWidth - 0.5) * 0.3;
      const my = (mouseRef.current.y / window.innerHeight - 0.5) * 0.3;
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, -mx * 0.4, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, my * 0.3, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central glow sphere */}
      <mesh>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#6366f1"
          emissiveIntensity={3}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* Outer nodes */}
      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06 + (i % 3) * 0.025, 16, 16]} />
          <meshStandardMaterial
            color={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a855f7" : "#818cf8"}
            emissive={i % 3 === 0 ? "#22d3ee" : i % 3 === 1 ? "#a855f7" : "#6366f1"}
            emissiveIntensity={2}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}

      {/* Connections (lines) */}
      <Connections nodePositions={nodePositions} />

      {/* Orbit rings */}
      <OrbitRing radius={2.8} color="#6366f1" opacity={0.12} />
      <OrbitRing radius={3.3} color="#22d3ee" opacity={0.08} tilt={Math.PI / 3} />
      <OrbitRing radius={2.4} color="#a855f7" opacity={0.1} tilt={Math.PI / 5} />

      {/* Floating particles */}
      <FloatingParticles count={60} />
    </group>
  );
}

function Connections({ nodePositions }) {
  const lineRefs = useRef([]);
  const connections = useMemo(() => {
    const conns = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = new THREE.Vector3(...nodePositions[i]).distanceTo(
          new THREE.Vector3(...nodePositions[j])
        );
        if (dist < 2.6) {
          conns.push({ i, j, dist });
        }
      }
    }
    return conns.slice(0, 40);
  }, [nodePositions]);

  return (
    <>
      {connections.map(({ i, j, dist }, idx) => {
        const points = [
          new THREE.Vector3(...nodePositions[i]),
          new THREE.Vector3(...nodePositions[j]),
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const opacity = Math.max(0.05, 0.25 - dist * 0.07);
        return (
          <line key={idx}>
            <bufferGeometry attach="geometry" {...geometry} />
            <lineBasicMaterial
              attach="material"
              color="#818cf8"
              transparent
              opacity={opacity}
            />
          </line>
        );
      })}
    </>
  );
}

function OrbitRing({ radius, color, opacity, tilt = 0 }) {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = clock.getElapsedTime() * 0.3;
    }
  });

  const curve = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return pts;
  }, [radius]);

  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(curve), [curve]);

  return (
    <group rotation={[tilt, 0, 0]}>
      <line ref={meshRef}>
        <bufferGeometry attach="geometry" {...geometry} />
        <lineBasicMaterial attach="material" color={color} transparent opacity={opacity} />
      </line>
    </group>
  );
}

function FloatingParticles({ count }) {
  const meshRef = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, [count]);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.04;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#22d3ee"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export default function NeuralCore({ mouseRef }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#818cf8" />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#22d3ee" />
      <pointLight position={[0, 0, 8]} intensity={0.3} color="#a855f7" />
      <Nodes mouseRef={mouseRef} />
    </>
  );
}
