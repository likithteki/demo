"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Floating Wireframe Cyber Boxes (Data Packets)
function FloatingBoxes() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const count = 100;
    const dummy = useMemo(() => new THREE.Object3D(), []);

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            temp.push({
                x: (Math.random() - 0.5) * 40,
                y: Math.random() * 20,
                z: (Math.random() - 0.5) * 30 - 5,
                rx: Math.random() * Math.PI,
                ry: Math.random() * Math.PI,
                rz: Math.random() * Math.PI,
                scale: Math.random() * 0.5 + 0.1,
                speed: Math.random() * 0.02 + 0.01,
            });
        }
        return temp;
    }, [count]);

    useFrame((state) => {
        if (!meshRef.current) return;

        particles.forEach((particle, i) => {
            particle.rx += particle.speed;
            particle.ry += particle.speed * 0.5;
            particle.y -= particle.speed * 2;

            if (particle.y < -5) {
                particle.y = 20;
            }

            dummy.position.set(particle.x, particle.y, particle.z);
            dummy.rotation.set(particle.rx, particle.ry, particle.rz);
            dummy.scale.setScalar(particle.scale);
            dummy.updateMatrix();
            meshRef.current!.setMatrixAt(i, dummy.matrix);
        });
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial color="#64748b" wireframe transparent opacity={0.15} blending={THREE.NormalBlending} />
        </instancedMesh>
    );
}

// Floor Grid of Boxes (Cyber Terrain)
function BoxGrid() {
    const meshRef = useRef<THREE.InstancedMesh>(null);
    const gridSize = 20; // 20x20
    const count = gridSize * gridSize;
    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame((state) => {
        if (!meshRef.current) return;

        // Move entire grid towards camera
        const zOffset = (state.clock.elapsedTime * 2) % 2;

        let i = 0;
        for (let x = 0; x < gridSize; x++) {
            for (let z = 0; z < gridSize; z++) {
                // Calculate position
                const posX = (x - gridSize / 2) * 2;
                const posZ = (z - gridSize / 2) * 2 + zOffset;

                // Add wave effect based on x, z and time
                const posY = Math.sin(posX * 0.2 + state.clock.elapsedTime) * Math.cos(posZ * 0.2 + state.clock.elapsedTime) * 1.5 - 4;

                dummy.position.set(posX, posY, posZ);
                dummy.updateMatrix();
                meshRef.current.setMatrixAt(i++, dummy.matrix);
            }
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
            <boxGeometry args={[1.8, 0.1, 1.8]} />
            <meshBasicMaterial color="#475569" wireframe transparent opacity={0.15} blending={THREE.NormalBlending} />
        </instancedMesh>
    );
}

export default function Global3DBackground() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none opacity-[0.6]">
            <Canvas camera={{ position: [0, -1, 5], fov: 75 }}>
                <fog attach="fog" args={['#0d1b2e', 5, 25]} />
                <BoxGrid />
                <FloatingBoxes />
            </Canvas>
        </div>
    );
}
