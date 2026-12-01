import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber/native';
import { Box } from '@react-three/drei/native';
import { Mesh } from 'three';
import { useBox } from './physics/hooks';

const Die: React.FC = () => {

  const args = { args: [0.1, 0.1, 0.1], mass: 1, position: [Math.random() - 0.5, Math.random() * 2, Math.random() - 0.5] };
  const [ref, { at }] = useBox(() => (args), useRef<Mesh>(null));

  useFrame(() => at(Math.floor(Math.random())).position.set(0, Math.random() * 2, 0))


  // dice.body.addEventListener('sleep', (e) => {

  //       dice.body.allowSleep = false;

  //       const euler = new CANNON.Vec3();
  //       e.target.quaternion.toEuler(euler);

  //       const eps = .1;
  //       let isZero = (angle) => Math.abs(angle) < eps;
  //       let isHalfPi = (angle) => Math.abs(angle - .5 * Math.PI) < eps;
  //       let isMinusHalfPi = (angle) => Math.abs(.5 * Math.PI + angle) < eps;
  //       let isPiOrMinusPi = (angle) => (Math.abs(Math.PI - angle) < eps || Math.abs(Math.PI + angle) < eps);


  //       if (isZero(euler.z)) {
  //           if (isZero(euler.x)) {
  //               showRollResults(1);
  //           } else if (isHalfPi(euler.x)) {
  //               showRollResults(4);
  //           } else if (isMinusHalfPi(euler.x)) {
  //               showRollResults(3);
  //           } else if (isPiOrMinusPi(euler.x)) {
  //               showRollResults(6);
  //           } else {
  //               // landed on edge => wait to fall on side and fire the event again
  //               dice.body.allowSleep = true;
  //           }
  //       } else if (isHalfPi(euler.z)) {
  //           showRollResults(2);
  //       } else if (isMinusHalfPi(euler.z)) {
  //           showRollResults(5);
  //       } else {
  //           // landed on edge => wait to fall on side and fire the event again
  //           dice.body.allowSleep = true;
  //       }
  //   });

  const Mesh = ({ posx, posy }: { posx: number, posy: number }) => {
    return (
      <mesh position={[posx, posy, 0.96]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.1, 32]} />
        <meshBasicMaterial color="black" />
      </mesh>
    )
  }

  return (
    <group ref={ref}>
      <Box args={[2, 2, 2]} castShadow receiveShadow>
        <meshStandardMaterial color="#fff" roughness={0.4} metalness={0.1} />
      </Box>

      <Mesh posx={0} posy={0} />

      <group rotation={[0, Math.PI, 0]}>
        <Mesh posx={-0.5} posy={0} />
        <Mesh posx={0.5} posy={0} />
        <Mesh posx={-0.5} posy={0.6} />
        <Mesh posx={0.5} posy={0.6} />
        <Mesh posx={-0.5} posy={-0.6} />
        <Mesh posx={0.5} posy={-0.6} />
      </group>

      <group rotation={[0, Math.PI / 2, 0]}>
        <Mesh posx={-0.5} posy={-0.5} />
        <Mesh posx={0.5} posy={0.5} />
      </group>

      <group rotation={[0, -Math.PI / 2, 0]}>
        <Mesh posx={-0.5} posy={-0.5} />
        <Mesh posx={-0.5} posy={0.5} />
        <Mesh posx={0.5} posy={-0.5} />
        <Mesh posx={0.5} posy={0.5} />
        <Mesh posx={0} posy={0} />
      </group>

      <group rotation={[-Math.PI / 2, 0, 0]}>
        <Mesh posx={-0.5} posy={-0.5} />
        <Mesh posx={0} posy={0} />
        <Mesh posx={0.5} posy={0.5} />
      </group>

      <group rotation={[Math.PI / 2, 0, 0]}>
        <Mesh posx={-0.5} posy={-0.5} />
        <Mesh posx={-0.5} posy={0.5} />
        <Mesh posx={0.5} posy={-0.5} />
        <Mesh posx={0.5} posy={0.5} />
      </group>
    </group>
  );
}

export default Die;