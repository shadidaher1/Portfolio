"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Deterministic PRNG so the graph is stable across renders.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CLUSTERS = 5; // one per section: top / work / stack / about / contact
const NODES_PER = 24;
const SPACING = 4.2;

function buildGraph() {
  const rnd = mulberry32(20260609);
  const nodes: THREE.Vector3[] = [];
  for (let c = 0; c < CLUSTERS; c++) {
    const cx = (c - (CLUSTERS - 1) / 2) * SPACING;
    const cy = Math.sin(c * 1.3) * 1.3;
    const cz = Math.cos(c * 0.9) * 1.8;
    for (let i = 0; i < NODES_PER; i++) {
      const r = 1.2 + rnd() * 1.7;
      const theta = rnd() * Math.PI * 2;
      const phi = Math.acos(2 * rnd() - 1);
      nodes.push(
        new THREE.Vector3(
          cx + r * Math.sin(phi) * Math.cos(theta),
          cy + r * Math.sin(phi) * Math.sin(theta),
          cz + r * Math.cos(phi),
        ),
      );
    }
  }
  const edges: Array<[number, number]> = [];
  for (let c = 0; c < CLUSTERS; c++) {
    const base = c * NODES_PER;
    for (let i = 0; i < NODES_PER; i++) {
      for (let k = 0; k < 2; k++) {
        const b = base + Math.floor(rnd() * NODES_PER);
        if (b !== base + i) edges.push([base + i, b]);
      }
    }
    if (c < CLUSTERS - 1) {
      for (let k = 0; k < 3; k++) {
        edges.push([
          base + Math.floor(rnd() * NODES_PER),
          (c + 1) * NODES_PER + Math.floor(rnd() * NODES_PER),
        ]);
      }
    }
  }
  return { nodes, edges };
}

function makeDotTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.3, "rgba(255,255,255,0.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export function SystemGraph({
  color,
  dark,
  reduced,
}: {
  color: THREE.Color;
  dark: boolean;
  reduced: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const pointsMat = useRef<THREE.PointsMaterial>(null);
  const lineMat = useRef<THREE.LineBasicMaterial>(null);
  const start = useRef<number | null>(null);

  const sprite = useMemo(() => makeDotTexture(), []);
  const { positions, linePositions } = useMemo(() => {
    const { nodes, edges } = buildGraph();
    const positions = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      positions[i * 3] = n.x;
      positions[i * 3 + 1] = n.y;
      positions[i * 3 + 2] = n.z;
    });
    const linePositions = new Float32Array(edges.length * 6);
    edges.forEach((e, i) => {
      const a = nodes[e[0]];
      const b = nodes[e[1]];
      linePositions.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
    });
    return { positions, linePositions };
  }, []);

  const baseOpacity = dark ? 0.9 : 0.85;
  const lineOpacity = dark ? 0.13 : 0.2;
  const blending = dark ? THREE.AdditiveBlending : THREE.NormalBlending;

  useFrame(({ clock }) => {
    // Power-on ramp only; camera motion (CameraRig) provides the life, so the
    // graph itself stays still when idle — keeps the on-demand loop quiet.
    if (start.current === null) start.current = clock.elapsedTime;
    const k = reduced ? 1 : Math.min(1, (clock.elapsedTime - start.current) / 1.6);
    if (pointsMat.current) pointsMat.current.opacity = baseOpacity * k;
    if (lineMat.current) lineMat.current.opacity = lineOpacity * k;
  });

  return (
    <group ref={group} rotation={[0.05, 0.12, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMat}
          map={sprite}
          color={color}
          size={0.13}
          sizeAttenuation
          transparent
          depthWrite={false}
          blending={blending}
          opacity={reduced ? baseOpacity : 0}
          alphaTest={0.01}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          ref={lineMat}
          color={color}
          transparent
          depthWrite={false}
          blending={blending}
          opacity={reduced ? lineOpacity : 0}
        />
      </lineSegments>
    </group>
  );
}
