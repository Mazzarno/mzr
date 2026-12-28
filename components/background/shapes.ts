import * as THREE from "three";

type Triplet = [x: number, y: number, z: number];
type Profile = [radius: number, y: number][];

const SEGMENTS = 128;

const toVectors = (profile: Profile) =>
  profile.map(([radius, y]) => new THREE.Vector2(radius, y));

// Solide de révolution fermé. Profil donné de bas en haut.
function revolve(profile: Profile, segments = SEGMENTS, start = 0) {
  const bottom = profile[0][1];
  const top = profile[profile.length - 1][1];
  return new THREE.LatheGeometry(
    toVectors([[0, bottom], ...profile, [0, top]]),
    segments,
    start
  );
}

// Anneau coupé par deux fentes opposées. Au fond de chaque fente, une section
// plus petite (`neck`) relie les deux moitiés.
function createSplitRing() {
  const body: Profile = [[1, -1], [1, 1], [0.517, 0.701], [0.517, -0.701], [1, -1]];
  const neck: Profile = [[0.853, -0.394], [0.853, 0.394], [0.663, 0.276], [0.663, -0.276], [0.853, -0.394]];

  // Sections successives : profil, angle, écart au plan de la fente.
  const sections: [Profile, number, number][] = [];
  for (const slit of [Math.PI / 2, Math.PI * 1.5]) {
    sections.push([neck, slit, -0.0032], [neck, slit, 0.0032], [body, slit, 0.0081]);
    for (let i = 1; i < SEGMENTS / 2; i++) {
      sections.push([body, slit + (i / SEGMENTS) * Math.PI * 2, 0]);
    }
    sections.push([body, slit + Math.PI, -0.0081]);
  }
  sections.push(sections[0]);

  const geometry = new THREE.LatheGeometry(toVectors(body), sections.length - 1);
  const position = geometry.getAttribute("position");
  sections.forEach(([profile, angle, gap], i) => {
    profile.forEach(([radius, y], j) => {
      const phi = angle + Math.asin(gap / radius);
      position.setXYZ(
        i * profile.length + j,
        radius * Math.sin(phi),
        y,
        radius * Math.cos(phi)
      );
    });
  });
  return geometry;
}

export function createGeometries() {
  return {
    sphere: new THREE.SphereGeometry(1, SEGMENTS, SEGMENTS),
    disc: revolve([[1, -1], [1, 1]]),
    groovedCylinder: revolve([
      [1, -1], [1, 0.2436], [0.4493, 0.2528], [0.4493, 0.2679], [1, 0.2771], [1, 1],
    ]),
    // Quatre segments : une barre carrée.
    groovedBar: revolve(
      [
        [Math.SQRT2, -1], [Math.SQRT2, 0.5432], [0.5988, 0.5571],
        [0.5988, 0.5774], [Math.SQRT2, 0.5913], [Math.SQRT2, 1],
      ],
      4,
      Math.PI / 4
    ),
    groovedCone: revolve([
      [1, -1], [0.5813, -0.1574], [0.1721, -0.1497], [0.1689, -0.1432], [0.5704, -0.1355], [0.0061, 1],
    ]),
    splitRing: createSplitRing(),
  };
}

export type Geometries = ReturnType<typeof createGeometries>;

export interface Shape {
  geometry: keyof Geometries;
  position: Triplet;
  rotation: Triplet;
  scale: Triplet;
  /** Amplitude des mouvements. */
  multiplier: number;
  /** Point de départ de l'animation d'arrivée. */
  initialPosition: Triplet;
}

export const SHAPES: Shape[] = [
  {
    geometry: "sphere",
    position: [48.796, -20.147, 5.361],
    rotation: [0, 1.4295, 0],
    scale: [13.633, 13.633, 13.633],
    multiplier: 2.4,
    initialPosition: [0, 15, 0],
  },
  {
    geometry: "sphere",
    position: [-28.558, -19.772, -60.178],
    rotation: [0, 1.4295, 0],
    scale: [3.448, 3.448, 3.448],
    multiplier: 2.4,
    initialPosition: [5, -10, 2],
  },
  {
    geometry: "disc",
    position: [0.93, -2.117, -203.42],
    rotation: [1.4197, 1.1702, -0.9636],
    scale: [35.555, 3.648, 35.555],
    multiplier: 1.2,
    initialPosition: [-5, -8, -2],
  },
  {
    geometry: "sphere",
    position: [-27.071, 22.724, -64.82],
    rotation: [0, 1.4295, 0],
    scale: [6.506, 6.506, 6.506],
    multiplier: 1,
    initialPosition: [10, 5, -5],
  },
  {
    geometry: "groovedCylinder",
    position: [32.008, -3.122, 42.873],
    rotation: [1.6427, 1.1174, -1.5523],
    scale: [3.514, 27.426, 3.514],
    multiplier: 1.8,
    initialPosition: [-10, 8, 5],
  },
  {
    geometry: "groovedCylinder",
    position: [-46.915, -26.039, 65.451],
    rotation: [-1.2568, 1.2579, 0.3965],
    scale: [3.925, 21.331, 3.925],
    multiplier: 1.8,
    initialPosition: [8, -12, 3],
  },
  {
    geometry: "groovedBar",
    position: [6.86, 34.126, -29.289],
    rotation: [-1.534, 0.8277, 1.3175],
    scale: [3.942, 13.268, 3.942],
    multiplier: 2,
    initialPosition: [-8, 12, -3],
  },
  {
    geometry: "splitRing",
    position: [-52.558, 19.46, -127.326],
    rotation: [2.7608, 0.7455, -0.5218],
    scale: [24.949, 4.312, 24.949],
    multiplier: 1.2,
    initialPosition: [4, 10, 4],
  },
  {
    geometry: "groovedCone",
    position: [-1.156, -15.42, 87.419],
    rotation: [-0.0432, 0.9726, -0.464],
    scale: [14.647, 21.943, 14.647],
    multiplier: 1.6,
    initialPosition: [-4, -10, -4],
  },
  {
    geometry: "splitRing",
    position: [32.173, 39.772, 28.009],
    rotation: [0.5629, 0.2296, -2.3832],
    scale: [9.79, 3.276, 9.79],
    multiplier: 1.8,
    initialPosition: [12, 0, 0],
  },
  {
    geometry: "sphere",
    position: [54.167, 27.543, 50.564],
    rotation: [2.6762, 0.4407, -3.0545],
    scale: [4.398, 4.398, 4.398],
    multiplier: 1.5,
    initialPosition: [-12, 0, 0],
  },
];
