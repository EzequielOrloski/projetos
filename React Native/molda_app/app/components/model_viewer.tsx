import React, { Suspense } from 'react'
import { Canvas, useLoader } from '@react-three/fiber/native'
import { Center, Html, OrbitControls, useProgress } from '@react-three/drei'
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { usePrintJob } from '../contexts/app_context';

const Loader = () => {
  const { progress } = useProgress()

  return (
    <Html center>
      <span style={{ color: "white" }}>
        {Math.floor(progress)} % loaded
      </span>
    </Html>
  );
};

const ModelViewer: React.FC = () => {
  const { selectedColor } = usePrintJob();
  // const stl = useLoader(STLLoader, 'bone.stl')
  return (
    <Canvas>
      <Suspense fallback={<Loader />}>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} decay={0} intensity={Math.PI} />
        <pointLight position={[-10, -10, -10]} decay={0} intensity={Math.PI} />
        <Suspense fallback={<Loader />}>
          <Center>
            <mesh>
              <boxGeometry args={[1, 1, 1]} />
              <meshStandardMaterial color={selectedColor} />
            </mesh>
          </Center>
        </Suspense>
      </Suspense>
      <OrbitControls />
    </Canvas>
  );
}

export default ModelViewer;