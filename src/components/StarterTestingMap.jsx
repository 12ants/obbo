import { RigidBody } from "@react-three/rapier";

const platforms = [
  {
    position: [0, -0.5, 0],
    size: [40, 1, 40],
    color: "#8fbc8f",
  },
  {
    position: [0, 0.25, -8],
    size: [8, 0.5, 8],
    color: "#d0c4a7",
  },
  {
    position: [10, 1, -2],
    size: [6, 2, 6],
    color: "#c7b198",
  },
  {
    position: [-10, 1.5, 4],
    size: [10, 3, 4],
    color: "#b8c0c8",
  },
  {
    position: [0, 2, 10],
    size: [12, 4, 4],
    color: "#c9b6a2",
  },
];

const obstacles = [
  {
    position: [5, 0.75, 5],
    size: [2, 1.5, 2],
    color: "#6b7280",
  },
  {
    position: [-4, 1.25, -2],
    size: [3, 2.5, 3],
    color: "#4b5563",
  },
  {
    position: [8, 2, -10],
    size: [2, 4, 2],
    color: "#52525b",
  },
];

const stairs = [
  { position: [-8, 0.2, -8], size: [2.5, 0.4, 3] },
  { position: [-5.5, 0.5, -8], size: [2.5, 1, 3] },
  { position: [-3, 0.9, -8], size: [2.5, 1.8, 3] },
  { position: [-0.5, 1.4, -8], size: [2.5, 2.8, 3] },
];

const boundaryWalls = [
  { position: [0, 1.5, -20], size: [40, 3, 1] },
  { position: [0, 1.5, 20], size: [40, 3, 1] },
  { position: [-20, 1.5, 0], size: [1, 3, 40] },
  { position: [20, 1.5, 0], size: [1, 3, 40] },
];

const Box = ({ color, position, size }) => (
  <mesh castShadow receiveShadow position={position}>
    <boxGeometry args={size} />
    <meshStandardMaterial color={color} />
  </mesh>
);

export const StarterTestingMap = () => {
  return (
    <group>
      <RigidBody type="fixed" colliders="cuboid">
        {platforms.map((platform, index) => (
          <Box key={`platform-${index}`} {...platform} />
        ))}
        {obstacles.map((obstacle, index) => (
          <Box key={`obstacle-${index}`} {...obstacle} />
        ))}
        {stairs.map((step, index) => (
          <Box
            key={`step-${index}`}
            {...step}
            color={index % 2 === 0 ? "#9ca3af" : "#d1d5db"}
          />
        ))}
        {boundaryWalls.map((wall, index) => (
          <mesh
            castShadow
            receiveShadow
            key={`wall-${index}`}
            position={wall.position}
            visible={false}
          >
            <boxGeometry args={wall.size} />
            <meshStandardMaterial transparent opacity={0} />
          </mesh>
        ))}
      </RigidBody>
      <mesh position={[0, 0.03, 8]} rotation-x={-Math.PI / 2} receiveShadow>
        <ringGeometry args={[0.8, 1.15, 48]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      <mesh position={[0, 0.02, 8]} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[0.75, 48]} />
        <meshStandardMaterial color="#fef3c7" />
      </mesh>
      <gridHelper args={[40, 40, "#64748b", "#94a3b8"]} position={[0, 0.01, 0]} />
    </group>
  );
};
