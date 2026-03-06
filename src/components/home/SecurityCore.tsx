"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

function CoreElement() {
    const coreRef = useRef<THREE.Mesh>(null);
    const ring1Ref = useRef<THREE.Mesh>(null);
    const ring2Ref = useRef<THREE.Mesh>(null);
    const ring3Ref = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (coreRef.current) {
            coreRef.current.rotation.y += delta * 0.4;
            coreRef.current.rotation.x += delta * 0.2;
        }
        if (ring1Ref.current) {
            ring1Ref.current.rotation.x += delta * 0.5;
            ring1Ref.current.rotation.y -= delta * 0.3;
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.y += delta * 0.6;
            ring2Ref.current.rotation.z += delta * 0.4;
        }
        if (ring3Ref.current) {
            ring3Ref.current.rotation.x -= delta * 0.4;
            ring3Ref.current.rotation.z -= delta * 0.5;
        }
    });

    return (
        <group position={[0, 0, 0]}>
            {/* The Central Data Core - Diamond/Octahedron */}
            <mesh ref={coreRef}>
                <octahedronGeometry args={[1.2, 0]} />
                <meshPhysicalMaterial
                    color="#2563eb"
                    roughness={0.1}
                    metalness={0.8}
                    clearcoat={1}
                    clearcoatRoughness={0.1}
                />
            </mesh>

            {/* Inner Forcefield Sphere */}
            <mesh>
                <sphereGeometry args={[1.6, 32, 32]} />
                <meshPhysicalMaterial
                    color="#e0f2fe"
                    transmission={0.9}
                    opacity={1}
                    transparent
                    roughness={0}
                    thickness={0.5}
                />
            </mesh>

            {/* Orbiting Protection Ring 1 */}
            <mesh ref={ring1Ref}>
                <torusGeometry args={[2.2, 0.05, 16, 100]} />
                <meshStandardMaterial color="#00ffff" />
            </mesh>

            {/* Orbiting Protection Ring 2 */}
            <mesh ref={ring2Ref} rotation={[Math.PI / 4, 0, 0]}>
                <torusGeometry args={[2.6, 0.03, 16, 100]} />
                <meshStandardMaterial color="#38bdf8" transparent opacity={0.6} />
            </mesh>

            {/* Orbiting Protection Ring 3 */}
            <mesh ref={ring3Ref} rotation={[0, Math.PI / 3, 0]}>
                <torusGeometry args={[3.0, 0.02, 16, 100]} />
                <meshStandardMaterial color="#1e40af" transparent opacity={0.4} />
            </mesh>
        </group>
    );
}

function FloatingDataNodes() {
    const groupRef = useRef<THREE.Group>(null);
    const nodeCount = 12;

    const nodes = useMemo(() => {
        return Array.from({ length: nodeCount }).map(() => ({
            position: [
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 8
            ] as [number, number, number],
            speed: Math.random() * 0.02 + 0.01
        }));
    }, []);

    useFrame((_, delta) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += delta * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            {nodes.map((node, i) => (
                <mesh key={i} position={node.position}>
                    <sphereGeometry args={[0.08, 16, 16]} />
                    <meshBasicMaterial color={i % 2 === 0 ? "#00ffff" : "#38bdf8"} />
                    <pointLight distance={2} intensity={0.5} color="#00ffff" />
                </mesh>
            ))}
        </group>
    );
}

export default function SecurityCore() {
    return (
        <div className="w-full h-[500px] lg:h-[600px] relative z-10 pointer-events-none sm:pointer-events-auto overflow-visible cursor-grab active:cursor-grabbing">
            <Canvas>
                {/* Pure white background to match the website */}
                <color attach="background" args={["#0d1b2e"]} />

                <PerspectiveCamera makeDefault position={[0, 0, 9]} fov={45} />

                {/* Bright, clean lighting setup */}
                <ambientLight intensity={1.5} color="#ffffff" />
                <directionalLight position={[10, 10, 10]} intensity={2.5} color="#ffffff" />
                <directionalLight position={[-10, -5, -5]} intensity={1.5} color="#e0f2fe" />

                {/* Floating animation container */}
                <group position={[0, 0, 0]}>
                    <CoreElement />
                    <FloatingDataNodes />
                </group>

                <OrbitControls
                    enableZoom={false}
                    enablePan={false}
                    autoRotate={true}
                    autoRotateSpeed={0.3}
                />

                <EffectComposer>
                    <Bloom
                        luminanceThreshold={0.8}
                        luminanceSmoothing={0.9}
                        intensity={0.4}
                        mipmapBlur
                    />
                </EffectComposer>
            </Canvas>
        </div>
    );
}
