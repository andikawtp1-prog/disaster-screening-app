"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

// Komponen untuk Marker Korban berbentuk Pin/Kotak 3D terapung
function KorbanMarker({ position, color, label }: { position: [number, number, number]; color: string; label: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Membuat efek animasi berputar dan naik-turun seperti di game
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.02;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.3, 0.3, 0.3]} />
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.8} />
    </mesh>
  );
}

// Komponen Utama Lingkungan Konflik Bencana
function PetaLingkungan() {
  return (
    <group>
      {/* 1. KAWASAN PERBUKITAN / LERENG CURAM (Warna Hijau-Tua/Cokelat) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[20, 20, 10, 10]} />
        <meshStandardMaterial color="#2e5a1c" wireframe={false} roughness={0.9} />
      </mesh>

      {/* Area Longsor Simulasi (Tanah Longsoran Cokelat) */}
      <mesh position={[-2, -0.4, -1]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[3, 1, 4]} />
        <meshStandardMaterial color="#5c4033" roughness={1} />
      </mesh>

      {/* 2. ALIRAN SUNGAI PETUNGKRIYONO (Warna Biru) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, -0.45, 0]}>
        <planeGeometry args={[2, 20]} />
        <meshStandardMaterial color="#1d4ed8" transparent opacity={0.8} roughness={0.2} />
      </mesh>

      {/* 3. BANGUNAN SIMULASI (Misal: Kafe Allo Coffee / Rumah Warga) */}
      <mesh position={[-1, 0, 0]}>
        <boxGeometry args={[1.5, 1, 1.5]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      {/* Atap Bangunan */}
      <mesh position={[-1, 0.75, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.2, 0.6, 4]} />
        <meshStandardMaterial color="#b91c1c" />
      </mesh>

      {/* 4. MARKER PLOT KORBAN SESUAI TRIAGE */}
      {/* Korban 4: Perempuan Muda di Reruntuhan Kafe (Merah - Gawat Emergency) */}
      <KorbanMarker position={[-1, 0.8, 0]} color="#dc2626" label="Korban 4" />
      
      {/* Korban 1: Pria Dewasa di Rumah Warga (Kuning - Cedera Fraktur) */}
      <KorbanMarker position={[-2.5, 0.3, 2]} color="#eab308" label="Korban 1" />
      
      {/* Korban 7: Pria Muda di Tepi Sungai (Kuning - Terseret Arus) */}
      <KorbanMarker position={[2, 0.3, -2]} color="#eab308" label="Korban 7" />

      {/* Korban 3: Anak Laki-laki dekat Lereng (Hijau - Minor/Luka Lecet) */}
      <KorbanMarker position={[-3, 0.3, -3]} color="#16a34a" label="Korban 3" />
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="w-full h-full bg-slate-950 relative">
      {/* Canvas adalah tempat dunia 3D dirender */}
      <Canvas camera={{ position: [5, 5, 8], fov: 50 }}>
        {/* Pencahayaan Dunia */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 12, 8]} intensity={1.2} castShadow />
        <pointLight position={[-5, 5, -5]} intensity={0.5} />
        
        {/* Efek Langit Malam/Bintang saat Bencana Jam 19:00 */}
        <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />

        {/* Konten Lingkungan Maket 3D */}
        <PetaLingkungan />

        {/* OrbitControls: Membuat user bisa klik-tahan untuk memutar kamera, dan scroll untuk zoom (seperti Roblox) */}
        <OrbitControls enableDamping dampingFactor={0.05} minDistance={3} maxDistance={15} />
      </Canvas>

      {/* Legenda Navigasi */}
      <div className="absolute bottom-3 left-3 bg-slate-900/90 text-[10px] p-2 rounded text-white border border-slate-700 pointer-events-none">
        <p className="font-bold text-cyan-400 mb-1">🎮 NAVIGASI 3D INTERAKTIF</p>
        <p>• Klik Kiri + Geser: Putar Kamera (360° View)</p>
        <p>• Klik Kanan + Geser: Geser Posisi Peta</p>
        <p>• Scroll Mouse: Zoom In / Out</p>
      </div>
    </div>
  );
}