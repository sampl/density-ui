// cspell:ignore antialias frameloop metalness roughness
import { Canvas } from "@react-three/fiber";
import { Component, type ReactNode } from "react";
import { Text, View } from "density-ui/react";

type Point = [number, number, number];

const alloy = 0xc3c9cc;
const darkMetal = 0x373c44;
const gold = 0xb38c47;

const unavailableArm = (
  <Text size="xs" emphasis="secondary">
    3D view unavailable
  </Text>
);

function Pivot({ position, radius }: { position: Point; radius: number }) {
  return (
    <group position={position} rotation={[Math.PI / 2, 0, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[radius, radius, 0.48, 32]} />
        <meshStandardMaterial color={darkMetal} roughness={0.52} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[0, side * 0.25, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[radius * 0.86, radius * 0.86, 0.09, 32]} />
            <meshStandardMaterial
              color={alloy}
              roughness={0.42}
              metalness={0.46}
            />
          </mesh>
          {Array.from({ length: 6 }, (_, index) => {
            const angle = (index * Math.PI) / 3;
            return (
              <mesh
                key={index}
                position={[
                  Math.cos(angle) * radius * 0.64,
                  side * 0.05,
                  Math.sin(angle) * radius * 0.64,
                ]}
              >
                <cylinderGeometry args={[0.029, 0.029, 0.027, 6]} />
                <meshStandardMaterial color={darkMetal} roughness={0.52} />
              </mesh>
            );
          })}
        </group>
      ))}
    </group>
  );
}

function ArmLink({ start, end }: { start: Point; end: Point }) {
  const x = end[0] - start[0];
  const y = end[1] - start[1];
  const length = Math.hypot(x, y);
  return (
    <group position={start} rotation={[0, 0, Math.atan2(y, x)]}>
      <mesh position={[length / 2, 0, 0]} castShadow>
        <boxGeometry args={[length, 0.19, 0.32]} />
        <meshStandardMaterial color={gold} roughness={0.47} metalness={0.32} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[length / 2, 0, side * 0.19]} castShadow>
          <boxGeometry args={[length, 0.29, 0.095]} />
          <meshStandardMaterial
            color={alloy}
            roughness={0.39}
            metalness={0.5}
          />
        </mesh>
      ))}
      <mesh
        position={[length / 2, -0.17, 0.08]}
        rotation={[0, 0, Math.PI / 2]}
        castShadow
      >
        <cylinderGeometry args={[0.043, 0.043, length, 12]} />
        <meshStandardMaterial color={darkMetal} roughness={0.54} />
      </mesh>
    </group>
  );
}

function RoverArm() {
  const shoulder: Point = [-1.94, -0.46, 0];
  const elbow: Point = [-0.88, 0.87, 0];
  const wrist: Point = [1.02, 0.32, 0];
  const turret: Point = [1.79, 0.7, 0];

  return (
    <group>
      <mesh position={[-1.94, -0.89, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.1, 0.16, 0.93]} />
        <meshStandardMaterial color={alloy} roughness={0.55} metalness={0.4} />
      </mesh>
      <mesh position={[-1.94, -0.7, 0]} castShadow>
        <cylinderGeometry args={[0.33, 0.43, 0.27, 32]} />
        <meshStandardMaterial color={gold} roughness={0.45} metalness={0.3} />
      </mesh>
      <ArmLink start={shoulder} end={elbow} />
      <ArmLink start={elbow} end={wrist} />
      <ArmLink start={wrist} end={turret} />
      <Pivot position={shoulder} radius={0.34} />
      <Pivot position={elbow} radius={0.28} />
      <Pivot position={wrist} radius={0.24} />
      <group position={turret} rotation={[0.25, 0, 0.48]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.31, 0.34, 0.4, 12]} />
          <meshStandardMaterial
            color={alloy}
            roughness={0.43}
            metalness={0.5}
          />
        </mesh>
        <mesh position={[0, -0.21, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.26, 0.13, 24]} />
          <meshStandardMaterial color={darkMetal} roughness={0.46} />
        </mesh>
        <mesh position={[0, -0.42, 0]} castShadow>
          <cylinderGeometry args={[0.107, 0.085, 0.42, 12]} />
          <meshStandardMaterial
            color={alloy}
            roughness={0.45}
            metalness={0.55}
          />
        </mesh>
        <mesh position={[0, 0.09, 0.29]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.13, 0.12, 24]} />
          <meshStandardMaterial color={darkMetal} roughness={0.34} />
        </mesh>
      </group>
      <mesh
        position={[0, -0.98, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[9, 5]} />
        <shadowMaterial opacity={0.19} />
      </mesh>
    </group>
  );
}

class ArmRenderBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? unavailableArm : this.props.children;
  }
}

export default function MarsRoverArm3D() {
  return (
    <View
      padding={false}
      align="center"
      justify="center"
      depth={-1}
      className="mars-arm-3d"
      role="img"
      aria-label="Robotic arm in travel pose"
    >
      <ArmRenderBoundary>
        <Canvas
          resize={{ offsetSize: true }}
          camera={{ position: [0.45, 2.3, 7.6], fov: 24 }}
          frameloop="demand"
          shadows="percentage"
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          fallback={unavailableArm}
        >
          <hemisphereLight args={[0xf5f7ff, 0x82674c, 1.8]} />
          <directionalLight
            position={[-3, 5, 4]}
            intensity={3.2}
            castShadow
            shadow-mapSize={[512, 512]}
            shadow-camera-left={-3.5}
            shadow-camera-right={3.5}
            shadow-camera-top={3.5}
            shadow-camera-bottom={-3.5}
            shadow-bias={-0.001}
          />
          <RoverArm />
        </Canvas>
      </ArmRenderBoundary>
    </View>
  );
}
