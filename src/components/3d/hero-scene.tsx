"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from "react";
import { Color, Group, Mesh, MeshPhysicalMaterial, PerspectiveCamera } from "three";

function ClinicalAssembly({ reducedMotion, compact, stage, storyScene }: { reducedMotion: boolean; compact: boolean; stage: number; storyScene: MutableRefObject<HTMLElement | null> }) {
  const chassis = useRef<Group>(null);
  const frame = useRef<Group>(null);
  const display = useRef<Group>(null);
  const sideModule = useRef<Group>(null);
  const camera = useRef<PerspectiveCamera>(null);
  const { pointer, set } = useThree();
  const progress = useRef(0);
  const glass = useMemo(() => new MeshPhysicalMaterial({ color: "#b9d8cc", roughness: 0.14, metalness: 0.08, transmission: 0.28, thickness: 0.24, clearcoat: 0.9 }), []);
  const alloy = useMemo(() => new MeshPhysicalMaterial({ color: "#a9c5b7", roughness: 0.27, metalness: 0.74, clearcoat: 0.8 }), []);
  const housing = useMemo(() => new MeshPhysicalMaterial({ color: "#edf2eb", roughness: 0.34, metalness: 0.16, clearcoat: 0.42 }), []);
  const darkGlass = useMemo(() => new MeshPhysicalMaterial({ color: "#163b35", roughness: 0.19, metalness: 0.2, clearcoat: 1 }), []);
  const signal = useMemo(() => new MeshPhysicalMaterial({ color: "#70a99a", emissive: new Color("#70a99a"), emissiveIntensity: 0.24, roughness: 0.26, metalness: 0.36 }), []);

  useEffect(() => {
    if (camera.current) set({ camera: camera.current });
    chassis.current?.traverse((object) => {
      if (object instanceof Mesh) {
        object.castShadow = !compact;
        object.receiveShadow = !compact;
      }
    });
  }, [compact, set]);

  useFrame((state, delta) => {
    if (!chassis.current || !frame.current || !display.current || !sideModule.current || !camera.current) return;
    progress.current = reducedMotion ? 0 : Number(storyScene.current?.dataset.sceneProgress ?? 0);
    const p = progress.current;
    const ease = p * p * (3 - 2 * p);
    if (reducedMotion) {
      camera.current.position.set(0, 0, 6.4);
      camera.current.lookAt(0, -0.08, 0);
      return;
    }
    if (!reducedMotion) {
      const showcaseTurn = Math.sin(state.clock.elapsedTime * 0.17) * 0.025;
      const pointerScale = compact ? 0.065 : 0.13;
      const stageTurn = stage === 1 ? 0.055 : stage === 2 ? -0.055 : 0;
      chassis.current.rotation.y += (pointer.x * pointerScale + showcaseTurn + stageTurn - chassis.current.rotation.y) * Math.min(1, delta * 1.8);
      chassis.current.rotation.x += (-pointer.y * pointerScale * 0.55 - chassis.current.rotation.x) * Math.min(1, delta * 1.8);
    }
    const stageOffset = stage === 1 ? 0.055 : stage === 2 ? -0.055 : 0;
    frame.current.position.x = -ease * 0.74 + stageOffset;
    frame.current.rotation.z = ease * 0.14 + stageOffset * 0.24;
    display.current.position.x = ease * 0.24;
    display.current.position.y = 0.1 + ease * 0.58;
    display.current.rotation.y = -ease * 0.24;
    sideModule.current.position.x = 0.94 + ease * 0.72;
    sideModule.current.position.y = -0.24 - ease * 0.28;
    sideModule.current.rotation.y = ease * 0.42;
    const targetZ = (stage === 1 ? 6.22 : stage === 2 ? 6.58 : 6.4) + ease * 0.75;
    camera.current.position.z += (targetZ - camera.current.position.z) * Math.min(1, delta * 2.2);
    camera.current.position.y += ((-0.12 - ease * 0.18 + pointer.y * 0.07) - camera.current.position.y) * Math.min(1, delta * 1.6);
    camera.current.lookAt(ease * 0.12, -0.08, 0);
  });

  return (
    <>
      <perspectiveCamera ref={camera} position={[0, 0, 6.4]} fov={36} />
      <group ref={chassis} position={[0, -0.05, 0]}>
      <group ref={frame}>
        {/* Open precision frame */}
        <mesh position={[-0.72, 0, 0]} material={alloy}><boxGeometry args={[0.075, 3.45, 0.1]} /></mesh>
        <mesh position={[0.72, 0, -0.03]} material={alloy}><boxGeometry args={[0.075, 3.45, 0.1]} /></mesh>
        <mesh position={[0, 1.69, -0.03]} material={alloy}><boxGeometry args={[1.5, 0.075, 0.1]} /></mesh>
        <mesh position={[0, -1.69, -0.03]} material={alloy}><boxGeometry args={[1.5, 0.075, 0.1]} /></mesh>
        <mesh position={[-0.5, 0, -0.1]} material={housing}><boxGeometry args={[0.19, 2.86, 0.16]} /></mesh>
        <mesh position={[0.5, 0, -0.1]} material={housing}><boxGeometry args={[0.19, 2.86, 0.16]} /></mesh>
        <mesh position={[0, -0.9, -0.12]} material={housing}><boxGeometry args={[0.84, 0.72, 0.22]} /></mesh>
        <mesh position={[0, -1.32, 0]} material={alloy}><boxGeometry args={[1.25, 0.08, 0.55]} /></mesh>
        <mesh position={[0, -1.54, 0]} material={darkGlass}><boxGeometry args={[0.86, 0.13, 0.28]} /></mesh>
        <mesh position={[0, -1.68, 0.02]} material={housing}><boxGeometry args={[1.72, 0.08, 0.72]} /></mesh>
        <mesh position={[-0.51, -1.76, 0.02]} material={alloy}><boxGeometry args={[0.08, 0.12, 0.42]} /></mesh>
        <mesh position={[0.51, -1.76, 0.02]} material={alloy}><boxGeometry args={[0.08, 0.12, 0.42]} /></mesh>
      </group>

      {/* Floating display assembly; it separates from the frame as the category story arrives. */}
      <group ref={display} position={[0, 0.62, 0.22]}>
        <mesh material={housing}><boxGeometry args={[1.55, 1.02, 0.16]} /></mesh>
        <mesh position={[0, 0.03, 0.092]} material={darkGlass}><boxGeometry args={[1.31, 0.77, 0.025]} /></mesh>
        <mesh position={[0, -0.27, 0.11]} material={signal}><boxGeometry args={[0.78, 0.018, 0.018]} /></mesh>
        <mesh position={[-0.48, 0.33, 0.112]} material={signal}><boxGeometry args={[0.15, 0.026, 0.018]} /></mesh>
        <mesh position={[-0.25, 0.33, 0.112]} material={glass}><boxGeometry args={[0.08, 0.026, 0.018]} /></mesh>
        <mesh position={[0.5, -0.37, 0.1]} material={alloy}><boxGeometry args={[0.08, 0.035, 0.035]} /></mesh>
      </group>

      {/* A compact side control module, kept distinct from the product display. */}
      <group ref={sideModule} position={[0.94, -0.24, 0.02]}>
        <mesh material={housing}><boxGeometry args={[0.47, 1.16, 0.47]} /></mesh>
        <mesh position={[0, 0.18, 0.24]} material={darkGlass}><boxGeometry args={[0.3, 0.42, 0.035]} /></mesh>
        <mesh position={[0, -0.25, 0.255]} material={signal}><boxGeometry args={[0.18, 0.035, 0.025]} /></mesh>
        <mesh position={[0, -0.42, 0.255]} material={alloy}><boxGeometry args={[0.1, 0.1, 0.045]} /></mesh>
      </group>

      {/* Rear glass planes add an architectural showroom layer without obscuring the object. */}
      {!compact && <mesh position={[-1.48, 0.25, -0.56]} material={glass}><boxGeometry args={[0.72, 2.72, 0.025]} /></mesh>}
      {!compact && <mesh position={[1.44, 0.45, -0.64]} material={glass}><boxGeometry args={[0.6, 2.25, 0.025]} /></mesh>}
      <mesh position={[0, -1.9, -0.08]} material={alloy}><boxGeometry args={[2.02, 0.045, 0.92]} /></mesh>
      </group>
    </>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroScene({ stage = 0 }: { stage?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const storyScene = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [compact, setCompact] = useState(false);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    storyScene.current = node.closest<HTMLElement>("[data-scene-story]");
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(node);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(media.matches);
    updateMotion();
    media.addEventListener("change", updateMotion);
    const viewport = window.matchMedia("(max-width: 760px)");
    const updateViewport = () => setCompact(viewport.matches);
    updateViewport();
    viewport.addEventListener("change", updateViewport);
    const probe = document.createElement("canvas");
    setWebgl(Boolean(probe.getContext("webgl2") ?? probe.getContext("webgl")));
    return () => { observer.disconnect(); media.removeEventListener("change", updateMotion); viewport.removeEventListener("change", updateViewport); };
  }, []);

  return (
    <div className="hero-scene-canvas" ref={host}>
      {active && webgl && <SceneErrorBoundary>
        <Canvas dpr={compact ? [0.8, 1] : [1, 1.2]} frameloop={reducedMotion ? "demand" : "always"} performance={{ min: 0.55, max: 1, debounce: 200 }} shadows={!compact} gl={{ alpha: true, antialias: !compact, powerPreference: "low-power" }} onCreated={({ gl }) => { gl.setClearColor("#000000", 0); }}>
          <Suspense fallback={null}>
            <ambientLight intensity={1.05} />
            <directionalLight castShadow={!compact} shadow-mapSize-width={1024} shadow-mapSize-height={1024} color="#fff9ed" intensity={2.8} position={[3, 4, 5]} />
            <directionalLight color="#70a99a" intensity={1.6} position={[-4, 1, 2]} />
            <pointLight color="#dbece2" intensity={8} distance={7} position={[1, 2, 2]} />
            <mesh position={[0, -1.98, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow={!compact}><planeGeometry args={[6, 3]} /><meshStandardMaterial color="#183a34" roughness={0.86} /></mesh>
            <ClinicalAssembly compact={compact} reducedMotion={reducedMotion} stage={stage} storyScene={storyScene} />
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>}
      {!webgl && <div className="hero-scene__fallback" />}
    </div>
  );
}
