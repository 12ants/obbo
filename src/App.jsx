import { KeyboardControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import { Experience } from "./components/Experience";

const keyboardMap = [
  { name: "forward", keys: ["ArrowUp", "KeyW"] },
  { name: "backward", keys: ["ArrowDown", "KeyS"] },
  { name: "left", keys: ["ArrowLeft", "KeyA"] },
  { name: "right", keys: ["ArrowRight", "KeyD"] },
  { name: "run", keys: ["Shift"] },
  { name: "jump", keys: ["Space"] },
];

function App() {
  const [isStarted, setIsStarted] = useState(false);
  const [settings, setSettings] = useState({
    showDebugLayer: false,
    showHud: true,
    enablePointerMovement: false,
    showPlayerMarker: true,
    cameraAngle: 45,
    cameraFov: 40,
  });

  const updateSetting = (setting) => (event) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [setting]: event.target.checked,
    }));
  };

  const updateNumericSetting = (setting) => (event) => {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [setting]: Number(event.target.value),
    }));
  };

  return (
    <KeyboardControls map={keyboardMap}>
      <>
        <Canvas
          shadows
          camera={{ position: [3, 3, 3], near: 0.1, fov: 40 }}
          style={{
            touchAction: "none",
          }}
        >
          <color attach="background" args={["#cfe7ff"]} />
          <Experience
            cameraAngle={settings.cameraAngle}
            cameraFov={settings.cameraFov}
            enablePointerMovement={settings.enablePointerMovement}
            isStarted={isStarted}
            showDebugLayer={settings.showDebugLayer}
            showPlayerMarker={settings.showPlayerMarker}
          />
        </Canvas>
        {!isStarted ? (
          <div className="start-screen">
            <div className="menu-panel">
              <p className="eyebrow">Prototype setup</p>
              <h1>Starter Testing Map</h1>
              <p className="menu-copy">
                Launch into a simple test arena with movement, jumping, and
                optional debug tools enabled before play.
              </p>
              <div className="settings-list">
                <label className="setting-row">
                  <span>Show debug layer</span>
                  <input
                    checked={settings.showDebugLayer}
                    onChange={updateSetting("showDebugLayer")}
                    type="checkbox"
                  />
                </label>
                <label className="setting-row">
                  <span>Show controls HUD</span>
                  <input
                    checked={settings.showHud}
                    onChange={updateSetting("showHud")}
                    type="checkbox"
                  />
                </label>
                <label className="setting-row">
                  <span>Enable mouse or touch steering</span>
                  <input
                    checked={settings.enablePointerMovement}
                    onChange={updateSetting("enablePointerMovement")}
                    type="checkbox"
                  />
                </label>
                <label className="setting-row">
                  <span>Show player marker</span>
                  <input
                    checked={settings.showPlayerMarker}
                    onChange={updateSetting("showPlayerMarker")}
                    type="checkbox"
                  />
                </label>
                <label className="setting-row setting-row-range">
                  <span>Camera angle</span>
                  <div className="setting-control">
                    <input
                      max="70"
                      min="20"
                      onChange={updateNumericSetting("cameraAngle")}
                      type="range"
                      value={settings.cameraAngle}
                    />
                    <strong>{settings.cameraAngle}°</strong>
                  </div>
                </label>
                <label className="setting-row setting-row-range">
                  <span>Camera FOV</span>
                  <div className="setting-control">
                    <input
                      max="80"
                      min="25"
                      onChange={updateNumericSetting("cameraFov")}
                      type="range"
                      value={settings.cameraFov}
                    />
                    <strong>{settings.cameraFov}°</strong>
                  </div>
                </label>
              </div>
              <div className="menu-actions">
                <button className="primary-button" onClick={() => setIsStarted(true)}>
                  Start game
                </button>
              </div>
              <div className="controls-card">
                <p>WASD or arrow keys to move</p>
                <p>Shift to run</p>
                <p>Space to jump</p>
              </div>
            </div>
          </div>
        ) : null}
        {isStarted && settings.showHud ? (
          <div className="hud">
            <h1>Starter Testing Map</h1>
            <p>WASD or arrow keys to move</p>
            <p>Shift to run</p>
            <p>Space to jump</p>
            <p>Camera angle: {settings.cameraAngle}°</p>
            <p>Camera FOV: {settings.cameraFov}°</p>
            <button className="secondary-button" onClick={() => setIsStarted(false)}>
              Back to menu
            </button>
          </div>
        ) : null}
      </>
    </KeyboardControls>
  );
}

export default App;
