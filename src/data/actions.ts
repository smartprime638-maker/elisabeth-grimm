import type { StaticImageData } from "next/image";

import h1 from "@/Assets/actions/Hopitaux-1.webp";
import h2 from "@/Assets/actions/Hopitaux-2.webp";
import h3 from "@/Assets/actions/Hopitaux-4.webp";

import o1 from "@/Assets/actions/Orphelinats-1.webp";
import o2 from "@/Assets/actions/Orphelinats-2.webp";

import s1 from "@/Assets/actions/sociales-1.webp";
import s2 from "@/Assets/actions/sociales-2.webp";

export type Action = {
  slug: "hopitaux" | "orphelinats" | "sociales";
  images: StaticImageData[];
};

export const actions: Action[] = [
  { slug: "hopitaux", images: [h1, h2, h3] },
  { slug: "orphelinats", images: [o1, o2] },
  { slug: "sociales", images: [s1, s2] },
];