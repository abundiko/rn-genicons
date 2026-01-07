export const CONSTANTS = {
  moduleName: "rn-genicons",
  styleOptions: [
    "stylesheet",
    "uniwind",
    "nativewindv2",
    "nativewindv4",
    "nativewindv5",
  ],
  validOutExtensions: ["js", "jsx", "tsx"],
} as const;

type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

export type ConstantsType = typeof CONSTANTS;
export type ConstantsStyleOptions = Mutable<ConstantsType>["styleOptions"];
export type ConstantsValidOutExtensions = ConstantsType["validOutExtensions"];
export type ConfigOptions = {
  in: string;
  out: string;
  style: string;
  svgFullSize: boolean;
  unsafeNeutralizeColors: boolean;
  alias?: string;
  name?: string;
};
