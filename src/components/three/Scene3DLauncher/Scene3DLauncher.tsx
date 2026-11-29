import { lazy, Suspense, useState } from "react";
import type { Scene3DComponentProps } from "../Scene3D/Scene3D";

const Scene3D = lazy(() =>
  import("../Scene3D/Scene3D").then((module) => ({ default: module.Scene3D }))
);

type Scene3DLauncherProps = Scene3DComponentProps & {
  posterSrc: string;
  posterAlt: string;
  buttonLabel: string;
};

/**
 * Click-to-load wrapper: shows a static poster and only downloads the Three.js
 * chunk and the .glb when the visitor asks for the 3D view. The poster stays
 * under the canvas until the model is drawn.
 */
export function Scene3DLauncher({
  posterSrc,
  posterAlt,
  buttonLabel,
  ...sceneProps
}: Scene3DLauncherProps) {
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);

  return (
    <div className="relative h-full w-full">
      <img
        src={posterSrc}
        alt={ready ? "" : posterAlt}
        loading="lazy"
        decoding="async"
        className={`absolute inset-0 h-full w-full object-contain p-6 transition-opacity duration-300 motion-reduce:transition-none ${ready ? "opacity-0" : "opacity-100"}`}
      />
      {active ? (
        <Suspense fallback={null}>
          <div className={`absolute inset-0 ${ready ? "" : "opacity-0"}`}>
            <Scene3D {...sceneProps} onReady={() => setReady(true)} />
          </div>
        </Suspense>
      ) : (
        <div className="absolute inset-0 flex items-end justify-center p-6">
          <button type="button" onClick={() => setActive(true)} className="v-button">
            {buttonLabel}
          </button>
        </div>
      )}
    </div>
  );
}
