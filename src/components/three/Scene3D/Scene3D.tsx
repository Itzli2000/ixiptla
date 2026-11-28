import { Loader, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Scene3DProps } from "../../../types";
import Model3DWithErrorBoundary from "../Model3DWithErrorBoundary/Model3DWithErrorBoundary";
import ErrorBoundary from "../../common/ErrorBoundary/ErrorBoundary";
import ModelError from "../../common/ModelError/ModelError";
import { useDeviceDetection } from "../../../hooks/useDeviceDetection";
import type { ViewerStrings } from "../viewerStrings";

/**
 * Interface for the custom event detail that controls auto-rotation
 */
interface CustomEventDetail {
  enabled: boolean;
}

type CustomEventType = CustomEvent<CustomEventDetail>;

/**
 * Props of the Scene3D island. `strings` is resolved in Astro (see getViewerStrings).
 */
export type Scene3DComponentProps = Omit<Scene3DProps, "lang"> & {
  strings: ViewerStrings;
};

/**
 * With frameloop="demand" OrbitControls only requests frames on interaction and
 * while damping settles. With damping, the first auto-rotate steps are below
 * the controls' change threshold, so they never request the next frame on their
 * own. Mounted only while auto-rotation is on, this keeps frames coming.
 */
function AutoRotateFrames() {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => invalidate(), [invalidate]);
  useFrame((state) => state.invalidate());
  return null;
}

/**
 * A 3D scene component that renders a 3D model with interactive controls.
 * Features include:
 * - Auto-rotation toggle
 * - Camera reset functionality
 * - Orbit controls for model interaction
 * - Loading indicator
 * - On-demand rendering (no frames while idle)
 */
export function Scene3D({
  modelPath = "/images/models/colibri.glb",
  strings,
  initialModelScale = [1.5, 1.5, 1.5],
}: Scene3DComponentProps) {
  const [autoRotate, setAutoRotate] = useState(false);
  const [hasCanvasError, setHasCanvasError] = useState(false);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  // Device detection for mobile optimization
  const { isMobile, prefersReducedMotion } = useDeviceDetection();

  const handleCanvasError = () => {
    setHasCanvasError(true);
  };

  const handleRetryCanvas = () => {
    setHasCanvasError(false);
  };

  useEffect(() => {
    const handleResetCamera = () => {
      controlsRef.current?.reset();
    };

    const handleToggleAutoRotate = (event: Event) => {
      const customEvent = event as CustomEventType;
      // Respect reduced motion preference
      if (!prefersReducedMotion) {
        setAutoRotate(customEvent.detail.enabled);
      }
    };

    window.addEventListener("reset-camera", handleResetCamera);
    window.addEventListener("toggle-auto-rotate", handleToggleAutoRotate);

    return () => {
      window.removeEventListener("reset-camera", handleResetCamera);
      window.removeEventListener("toggle-auto-rotate", handleToggleAutoRotate);
    };
  }, [prefersReducedMotion]);

  // Keyboard controls, scoped to the focused viewer so page scroll and browser shortcuts keep working
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || !controlsRef.current) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    switch (event.key) {
      case "r":
      case "R":
        event.preventDefault();
        controlsRef.current.reset();
        break;
      case " ":
        event.preventDefault();
        if (!prefersReducedMotion) {
          setAutoRotate((prev) => !prev);
        }
        break;
    }
  };

  if (hasCanvasError) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <ModelError
          onRetry={handleRetryCanvas}
          strings={strings.modelError}
          errorType="initError"
        />
      </div>
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <ModelError
            onRetry={handleRetryCanvas}
            strings={strings.modelError}
            errorType="loadError"
          />
        </div>
      }
      onError={handleCanvasError}
      strings={strings.errorBoundary}
    >
      <div
        role="img"
        aria-label={strings.ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="w-full h-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
      >
        <Canvas
          frameloop="demand"
          dpr={[1, 2]}
          camera={{ position: [0, 0, 3], fov: isMobile ? 60 : 50 }}
          onCreated={({ gl }) => {
            try {
              gl.getContext();
            } catch (err) {
              handleCanvasError();
            }
          }}
          performance={{ min: isMobile ? 0.5 : 0.75 }}
        >
          <Suspense fallback={
            <mesh>
              <boxGeometry args={[0.5, 0.5, 0.5]} />
              <meshStandardMaterial wireframe color="#4299e1" transparent opacity={0.4} />
            </mesh>
          }>
            <ambientLight intensity={1} />
            <hemisphereLight
              intensity={0.7}
              groundColor="#203a43"
              color="#ffffff"
            />

            <directionalLight position={[5, 5, 2]} intensity={0.8} />
            <directionalLight position={[-5, -5, -2]} intensity={0.4} />

            <Model3DWithErrorBoundary
              modelPath={modelPath}
              scale={initialModelScale}
              position={[0, -0.5, 0]}
              strings={strings.modelError}
            />

            <OrbitControls
              ref={controlsRef}
              enablePan={!isMobile}
              minPolarAngle={0}
              maxPolarAngle={Math.PI / 1.4}
              enableDamping={true}
              dampingFactor={isMobile ? 0.1 : 0.05}
              minDistance={1}
              maxDistance={3}
              autoRotate={autoRotate && !prefersReducedMotion}
              autoRotateSpeed={prefersReducedMotion ? 0 : 2}
            />
            {autoRotate && !prefersReducedMotion && <AutoRotateFrames />}
          </Suspense>
        </Canvas>
        <Loader
          containerStyles={{
            background: "rgba(0,0,0,0.8)",
            backdropFilter: "blur(10px)",
          }}
          innerStyles={{
            background: "white",
          }}
          barStyles={{
            background: "#2c5364",
          }}
        />
      </div>
    </ErrorBoundary>
  );
}
