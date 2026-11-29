import { BufferAttribute, type BufferGeometry, type Mesh, type MeshStandardMaterial, type Object3D } from 'three';

/**
 * The photogrammetry meshes ship without vertex normals, so GLTFLoader falls
 * back to flat shading and every triangle shows as a facet. This gives them
 * smooth normals instead. Vertices are matched by position, not by index, so
 * the normals stay continuous across UV seams (where the mesh splits a vertex
 * in two). Runs once per loaded scene; meshes that have normals are left alone.
 * scripts/render-pieces/render.html does the same for the stage renders.
 */
export function smoothMissingNormals(root: Object3D): void {
  root.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh || mesh.geometry.attributes.normal) return;
    setWeldedNormals(mesh.geometry);
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials as MeshStandardMaterial[]) {
      material.flatShading = false;
      material.needsUpdate = true;
    }
  });
}

function setWeldedNormals(geometry: BufferGeometry): void {
  const position = geometry.attributes.position;
  const count = position.count;
  const ids = new Uint32Array(count);
  const slots = new Map<string, number>();
  for (let i = 0; i < count; i++) {
    const key = `${position.getX(i)},${position.getY(i)},${position.getZ(i)}`;
    let id = slots.get(key);
    if (id === undefined) {
      id = slots.size;
      slots.set(key, id);
    }
    ids[i] = id;
  }

  // Area-weighted face normals, summed per welded vertex.
  const sums = new Float32Array(slots.size * 3);
  const index = geometry.index;
  const triangles = (index ? index.count : count) / 3;
  const vertex = (n: number) => (index ? index.getX(n) : n);
  for (let t = 0; t < triangles; t++) {
    const a = vertex(3 * t);
    const b = vertex(3 * t + 1);
    const c = vertex(3 * t + 2);
    const abx = position.getX(b) - position.getX(a);
    const aby = position.getY(b) - position.getY(a);
    const abz = position.getZ(b) - position.getZ(a);
    const acx = position.getX(c) - position.getX(a);
    const acy = position.getY(c) - position.getY(a);
    const acz = position.getZ(c) - position.getZ(a);
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;
    for (const v of [a, b, c]) {
      const s = ids[v] * 3;
      sums[s] += nx;
      sums[s + 1] += ny;
      sums[s + 2] += nz;
    }
  }

  const normals = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const s = ids[i] * 3;
    const length = Math.hypot(sums[s], sums[s + 1], sums[s + 2]) || 1;
    normals[3 * i] = sums[s] / length;
    normals[3 * i + 1] = sums[s + 1] / length;
    normals[3 * i + 2] = sums[s + 2] / length;
  }
  geometry.setAttribute('normal', new BufferAttribute(normals, 3));
}
