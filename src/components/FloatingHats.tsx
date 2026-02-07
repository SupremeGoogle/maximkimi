import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture, Float } from '@react-three/drei';
import * as THREE from 'three';

function FloatingHat({ 
  position, 
  imageUrl, 
  scale = 1,
  floatSpeed = 1,
  rotationSpeed = 0.5
}: { 
  position: [number, number, number];
  imageUrl: string;
  scale?: number;
  floatSpeed?: number;
  rotationSpeed?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(imageUrl);
  
  // Make texture transparent based on brightness
  useEffect(() => {
    if (texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
  }, [texture]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * rotationSpeed) * 0.1;
      meshRef.current.rotation.x = Math.cos(state.clock.elapsedTime * rotationSpeed * 0.7) * 0.05;
    }
  });

  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={0.2}
      floatIntensity={0.5}
    >
      <mesh ref={meshRef} position={position}>
        <planeGeometry args={[3 * scale, 2.25 * scale]} />
        <meshBasicMaterial 
          map={texture} 
          transparent 
          alphaTest={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  const { viewport } = useThree();
  
  return (
    <>
      <ambientLight intensity={1} />
      
      {/* Main hero hat - center */}
      <FloatingHat
        position={[0, 0, 0]}
        imageUrl="/images/hero-hat.jpg"
        scale={1.2}
        floatSpeed={1.5}
        rotationSpeed={0.3}
      />
      
      {/* Side hats */}
      <FloatingHat
        position={[-viewport.width * 0.35, viewport.height * 0.2, -2]}
        imageUrl="/images/collection-hats.jpg"
        scale={0.8}
        floatSpeed={1}
        rotationSpeed={0.5}
      />
      
      <FloatingHat
        position={[viewport.width * 0.35, -viewport.height * 0.1, -3]}
        imageUrl="/images/collection-berets.jpg"
        scale={0.7}
        floatSpeed={1.2}
        rotationSpeed={0.4}
      />
      
      <FloatingHat
        position={[-viewport.width * 0.25, -viewport.height * 0.25, -4]}
        imageUrl="/images/collection-panamas.jpg"
        scale={0.6}
        floatSpeed={0.8}
        rotationSpeed={0.6}
      />
      
      <FloatingHat
        position={[viewport.width * 0.25, viewport.height * 0.3, -5]}
        imageUrl="/images/collection-caps.jpg"
        scale={0.5}
        floatSpeed={1.3}
        rotationSpeed={0.7}
      />
    </>
  );
}

export default function FloatingHats() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ alpha: true, antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
