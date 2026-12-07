import type { StickFigureLook } from "../rig";

type SourcedLook = StickFigureLook & {
  creator: string;
  version: number;
  source: {
    uploader: string;
    url: string;
    lookTimestampSeconds: number;
    followThroughSeconds: number;
    hoopTimestampSeconds: number;
    observed: string[];
    simplified: string;
  };
};

export const lacyLook = {
  id: "lacy__adapt__cb0Szw31nBo__0018500__v01",
  creator: "Lacy",
  version: 1,
  source: {
    uploader: "Adapt",
    url: "https://www.youtube.com/shorts/cb0Szw31nBo",
    lookTimestampSeconds: 18.5,
    followThroughSeconds: 15.25,
    hoopTimestampSeconds: 16.8,
    observed: [
      "Dark cropped sides and a longer, slightly swept top",
      "Thick dark brows, rounded cheeks, raised arms and a close-eyed grin",
      "Charcoal zip layer, dark crewneck, silver-tone chain with small pendant, light gray trousers",
    ],
    simplified:
      "Plain shoe shapes and an abstract pendant. Profile is an illustrated turnaround.",
  },
  palette: {
    ink: "#211b28",
    skinLight: "#f6bf99",
    skin: "#e7a17f",
    skinShade: "#b86d65",
    cheek: "#de787a",
    hair: "#28212b",
    hairFade: "#665054",
    hairLight: "#67505a",
    jacketLight: "#504853",
    jacket: "#312c38",
    jacketShade: "#25212d",
    shirt: "#181822",
    metal: "#ded9df",
    trouserLight: "#dad2dc",
    trouser: "#b8adb9",
    trouserShade: "#948797",
    shoe: "#3c3543",
  },
  head: {
    face: [
      "M -45 -30 C -41 -51 -24 -64 0 -64 C 27 -65 45 -48 46 -27 C 47 -16 46 -6 46 1 C 46 8 46 14 43 21 C 39 41 23 56 3 59 C -20 59 -42 45 -46 20 C -50 6 -50 -15 -45 -30 Z",
      "M -48 -30 C -45 -53 -25 -64 -5 -64 C 21 -66 40 -50 42 -30 C 45 -20 43 -10 46 -3 C 49 4 46 11 44 20 C 40 41 29 55 12 59 C -11 61 -37 48 -44 23 C -51 9 -53 -15 -48 -30 Z",
      "M -52 -32 C -47 -54 -30 -64 -9 -64 C 16 -65 37 -52 37 -32 C 39 -22 37 -10 42 -3 C 46 3 54 8 49 12 C 45 16 41 14 41 23 C 46 39 32 54 19 57 C -1 62 -20 50 -33 33 C -47 16 -55 -11 -52 -32 Z",
    ],
    hair: [
      "M -48 4 C -52 -10 -49 -27 -47 -38 C -47 -49 -40 -59 -31 -62 C -14 -75 12 -75 28 -66 C 42 -61 50 -47 47 -32 C 47 -26 47 -22 46 -17 C 41 -23 43 -32 37 -36 C 15 -42 -9 -37 -31 -30 C -40 -27 -43 -15 -43 -2 Z",
      "M -46 10 C -52 -2 -53 -24 -48 -39 C -47 -51 -41 -58 -32 -63 C -14 -76 9 -74 25 -67 C 39 -63 45 -49 43 -34 C 43 -28 44 -23 42 -19 C 37 -26 41 -34 35 -37 C 13 -43 -10 -37 -30 -28 C -35 -18 -40 -6 -40 3 Z",
      "M -40 23 C -51 17 -55 -21 -50 -38 C -49 -49 -42 -59 -33 -63 C -15 -75 8 -75 23 -68 C 36 -63 42 -50 38 -35 C 39 -28 39 -24 37 -19 C 33 -27 38 -34 32 -38 C 11 -44 -11 -37 -28 -26 C -32 -15 -30 1 -36 8 Z",
    ],
  },
} satisfies SourcedLook;
