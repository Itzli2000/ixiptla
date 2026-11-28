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
 * chunk and the .glb when the visitor asks for the 3D view.
 */
export function Scene3DLauncher({
  posterSrc,
  posterAlt,
  buttonLabel,
  ...sceneProps
}: Scene3DLauncherProps) {
  const [active, setActive] = useState(false);

  const poster = (
    <img
      src={posterSrc}
      alt={posterAlt}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 w-full h-full object-contain p-6"
    />
  );

  if (active) {
    return (
      <Suspense fallback={poster}>
        <Scene3D {...sceneProps} />
      </Suspense>
    );
  }

  return (
    <div className="relative w-full h-full">
      {poster}
      <div className="absolute inset-0 flex items-end justify-center p-6">
        <button
          type="button"
          onClick={() => setActive(true)}
          className="btn btn-primary btn-sm gap-2"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
          </svg>
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
