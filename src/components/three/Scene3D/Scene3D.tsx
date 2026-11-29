import { OrbitControls, useProgress } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { MathUtils, WebGLRenderer, type PerspectiveCamera, type WebGLRendererParameters } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import Model3DWithErrorBoundary from "../Model3DWithErrorBoundary/Model3DWithErrorBoundary";
import type { FittedSize, ShadowStyle } from "../Model3D/Model3D";
import ErrorBoundary from "../../common/ErrorBoundary/ErrorBoundary";
import ModelError from "../../common/ModelError/ModelError";
import type { ViewerStrings } from "../viewerStrings";
import { hasWebGL } from "../webgl";

/**
 * Props of the Scene3D island. `strings` is resolved in Astro (see getViewerStrings).
 */
export interface Scene3DComponentProps {
  modelPath: string;
  strings: ViewerStrings;
  /** Reset and auto-rotate buttons plus the gesture hint (experience page). */
  showControls?: boolean;
  /** Start rotating. Always off under prefers-reduced-motion. */
  defaultAutoRotate?: boolean;
  /** Built-in loading status; the artifact stage shows its own. */
  showLoader?: boolean;
  /** Called once the model is framed and drawn, so a poster can step aside. */
  onReady?: () => void;
  /**
   * Called when WebGL is unavailable or the renderer cannot be created. When
   * given, the caller handles the failure (the artifact stage returns to the
   * photo); otherwise the viewer shows its own localized error.
   */
  onError?: () => void;
  /** Starting camera angle around the model, in degrees (see modelViews.ts). */
  startAzimuth?: number;
  /** Starting camera height above the horizon, in degrees (see modelViews.ts). */
  startElevation?: number;
  /** @deprecated Models are normalized to one height now; ignored. */
  initialModelScale?: [number, number, number];
}

/** Camera framing, matched to the stage photo: the piece fills ~70% of the height, seen from just above. */
const FILL_HEIGHT = 0.7;
const FILL_WIDTH = 0.8;
const FOV = 35;
const AUTO_ROTATE_SPEED = 0.9;
const RESUME_AFTER_MS = 2500;
const KEY_ROTATE_STEP = MathUtils.degToRad(15);

/** Quiet secondary button on the stage: square, solid page color, 44px tall. */
const VIEWER_BUTTON =
  "inline-flex min-h-11 items-center justify-center border border-(--v-line-strong) bg-v-bg px-4 font-text text-v-15 font-medium text-v-text transition-colors duration-150 hover:bg-v-surface aria-pressed:border-v-text aria-pressed:bg-v-text aria-pressed:text-v-bg";

const SHADOWS: Record<"light" | "dark", ShadowStyle> = {
  light: { color: "#3c3428", opacity: 0.42 },
  dark: { color: "#000000", opacity: 0.7 },
};

