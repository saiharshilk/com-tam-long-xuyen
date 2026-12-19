import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Group } from "three";
function Objects() {
  const bowl = useRef<Group>(null!),
    sticks = useRef<Group>(null!);
  useFrame(({ pointer }) => {
    bowl.current.rotation.x +=
      (-pointer.y * 0.18 - bowl.current.rotation.x) * 0.08;
    bowl.current.rotation.y +=
      (pointer.x * 0.23 - bowl.current.rotation.y) * 0.08;
    sticks.current.rotation.z +=
      (-0.24 +
        pointer.x * 0.018 +
        Math.min(scrollY / 3000, 0.24) -
        sticks.current.rotation.z) *
      0.08;
  });
  return (
    <>
      <ambientLight intensity={1.45} />
      <directionalLight position={[-4, 6, 5]} intensity={2.2} />
      <group ref={sticks} position={[3.89, -1.68, 0]} rotation={[0, 0, -0.24]}>
        {[-1, 1].map((n) => (
          <group
            key={n}
            position={[n * 0.145, 0, 0]}
            rotation={[0, 0, -n * 0.016]}
          >
            <mesh>
              <cylinderGeometry args={[0.095, 0.041, 5.8, 24]} />
              <meshStandardMaterial color="#562711" />
            </mesh>
            {[2.47, 2.56, 2.8].map((y) => (
              <mesh key={y} position={[0, y, 0]}>
                <cylinderGeometry args={[0.097, 0.097, 0.045]} />
                <meshStandardMaterial color="#e6b568" />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      <group ref={bowl} position={[-3.69, -3.35, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[1.04, 0.7, 0.5, 80]} />
          <meshStandardMaterial color="ivory" />
        </mesh>
        {[1, 0.93, 0.86].map((r, i) => (
          <mesh key={r} position={[0, 0, 0.25]}>
            <torusGeometry args={[r, i === 1 ? 0.018 : 0.05, 16, 96]} />
            <meshStandardMaterial color={i === 1 ? "#264879" : "ivory"} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.26]}>
          <circleGeometry args={[0.83, 80]} />
          <meshStandardMaterial color="#bb4b04" roughness={0.14} />
        </mesh>
        {Array.from({ length: 88 }, (_, i) => (
          <mesh
            key={i}
            position={[
              Math.sin(i * 38) * 0.76 * Math.sqrt(i / 88),
              Math.cos(i * 38) * 0.76 * Math.sqrt(i / 88),
              0.27,
            ]}
            rotation={[0, 0, i]}
            scale={[1, 0.62, 0.4]}
          >
            <sphereGeometry args={[i % 4 ? 0.035 : 0.079, 8, 6]} />
            <meshStandardMaterial color={i % 4 ? "#ffdda0" : "#de1c06"} />
          </mesh>
        ))}
      </group>
    </>
  );
}
export default function Scene() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 53.13 }}>
      <Objects />
    </Canvas>
  );
}
