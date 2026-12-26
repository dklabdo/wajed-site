'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import P from '@/lib/logo-paths.json';

const S = 0.01; // svg units -> scene units
const CX = 327, CY = 309; // body centre

function shapesOf(d: string) {
  const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
  return data.paths.flatMap((p) => p.toShapes());
}

function extrude(d: string, depth: number, bevel: number, scale = 1, about?: [number, number]) {
  const g = new THREE.ExtrudeGeometry(shapesOf(d), { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 1.4, bevelSegments: 6, curveSegments: 28 });
  g.translate(-(about?.[0] ?? CX), -(about?.[1] ?? CY), 0);
  if (scale !== 1) g.scale(scale, scale, 1);
  if (about) g.translate(about[0] - CX, about[1] - CY, 0);
  return g;
}

function gradientize(g: THREE.BufferGeometry, a: string, b: string, bounds: [number, number, number, number]) {
  const pos = g.attributes.position, col = new Float32Array(pos.count * 3);
  const ca = new THREE.Color(a), cb = new THREE.Color(b), c = new THREE.Color();
  const [x0, y0, x1, y1] = bounds;
  for (let i = 0; i < pos.count; i++) {
    const t = THREE.MathUtils.clamp(((pos.getX(i) - x0) / (x1 - x0) + (pos.getY(i) - y0) / (y1 - y0)) / 2, 0, 1);
    c.copy(ca).lerp(cb, Math.pow(t, 0.9)); col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}

function Mascot({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const root = useRef<THREE.Group>(null);
  const pupils = useRef<THREE.Group>(null);
  const geo = useMemo(() => {
    const flip = (g: THREE.BufferGeometry) => g; // y flipped by group scale
    const bounds: [number, number, number, number] = [-330, -310, 330, 310];
    return {
      outline: extrude(P.body, 70, 22, 1.07),
      body: gradientize(extrude(P.body, 90, 14), '#06C029', '#A6FF45', bounds),
      rimL: flip(extrude(P.eyeL, 40, 10, 1.04, [272, 375])), rimR: flip(extrude(P.eyeR, 40, 10, 1.04, [407, 361])),
      irisL: gradientize(extrude(P.eyeL, 30, 6, 0.82, [272, 375]), '#06C029', '#7BF03A', [-200, -300, 200, 300]),
      irisR: gradientize(extrude(P.eyeR, 30, 6, 0.82, [407, 361]), '#12CC2C', '#9CFF40', [-200, -300, 200, 300]),
      pL: extrude(P.pupilL, 24, 5), pR: extrude(P.pupilR, 24, 5),
    };
  }, []);
  useFrame((st, dt) => {
    const r = root.current!, p = pointer.current;
    const k = 1 - Math.pow(0.0005, dt);
    r.rotation.y += ((p.x * 0.55) - r.rotation.y) * k;
    r.rotation.x += ((-p.y * 0.35) - r.rotation.x) * k;
    r.rotation.z = Math.sin(st.clock.elapsedTime * 0.8) * 0.04;
    const pg = pupils.current!;
    pg.position.x += (p.x * 28 - pg.position.x) * k;
    pg.position.y += (p.y * 22 - pg.position.y) * k;
  });
  const m = (c: string, extra = {}) => <meshPhysicalMaterial color={c} roughness={0.28} metalness={0.05} clearcoat={0.9} clearcoatRoughness={0.2} {...extra} />;
  return (
    <group ref={root} scale={[S, -S, S]}>
      <group position={[0, 0, -60]}>
        <mesh geometry={geo.outline}>{m('#ffffff', { roughness: 0.4 })}</mesh>
      </group>
      <mesh geometry={geo.body}><meshPhysicalMaterial vertexColors roughness={0.3} clearcoat={1} clearcoatRoughness={0.15} /></mesh>
      <group position={[0, 0, 100]}>
        <mesh geometry={geo.rimL}>{m('#ffffff', { roughness: 0.35 })}</mesh>
        <mesh geometry={geo.rimR}>{m('#ffffff', { roughness: 0.35 })}</mesh>
      </group>
      <group position={[0, 0, 138]}>
        <mesh geometry={geo.irisL}><meshPhysicalMaterial vertexColors roughness={0.25} clearcoat={1} /></mesh>
        <mesh geometry={geo.irisR}><meshPhysicalMaterial vertexColors roughness={0.25} clearcoat={1} /></mesh>
      </group>
      <group ref={pupils} position={[0, 0, 165]}>
        <mesh geometry={geo.pL}><meshStandardMaterial color="#050805" roughness={0.15} metalness={0.3} /></mesh>
        <mesh geometry={geo.pR}><meshStandardMaterial color="#050805" roughness={0.15} metalness={0.3} /></mesh>
      </group>
    </group>
  );
}

export default function Mascot3D({ className = '' }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const el = wrap.current!;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      // normalised against the viewport so eyes follow the cursor anywhere on screen
      pointer.current.x = THREE.MathUtils.clamp(((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 2.4, -1, 1);
      pointer.current.y = THREE.MathUtils.clamp(-((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 2.4, -1, 1);
    };
    window.addEventListener('pointermove', move);
    return () => { io.disconnect(); window.removeEventListener('pointermove', move); };
  }, []);
  return (
    <div ref={wrap} className={`mascot3d ${className}`} aria-hidden>
      <Canvas dpr={[1, 2]} frameloop={visible ? 'always' : 'never'} camera={{ position: [0, 0, 17], fov: 32 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={1.15} />
        <directionalLight position={[4, 5, 6]} intensity={2.6} />
        <pointLight position={[-5, -2, 4]} intensity={30} color="#9CFF40" />
        <pointLight position={[3, -4, 3]} intensity={18} color="#ffffff" />
        <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.9}>
          <Mascot pointer={pointer} />
        </Float>
      </Canvas>
    </div>
  );
}