function readTheme(): "light" | "dark" {
  const theme = document.documentElement.dataset.theme;
  if (theme) return theme.endsWith("-dark") ? "dark" : "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Site theme (data-theme on <html>), kept in sync with the theme switch. */
function useSiteTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(readTheme);
  useEffect(() => {
    const observer = new MutationObserver(() => setTheme(readTheme()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);
  return theme;
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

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

/** Places the camera so the normalized model sits where the stage photo sits, and saves it as the reset view. */
function FrameCamera({
  fitted,
  azimuth,
  elevation,
  controlsRef,
  onFramed,
}: {
  fitted: FittedSize | null;
  azimuth: number;
  elevation: number;
  controlsRef: RefObject<OrbitControlsImpl | null>;
  onFramed: () => void;
}) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    if (!fitted) return;
    const aspect = size.width / Math.max(size.height, 1);
    const tanHalf = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const reach = Math.max(fitted.width, fitted.depth);
    const byHeight = fitted.height / (2 * FILL_HEIGHT * tanHalf);
    const byWidth = reach / (2 * FILL_WIDTH * tanHalf * aspect);
    const distance = Math.max(byHeight, byWidth) + fitted.depth / 2;

    const ground = distance * Math.cos(elevation);
    camera.position.set(ground * Math.sin(azimuth), distance * Math.sin(elevation), ground * Math.cos(azimuth));
    camera.near = distance / 50;
    camera.far = distance * 10;
    camera.updateProjectionMatrix();

    const controls = controlsRef.current;
    if (controls) {
      controls.target.set(0, 0, 0);
      controls.minDistance = distance * 0.45;
      controls.maxDistance = distance * 1.8;
      controls.update();
      controls.saveState();
    }
    invalidate();
    // Two frames: the first draws the model, the second lands on screen.
    const id = requestAnimationFrame(() => requestAnimationFrame(onFramed));
    return () => cancelAnimationFrame(id);
    // Framed once per model; a resize keeps whatever view the visitor chose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitted]);

  return null;
}

function LoadingStatus({ label }: { label: string }) {
  const { progress } = useProgress();
  return (
    <p
      role="status"
      className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto w-fit bg-v-bg px-4 py-2 text-v-14 text-v-muted"
    >
      {label} {Math.round(progress)}%
    </p>
  );
}

/**
 * The 3D viewer. It draws on a transparent canvas, so the stage gradient behind
 * it is the background, and renders only on demand (no frames while idle).
 * Keyboard, with the viewer focused: arrows rotate, + and - zoom, space toggles
 * auto-rotation, R resets the view.
 */
export function Scene3D({
  modelPath,
  strings,
  showControls = false,
  defaultAutoRotate = false,
  showLoader = true,
  startAzimuth = 0,
  startElevation = 6,
  onReady,
  onError,
}: Scene3DComponentProps) {
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const isCoarsePointer = useMediaQuery("(pointer: coarse)");
  const theme = useSiteTheme();

  const [autoRotate, setAutoRotate] = useState(
    () => defaultAutoRotate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [interacting, setInteracting] = useState(false);
  const [fitted, setFitted] = useState<FittedSize | null>(null);
  const [ready, setReady] = useState(false);
  const [hasCanvasError, setHasCanvasError] = useState(false);
  // No WebGL at all (blocklisted GPU, disabled 3D APIs) or the renderer failed to start.
  const [webglFailed, setWebglFailed] = useState(() => !hasWebGL());
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
  }, []);

  // Turning on reduced motion mid-visit stops the rotation; the button can still start it again.
  useEffect(() => {
    if (prefersReducedMotion) setAutoRotate(false);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (webglFailed) onError?.();
  }, [webglFailed, onError]);

  /**
   * R3F creates the renderer inside an async effect it never awaits, so a
   * failing WebGLRenderer would be an unhandled rejection and the viewer would
   * stay on its loading state. Create it here instead: on failure, report it
   * and hand R3F a promise that never settles, so it stops quietly.
   */
  const createRenderer = useCallback((defaults: WebGLRendererParameters) => {
    try {
      return new WebGLRenderer({ ...defaults, alpha: true, antialias: true });
    } catch (error) {
      console.warn("3D viewer: WebGL is not available.", error);
      setWebglFailed(true);
      return new Promise<never>(() => {});
    }
  }, []);

  const handleFramed = useCallback(() => {
    setReady(true);
    onReady?.();
  }, [onReady]);

  const resetView = () => controlsRef.current?.reset();

  // Auto-rotation pauses while the visitor drags and resumes a moment after.
  const handleInteractionStart = () => {
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    setInteracting(true);
  };
  const handleInteractionEnd = () => {
    resumeTimer.current = setTimeout(() => setInteracting(false), RESUME_AFTER_MS);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const controls = controlsRef.current;
    if (event.target !== event.currentTarget || !controls) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    switch (event.key) {
      case "r":
      case "R":
        controls.reset();
        break;
      case " ":
        setAutoRotate((prev) => !prev);
        break;
      case "ArrowLeft":
        controls.setAzimuthalAngle(controls.getAzimuthalAngle() - KEY_ROTATE_STEP);
        break;
      case "ArrowRight":
        controls.setAzimuthalAngle(controls.getAzimuthalAngle() + KEY_ROTATE_STEP);
        break;
      case "ArrowUp":
        controls.setPolarAngle(controls.getPolarAngle() - KEY_ROTATE_STEP);
        break;
      case "ArrowDown":
        controls.setPolarAngle(controls.getPolarAngle() + KEY_ROTATE_STEP);
        break;
      case "+":
      case "=":
        controls.dollyOut(1.15);
        controls.update();
        break;
      case "-":
        controls.dollyIn(1.15);
        controls.update();
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const rotating = autoRotate && !interacting;

  if (webglFailed) {
    if (onError) return null;
    return (
      <div className="flex h-full w-full items-center justify-center p-4">
        <ModelError strings={strings.modelError} errorType="webglError" />
      </div>
    );
  }

  if (hasCanvasError) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4">
        <ModelError
          onRetry={() => setHasCanvasError(false)}
          strings={strings.modelError}
          errorType="initError"
        />
      </div>
    );
  }

  return (
    <ErrorBoundary
      fallback={
        <div className="flex h-full w-full items-center justify-center p-4">
          <ModelError
            onRetry={() => setHasCanvasError(false)}
            strings={strings.modelError}
            errorType="loadError"
          />
        </div>
      }
      onError={() => setHasCanvasError(true)}
      strings={strings.errorBoundary}
    >
      <div className="relative h-full w-full">
        <div
          role="img"
          aria-label={strings.ariaLabel}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-(--v-ring)"
        >
          <Canvas
            frameloop="demand"
            dpr={[1, 2]}
            gl={createRenderer}
            camera={{ position: [0, 0.4, 4], fov: FOV }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
            performance={{ min: 0.6 }}
          >
            {/* Key light from the upper front left, like the stage spotlight;
                a soft fill from the right and a sky/ground ambient. */}
            <hemisphereLight intensity={0.9} color="#fffaf0" groundColor="#3a352d" />
            <directionalLight position={[-2.5, 4, 3]} intensity={2.4} />
            <directionalLight position={[3, 1.5, 1]} intensity={0.6} />
            <directionalLight position={[0, 2, -3]} intensity={0.5} />

            <Suspense fallback={null}>
              <Model3DWithErrorBoundary
                modelPath={modelPath}
                shadow={SHADOWS[theme]}
                onFit={setFitted}
                strings={strings.modelError}
              />
            </Suspense>
            <FrameCamera fitted={fitted} azimuth={MathUtils.degToRad(startAzimuth)} elevation={MathUtils.degToRad(startElevation)} controlsRef={controlsRef} onFramed={handleFramed} />

            <OrbitControls
              ref={controlsRef}
              makeDefault
              enablePan={false}
              enableDamping
              dampingFactor={0.08}
              minPolarAngle={0.15}
              maxPolarAngle={Math.PI / 2 - 0.02}
              autoRotate={rotating}
              autoRotateSpeed={AUTO_ROTATE_SPEED}
              onStart={handleInteractionStart}
              onEnd={handleInteractionEnd}
            />
            {rotating && <AutoRotateFrames />}
          </Canvas>
        </div>

        {showLoader && !ready && <LoadingStatus label={strings.loading} />}

        {showControls && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {ready && (
              <p className="bg-v-bg px-3 py-1 text-center text-v-14 text-v-muted">
                {isCoarsePointer ? strings.hintTouch : strings.hintPointer}
              </p>
            )}
            <div className="pointer-events-auto flex flex-wrap justify-center gap-2">
              <button type="button" onClick={resetView} className={VIEWER_BUTTON}>
                {strings.resetView}
              </button>
              <button
                type="button"
                aria-pressed={autoRotate}
                onClick={() => setAutoRotate((prev) => !prev)}
                className={VIEWER_BUTTON}
              >
                {strings.autoRotate}
              </button>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}
