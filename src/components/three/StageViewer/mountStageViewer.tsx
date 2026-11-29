import { createRoot, type Root } from "react-dom/client";
import { Scene3D, type Scene3DComponentProps } from "../Scene3D/Scene3D";

/**
 * Mounts the 3D viewer into the artifact stage. Loaded with a dynamic import
 * only when the visitor picks "Girar en 3D", so React and Three.js stay out of
 * the page until then.
 */
export function mountStageViewer(container: HTMLElement, props: Scene3DComponentProps): Root {
  const root = createRoot(container);
  root.render(<Scene3D {...props} />);
  return root;
}
