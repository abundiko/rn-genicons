export declare const CONSTANTS: {
    readonly moduleName: "rn-genicons";
    readonly styleOptions: readonly ["stylesheet", "uniwind", "nativewindv2", "nativewindv4", "nativewindv5"];
    readonly validOutExtensions: readonly ["js", "jsx", "tsx"];
};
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
export {};
//# sourceMappingURL=index.d.ts.map