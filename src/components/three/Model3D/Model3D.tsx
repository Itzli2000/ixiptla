import { ContactShadows, useGLTF } from '@react-three/drei';
import { useLayoutEffect, useMemo } from 'react';
import { Box3, Vector3 } from 'three';
import { smoothMissingNormals } from './smoothNormals';

/** Height, in scene units, every model is normalized to. The floor sits at -MODEL_HEIGHT / 2. */
export const MODEL_HEIGHT = 1.6;

/** Size of the model after normalization, used to frame the camera. */
export interface FittedSize {
  width: number;
  height: number;
  depth: number;
}

/** Contact-shadow look, matched to the stage photo's drop shadow for each theme. */
export interface ShadowStyle {
  color: string;
  opacity: number;
}

export interface Model3DProps {
  modelPath: string;
  shadow: ShadowStyle;
  onFit?: (size: FittedSize) => void;
}

/**
 * Renders the whole glTF scene so node transforms are kept. The optimized
 * models use KHR_mesh_quantization, whose dequantization lives on the node.
 * useGLTF configures the Meshopt decoder by default (EXT_meshopt_compression).
 *
 * Every model is scaled to the same height, centered and stood on the floor
 * plane, so the camera can frame it the way the stage photo is framed.
 */
export function Model3D({ modelPath, shadow, onFit }: Model3DProps): JSX.Element {
  const { scene } = useGLTF(modelPath, false, true);

  const fit = useMemo(() => {
    smoothMissingNormals(scene);
    const box = new Box3().setFromObject(scene);
    const size = box.getSize(new Vector3());
    const center = box.getCenter(new Vector3());
    const scale = size.y > 0 ? MODEL_HEIGHT / size.y : 1;
    return {
      scale,
      offset: [-center.x * scale, -MODEL_HEIGHT / 2 - box.min.y * scale, -center.z * scale] as const,
      size: { width: size.x * scale, height: MODEL_HEIGHT, depth: size.z * scale },
    };
  }, [scene]);

  useLayoutEffect(() => {
    onFit?.(fit.size);
  }, [fit, onFit]);

  const footprint = Math.max(fit.size.width, fit.size.depth);

  return (
    <>
      <group position={[...fit.offset]} scale={fit.scale} dispose={null}>
        <primitive object={scene} />
      </group>
      {/* Rendered once: the camera orbits, the model and the floor never move.
          Keyed by color so a theme change redraws it. */}
      <ContactShadows
        key={`${shadow.color}-${shadow.opacity}`}
        position={[0, -MODEL_HEIGHT / 2 + 0.002, 0]}
        scale={footprint * 3}
        far={MODEL_HEIGHT * 0.6}
        blur={2.6}
        resolution={512}
        opacity={shadow.opacity}
        color={shadow.color}
        frames={1}
      />
    </>
  );
}
