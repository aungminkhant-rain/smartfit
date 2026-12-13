import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Stage, OrbitControls, Float, Center, useGLTF, ContactShadows } from '@react-three/drei';

function Model() {
  const { scene } = useGLTF('/mannequin.glb');
  return <primitive object={scene} scale={1.8} />;
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      shadows
      className="w-full h-full"
    >
      {/* Better base lighting */}
      <ambientLight intensity={0.55} />
      <spotLight
        position={[10, 12, 8]}
        angle={0.18}
        penumbra={1}
        intensity={1.25}
        color="#D4AF37"
        castShadow
      />
      <pointLight position={[-8, -6, -10]} intensity={0.45} />

      <Stage environment="city" intensity={1} adjustCamera={false}>
        <Float speed={1.8} rotationIntensity={0.35} floatIntensity={0.45}>
          <Center position={[0, -0.1, 0]}>
            <Model />
          </Center>
        </Float>

        {/* Realism boost */}
        <ContactShadows
          position={[0, -1.25, 0]}
          opacity={0.33}
          scale={8}
          blur={2.6}
          far={4}
        />
      </Stage>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.0}
      />
    </Canvas>
  );
}