import React, { useState, Suspense, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';
import { Canvas } from '@react-three/fiber/native';
import { OrbitControls } from '@react-three/drei';
import { Mesh } from 'three';
import { PhysicsProvider } from './physics/physics-provider';
import ModelDie from './Die';
import { usePlane } from './physics/hooks';

// import { NavigationContainer } from '@react-navigation/native';
// import { PrintJobProvider } from './contexts/app_context';
// import Routes from './pages/routes';

// export default function App() {
// return 
//     <PrintJobProvider>
//       <NavigationContainer>
//         <Routes />
//       </NavigationContainer>
//     </PrintJobProvider>
// }

const Plane = () => {
  const rotation = [-Math.PI / 2, 0, 0];
  const [ref] = usePlane(() => ({}), useRef<Mesh>(null))

  return (
    <mesh receiveShadow position={[0, -7, 0]} ref={ref}>
      <planeGeometry args={[10, 10]} />
      <shadowMaterial color={"#171717"} opacity={0.1} />
    </mesh>
  );
}

const App: React.FC = () => {
  const [score, setScore] = useState('');
  const [dices, setDices] = useState<number>(2);
  const { width, height } = useWindowDimensions();

  const throwDice = () => {
    setScore('');


    // scoreResult.innerHTML = '';

    // diceArray.forEach((d, dIdx) => {

    //     d.body.velocity.setZero();
    //     d.body.angularVelocity.setZero();

    //     d.body.position = new CANNON.Vec3(6, dIdx * 1.5, 0);
    //     d.mesh.position.copy(d.body.position);

    //     d.mesh.rotation.set(2 * Math.PI * Math.random(), 0, 2 * Math.PI * Math.random())
    //     d.body.quaternion.copy(d.mesh.quaternion);

    //     const force = 3 + 5 * Math.random();
    //     d.body.applyImpulse(
    //         new CANNON.Vec3(-force, force, 0),
    //         new CANNON.Vec3(0, 0, .2)
    //     );

    //     d.body.allowSleep = true;
    // });

  }

  return (
    <View style={styles.container}>
      {/* [-1, 1, 2.5] */}
      <Canvas shadows camera={{ position: [0, 3.5, 28], fov: 50, aspect: width / height, near: 0.1, far: 300 }}>
        <Suspense>
          {/* <hemisphereLight intensity={0.35 * Math.PI} /> */}

          <ambientLight
            intensity={0.5}
            color={0xffffff}
          />
          <pointLight
            position={[10, 15, 0]}
            intensity={0.5}
            castShadow
            shadow-mapSize-height={2048}
            shadow-mapSize-width={2048}
            shadow-camera-near={5}
            shadow-camera-far={400}
          />
          {/* <spotLight
            angle={0.3}
            castShadow
            decay={0}
            intensity={2 * Math.PI}
            penumbra={1}
            position={[10, 10, 10]}
          /> */}
          <PhysicsProvider>
            <ModelDie />
            <Plane />
          </PhysicsProvider>
          <OrbitControls />
        </Suspense>
      </Canvas>
      <View style={styles.ui}>
        <Text style={styles.scoreText}>Resultado: {score}</Text>
        <TouchableOpacity style={styles.button} onPress={throwDice}>
          <Text style={styles.buttonText}>Lançar Dados</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  ui: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10
  },
  button: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});