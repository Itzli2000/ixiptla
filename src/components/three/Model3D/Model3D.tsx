import { useGLTF } from '@react-three/drei';
import { Suspense } from 'react';
import type { Model3DBaseProps } from '../../../types';

type Model3DProps = Omit<Model3DBaseProps, 'lang'>;

/**
 * Renders the whole glTF scene so node transforms are kept. The optimized
 * models use KHR_mesh_quantization, whose dequantization lives on the node.
 * useGLTF configures the Meshopt decoder by default (EXT_meshopt_compression).
 */
function Model3DContent({
  modelPath,
  scale = [1, 1, 1],
  position = [0, 0, 0],
  rotation = [0, 0, 0]
}: Model3DProps): JSX.Element {
  const { scene } = useGLTF(modelPath, false, true);

  return (
    <group
      dispose={null}
      scale={scale}
      position={position}
      rotation={rotation}
    >
      <primitive object={scene} />
    </group>
  );
}

export function Model3D(props: Model3DProps): JSX.Element {
  return (
    <Suspense fallback={
      <group>
        <mesh>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color="#4299e1"
            transparent
            opacity={0.6}
            emissive="#2b6cb0"
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>
    }>
      <Model3DContent {...props} />
    </Suspense>
  );
}
