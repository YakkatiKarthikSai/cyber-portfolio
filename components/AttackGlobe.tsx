"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Line, Text } from "@react-three/drei";

function Globe() {
  return (
    <mesh>
      <sphereGeometry args={[2, 64, 64]} />
      <meshBasicMaterial color="#00d4ff" wireframe />
    </mesh>
  );
}

function ThreatNodes() {
  const nodes = [
    {
      pos: [1.5, 0.8, 0],
      name: "USA",
    },
    {
      pos: [-1.6, 1.0, 0.3],
      name: "INDIA",
    },
    {
      pos: [0.4, -1.7, 0.4],
      name: "SINGAPORE",
    },
    {
      pos: [-1.8, -0.5, 0],
      name: "BRAZIL",
    },
    {
      pos: [1.3, -1.2, 0.5],
      name: "JAPAN",
    },
    {
      pos: [1.0, -1.5, -0.5],
      name: "AUSTRALIA",
    },
    {
      pos: [0.2, -0.8, 1.5],
      name: "GERMANY",
    },
    {
      pos: [-0.5, 1.7, -0.4],
      name: "UK",
    },
    {
      pos: [0.9, 1.4, -0.9],
      name: "CANADA",
    },
    {
      pos: [-1.2, -1.4, 0.7],
      name: "SOUTH AFRICA",
    },
  ];

  return (
    <>
      {nodes.map((node, index) => (
        <group key={index} position={[node.pos[0], node.pos[1], node.pos[2]]}>
          <mesh>
            <sphereGeometry args={[0.05]} />
            <meshBasicMaterial color="#00ff99" />
          </mesh>
          <Text
            position={[0, 0.18, 0]}
            fontSize={0.14}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            {node.name}
          </Text>
        </group>
      ))}
    </>
  );
}

function AttackRoutes() {
  return (
    <>
      <Line
        points={[
          [-1.6, 1.0, 0.3],
          [1.5, 0.8, 0],
        ]}
        color="#00ff99"
      />

      <Line
        points={[
          [1.5, 0.8, 0],
          [0.2, -0.8, 1.5],
        ]}
        color="#00d4ff"
      />

      <Line
        points={[
          [0.2, -0.8, 1.5],
          [1.3, -1.2, 0.5],
        ]}
        color="#7c3aed"
      />

      <Line
        points={[
          [1.3, -1.2, 0.5],
          [0.4, -1.7, 0.4],
        ]}
        color="#ffaa00"
      />

      <Line
        points={[
          [0.4, -1.7, 0.4],
          [1.0, -1.5, -0.5],
        ]}
        color="#00ffff"
      />

      <Line
        points={[
          [-0.5, 1.7, -0.4],
          [-1.6, 1.0, 0.3],
        ]}
        color="#ff00ff"
      />

      <Line
        points={[
          [0.9, 1.4, -0.9],
          [1.5, 0.8, 0],
        ]}
        color="#ff4444"
      />

      <Line
        points={[
          [-1.8, -0.5, 0],
          [1.3, -1.2, 0.5],
        ]}
        color="#00d4ff"
      />

      <Line
        points={[
          [-1.2, -1.4, 0.7],
          [1.5, 0.8, 0],
        ]}
        color="#00ff99"
      />

      <Line
        points={[
          [-1.2, -1.4, 0.7],
          [0.2, -0.8, 1.5],
        ]}
        color="#ff8800"
      />
    </>
  );
}

function ThreatPanel() {
  return (
    <div
      className="
      mt-8
      bg-[#111827]/80
      border
      border-green-500
      rounded-xl
      p-6
      font-mono
      "
    >
      <h3 className="text-green-400 text-xl mb-4">Active Threat Routes</h3>

      <div className="space-y-2 text-gray-300">
        <p>🇮🇳 INDIA → 🇺🇸 USA</p>
        <p>🇺🇸 USA → 🇩🇪 GERMANY</p>
        <p>🇩🇪 GERMANY → 🇯🇵 JAPAN</p>
        <p>🇯🇵 JAPAN → 🇸🇬 SINGAPORE</p>
        <p>🇸🇬 SINGAPORE → 🇦🇺 AUSTRALIA</p>
        <p>🇬🇧 UK → 🇮🇳 INDIA</p>
        <p>🇨🇦 CANADA → 🇺🇸 USA</p>
        <p>🇧🇷 BRAZIL → 🇯🇵 JAPAN</p>
        <p>🇿🇦 SOUTH AFRICA → 🇩🇪 GERMANY</p>
      </div>
    </div>
  );
}

export default function AttackGlobe() {
  return (
    <section className="max-w-7xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold text-green-400 text-center mb-4">
        Global Security Operations
      </h2>

      <p className="text-center text-gray-400 mb-10">
        Threat Intelligence Network
      </p>

      <div
        className="
        h-[650px]
        bg-[#050816]
        border
        border-cyan-500
        rounded-2xl
        overflow-hidden
        shadow-[0_0_50px_rgba(0,212,255,0.25)]
        "
      >
        <Canvas camera={{ position: [0, 0, 6] }}>
          <ambientLight intensity={2} />

          <pointLight position={[10, 10, 10]} intensity={2} />

          <Globe />

          <ThreatNodes />

          <AttackRoutes />

          <OrbitControls autoRotate autoRotateSpeed={0.6} enableZoom={false} />
        </Canvas>
      </div>

      <ThreatPanel />
    </section>
  );
}
