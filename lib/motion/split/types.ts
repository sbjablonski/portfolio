export type SplitPhotoCrop = {
  objectFit: "cover" | "contain" | "fill";
  objectPosition: string;
};

export type SplitPhotoLayer = {
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  crop?: SplitPhotoCrop;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
};

export type SplitMotionManifest = {
  slug: string;
  viewBox: [number, number, number, number];
  aspectRatio: string;
  background?: string;
  photos: SplitPhotoLayer[];
};
