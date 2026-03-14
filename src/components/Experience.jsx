import { Environment, OrthographicCamera } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { Physics } from "@react-three/rapier";
import { useEffect, useRef } from "react";
import { CharacterController } from "./CharacterController";
import { StarterTestingMap } from "./StarterTestingMap";

const CameraSettings = ({ cameraFov }) => {
  const { camera } = useThree();

  useEffect(() => {
    camera.fov = cameraFov;
    camera.updateProjectionMatrix();
  }, [camera, cameraFov]);

  return null;
};

export const Experience = ({
  cameraAngle,
  cameraFov,
  enablePointerMovement,
  isStarted,
  showDebugLayer,
  showPlayerMarker,
}) => {
  const shadowCameraRef = useRef();

  return (
    <>
      {/* <OrbitControls /> */}
      <CameraSettings cameraFov={cameraFov} />
      <Environment preset="park" />
      <ambientLight intensity={0.8} />
      <directionalLight
        intensity={1.2}
        castShadow
        position={[12, 18, 12]}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.00005}
      >
        <OrthographicCamera
          left={-22}
          right={15}
          top={10}
          bottom={-20}
          ref={shadowCameraRef}
          attach={"shadow-camera"}
        />
      </directionalLight>
      <Physics debug={showDebugLayer}>
        <StarterTestingMap />
        <CharacterController
          cameraAngle={cameraAngle}
          enablePointerMovement={enablePointerMovement}
          enabled={isStarted}
          showPlayerMarker={showPlayerMarker}
        />
      </Physics>
    </>
  );
};
