// cspell:ignore antialias frameloop metalness roughness
import { Canvas } from "@react-three/fiber";
import { Component, useEffect, useMemo, type ReactNode } from "react";
import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  ShadowMaterial,
} from "three";
import { Text, View } from "density-ui/react";

const unavailableTractor = (
  <Text className="planting-tractor-fallback" size="xs">
    3D view unavailable
  </Text>
);

export function createTractorModel() {
  const scene = new Group();
  const tractor = new Group();
  tractor.name = "North-facing tractor";
  scene.add(tractor);
  const paint = new MeshStandardMaterial({
    color: 0x43852d,
    roughness: 0.36,
    metalness: 0.32,
  });
  const rubber = new MeshStandardMaterial({ color: 0x171b1b, roughness: 0.94 });
  const steel = new MeshStandardMaterial({
    color: 0x788182,
    roughness: 0.46,
    metalness: 0.74,
  });
  const glass = new MeshStandardMaterial({
    color: 0x8ab5c7,
    roughness: 0.16,
    metalness: 0.55,
  });
  const rim = new MeshStandardMaterial({
    color: 0xe1bb43,
    roughness: 0.42,
    metalness: 0.6,
  });

  function box(
    name: string,
    size: [number, number, number],
    position: [number, number, number],
    material: MeshStandardMaterial,
  ) {
    const mesh = new Mesh(new BoxGeometry(...size), material);
    mesh.name = name;
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    tractor.add(mesh);
    return mesh;
  }

  box("Chassis", [1.25, 0.35, 4.2], [0, 0.8, 0], steel);
  const hood = box("Engine hood", [1.15, 0.9, 2.2], [0, 1.27, -1.12], paint);
  hood.rotation.x = -0.06;
  box("Front grille", [1.13, 0.65, 0.12], [0, 1.13, -2.26], rubber);
  box("Front counterweight", [1.48, 0.4, 0.4], [0, 0.56, -2.45], steel);
  box("Cab glazing", [1.3, 1.12, 1.5], [0, 1.74, 0.74], glass);
  box("Cab roof", [1.62, 0.2, 1.84], [0, 2.4, 0.74], paint);
  box("Roof skylight", [0.75, 0.025, 0.58], [0, 2.515, 0.54], glass);
  box("Exhaust", [0.13, 1.25, 0.14], [0.69, 1.95, -0.24], rubber);
  box("Rear hitch", [0.5, 0.28, 0.8], [0, 0.62, 2.22], steel);
  for (const side of [-1, 1]) {
    box("Rear fender", [0.65, 0.14, 1.9], [side * 1.02, 1.88, 1.02], paint);
    box("Cab pillar", [0.09, 1.15, 0.1], [side * 0.64, 1.75, 0.04], steel);
    box("Cab step", [0.5, 0.12, 0.55], [side * 0.9, 0.65, 0], steel);
    for (const rear of [false, true]) {
      const radius = rear ? 0.92 : 0.59;
      const width = rear ? 0.58 : 0.4;
      const wheel = new Group();
      wheel.name = `${rear ? "Rear" : "Front"} ${side < 0 ? "left" : "right"} wheel`;
      wheel.position.set(
        side * (rear ? 1.12 : 0.92),
        radius,
        rear ? 1.02 : -1.5,
      );
      wheel.rotation.z = Math.PI / 2;
      const tire = new Mesh(
        new CylinderGeometry(radius, radius, width, 32),
        rubber,
      );
      tire.castShadow = true;
      tire.receiveShadow = true;
      wheel.add(tire);
      const hub = new Mesh(
        new CylinderGeometry(radius * 0.48, radius * 0.48, width + 0.025, 24),
        rim,
      );
      hub.castShadow = true;
      wheel.add(hub);
      for (let tread = 0; tread < 16; tread++) {
        const angle = (tread / 16) * Math.PI * 2;
        const lug = new Mesh(
          new BoxGeometry(0.15, width + 0.08, radius * 0.35),
          rubber,
        );
        lug.position.set(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
        lug.rotation.y = -angle;
        lug.castShadow = true;
        wheel.add(lug);
      }
      tractor.add(wheel);
    }
  }
  const ground = new Mesh(
    new PlaneGeometry(9, 9),
    new ShadowMaterial({ opacity: 0.24 }),
  );
  ground.name = "Transparent shadow receiver";
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  return scene;
}

class TractorRenderBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? unavailableTractor : this.props.children;
  }
}

export default function PlantingTractor3D() {
  const model = useMemo(createTractorModel, []);
  useEffect(
    () => () => {
      model.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
    },
    [model],
  );
  return (
    <View
      padding={false}
      className="planting-tractor-3d"
      role="img"
      aria-label="3D tractor, top-down view"
    >
      <TractorRenderBoundary>
        <Canvas
          orthographic
          // The SVG and preview already scale the canvas after layout.
          resize={{ offsetSize: true }}
          camera={{
            position: [0, 16, 0],
            up: [0, 0, -1],
            left: -3.6,
            right: 3.6,
            top: 4.4,
            bottom: -4.4,
            near: 0.1,
            far: 40,
          }}
          frameloop="demand"
          shadows="percentage"
          dpr={[1, 2]}
          gl={{ alpha: true, antialias: true }}
          fallback={unavailableTractor}
        >
          <ambientLight intensity={1.2} />
          <directionalLight
            position={[-4, 9, -5]}
            intensity={3.1}
            castShadow
            shadow-mapSize={[512, 512]}
            shadow-camera-left={-5}
            shadow-camera-right={5}
            shadow-camera-top={5}
            shadow-camera-bottom={-5}
            shadow-bias={-0.001}
          />
          <primitive object={model} dispose={null} />
        </Canvas>
      </TractorRenderBoundary>
    </View>
  );
}
