import { type ConstantsStyleOptions } from "../constants/index.js";
declare function requiredImportsTS(): string;
declare function requiredStyleImportsTS(style: ConstantsStyleOptions[number]): "" | "\n                import { useTailwind } from 'nativewind';\n                " | "\n                import { styled } from 'nativewind';\n                " | "\n                import { useResolveClassNames } from 'uniwind';\n                ";
declare function iconImportsTS(importMap: Record<string, string>): string;
declare function iconComponentTS(style: ConstantsStyleOptions[number]): string;
declare function exportObjectTS(importMap: Record<string, string>, style: ConstantsStyleOptions[number], exportName?: string): string;
declare function generateIconsFileTS(importMap: Record<string, string>, style: ConstantsStyleOptions[number], exportName?: string): string;
declare function requiredImportsJS(): string;
declare function requiredStyleImportsJS(style: ConstantsStyleOptions[number]): "" | "\n                import { useTailwind } from 'nativewind';\n                " | "\n                import { styled } from 'nativewind';\n                " | "\n                import { useResolveClassNames } from 'uniwind';\n                ";
declare function iconImportsJS(importMap: Record<string, string>): string;
declare function iconComponentJS(style: ConstantsStyleOptions[number]): string;
declare function exportObjectJS(importMap: Record<string, string>, style: ConstantsStyleOptions[number], exportName?: string): string;
declare function generateIconsFileJS(importMap: Record<string, string>, style: ConstantsStyleOptions[number], exportName?: string): string;
export declare const Renderers: {
    requiredStyleImportsTS: typeof requiredStyleImportsTS;
    requiredImportsTS: typeof requiredImportsTS;
    iconImportsTS: typeof iconImportsTS;
    iconComponentTS: typeof iconComponentTS;
    exportObjectTS: typeof exportObjectTS;
    generateIconsFileTS: typeof generateIconsFileTS;
    requiredStyleImportsJS: typeof requiredStyleImportsJS;
    requiredImportsJS: typeof requiredImportsJS;
    iconImportsJS: typeof iconImportsJS;
    iconComponentJS: typeof iconComponentJS;
    exportObjectJS: typeof exportObjectJS;
    generateIconsFileJS: typeof generateIconsFileJS;
};
export {};
//# sourceMappingURL=renderers.d.ts.map