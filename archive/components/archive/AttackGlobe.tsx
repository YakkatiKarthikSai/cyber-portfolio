"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line, Text, Sphere } from "@react-three/drei";

import { useMemo, useRef } from "react";
import * as THREE from "three";

type NodeType = {
  name: string;
  position: [number, number, number];
};

const THREAT_NODES: NodeType[] = [
  {
    name: "USA",
    position: [1.55, 0.82, 0],
  },

  {
    name: "INDIA",
    position: [-1.45, 0.95, 0.35],
  },

  {
    name: "GERMANY",
    position: [0.25, -0.82, 1.55],
  },

  {
    name: "JAPAN",
    position: [1.35, -1.2, 0.55],
  },

  {
    name: "UK",
    position: [-0.55, 1.7, -0.45],
  },

  {
    name: "CANADA",
    position: [0.9, 1.45, -0.9],
  },

  {
    name: "BRAZIL",
    position: [-1.75, -0.45, 0],
  },

  {
    name: "AUSTRALIA",
    position: [1.0, -1.55, -0.5],
  },

  {
    name: "SINGAPORE",
    position: [0.45, -1.7, 0.45],
  },

  {
    name: "SOUTH AFRICA",
    position: [-1.15, -1.45, 0.75],
  },
];

function RotatingEarth() {
  const earthRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (!earthRef.current) return;

    earthRef.current.rotation.y += 0.0015;
  });

  return (
    <group>
      {/* Main Earth */}

      <Sphere ref={earthRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          color="#06101d"
          emissive="#00131c"
          emissiveIntensity={1}
          metalness={0.25}
          roughness={0.8}
        />
      </Sphere>

      {/* Wireframe Overlay */}

      <Sphere args={[2.01, 64, 64]}>
        <meshBasicMaterial
          color="#00d4ff"
          wireframe
          transparent
          opacity={0.35}
        />
      </Sphere>

      {/* Atmosphere */}

      <Sphere args={[2.08, 64, 64]}>
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}

function ThreatNodes() {
  return (
    <>
      {THREAT_NODES.map((node) => (
        <ThreatMarker key={node.name} node={node} />
      ))}
    </>
  );
}

function ThreatMarker({ node }: { node: NodeType }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const scale = 1 + Math.sin(clock.elapsedTime * 3) * 0.25;

    ref.current.scale.set(scale, scale, scale);
  });

  return (
    <group position={node.position}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.06, 24, 24]} />

        <meshBasicMaterial color="#00ff99" />
      </mesh>

      <Text
        position={[0, 0.18, 0]}
        fontSize={0.12}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {node.name}
      </Text>
    </group>
  );
}
function ThreatRoutes() {
  const routes = useMemo(
    () => [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 7],
      [7, 8],
      [8, 9],
      [9, 0],
      [2, 8],
      [5, 1],
      [4, 0],
      [7, 3],
      [6, 2],
    ],
    [],
  );

  return (
    <>
      {routes.map(([a, b], index) => (
        <AnimatedRoute
          key={index}
          start={THREAT_NODES[a].position}
          end={THREAT_NODES[b].position}
          color={
            ["#00ff99", "#00d4ff", "#ff4444", "#ffaa00", "#7c3aed", "#00ffff"][
              index % 6
            ]
          }
        />
      ))}
    </>
  );
}

function AnimatedRoute({
  start,
  end,
  color,
}: {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
}) {
  const pulse = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!pulse.current) return;

    const t = (clock.elapsedTime * 0.18) % 1;

    pulse.current.position.set(
      THREE.MathUtils.lerp(start[0], end[0], t),
      THREE.MathUtils.lerp(start[1], end[1], t),
      THREE.MathUtils.lerp(start[2], end[2], t),
    );
  });

  return (
    <>
      <Line points={[start, end]} color={color} lineWidth={2} />

      <mesh ref={pulse}>
        <sphereGeometry args={[0.05, 16, 16]} />

        <meshBasicMaterial color={color} />
      </mesh>
    </>
  );
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={1.5} />

      <pointLight position={[8, 8, 8]} intensity={2} color="#00d4ff" />

      <pointLight position={[-8, -6, -8]} intensity={1.5} color="#00ff99" />

      <directionalLight position={[0, 8, 5]} intensity={1} />
    </>
  );
}

function Scene() {
  return (
    <>
      <SceneLighting />

      <RotatingEarth />

      <ThreatNodes />

      <ThreatRoutes />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.45}
        enableZoom={false}
        enablePan={false}
      />
    </>
  );
}
export default function AttackGlobe() {
  return (
    <section id="threat-intelligence" className="max-w-7xl mx-auto py-24 px-6">
      <div className="text-center mb-10">
        <p className="text-green-400 tracking-[0.35em] uppercase text-sm">
          Global Security Operations
        </p>

        <h2 className="text-5xl font-black mt-4">
          Threat Intelligence Network
        </h2>

        <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
          Live visualization of simulated global cyber attack routes, monitoring
          nodes, and active threat intelligence.
        </p>
      </div>

      <div
        className="
        glow-card
        overflow-hidden
        rounded-3xl
        border
        border-cyan-500/30
        "
      >
        <div className="h-[700px]">
          <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
            <Scene />
          </Canvas>
        </div>
      </div>

      {/* Intelligence Panel */}

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="glow-card p-6">
          <p className="metric-title">ACTIVE ROUTES</p>

          <h2 className="metric-value mt-3">15</h2>

          <p className="text-slate-400 mt-4">
            Simulated attack paths currently monitored.
          </p>
        </div>

        <div className="glow-card p-6">
          <p className="metric-title">THREAT NODES</p>

          <h2 className="metric-value mt-3">{THREAT_NODES.length}</h2>

          <p className="text-slate-400 mt-4">Global monitoring locations.</p>
        </div>

        <div className="glow-card p-6">
          <p className="metric-title">SOC STATUS</p>

          <h2 className="text-3xl font-bold text-green-400 mt-3">
            OPERATIONAL
          </h2>

          <div className="flex items-center gap-3 mt-4">
            <div className="online-dot" />

            <span className="text-green-400">Live Monitoring Enabled</span>
          </div>
        </div>
      </div>

      {/* Live Routes */}

      <div className="glow-card mt-8 p-6">
        <h3 className="text-2xl font-bold text-green-400 mb-6">
          Active Threat Routes
        </h3>

        <div className="grid md:grid-cols-2 gap-4 font-mono text-sm">
          <div className="flex justify-between">
            <span>🇮🇳 INDIA → 🇺🇸 USA</span>
            <span className="text-red-400">HIGH</span>
          </div>

          <div className="flex justify-between">
            <span>🇺🇸 USA → 🇩🇪 GERMANY</span>
            <span className="text-yellow-400">MEDIUM</span>
          </div>

          <div className="flex justify-between">
            <span>🇯🇵 JAPAN → 🇸🇬 SINGAPORE</span>
            <span className="text-green-400">LOW</span>
          </div>

          <div className="flex justify-between">
            <span>🇨🇦 CANADA → 🇬🇧 UK</span>
            <span className="text-cyan-400">ACTIVE</span>
          </div>

          <div className="flex justify-between">
            <span>🇧🇷 BRAZIL → 🇿🇦 SOUTH AFRICA</span>
            <span className="text-purple-400">INFO</span>
          </div>

          <div className="flex justify-between">
            <span>🇩🇪 GERMANY → 🇦🇺 AUSTRALIA</span>
            <span className="text-green-400">SECURE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
