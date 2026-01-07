/**
 * Neutralizes SVG colors by replacing hex color codes in fill and stroke attributes
 * with `currentColor`. This allows the SVG to inherit colors from its parent.
 */
declare function neutralizeSvgColors(filePath: string): Promise<void>;
/**
 * Resets SVG dimensions to 100% by modifying width and height attributes
 * in the root <svg> tag.
 */
declare function resetSvgSize(filePath: string): Promise<void>;
export declare const Modifiers: {
    neutralizeSvgColors: typeof neutralizeSvgColors;
    resetSvgSize: typeof resetSvgSize;
};
export {};
//# sourceMappingURL=modifiers.d.ts.map