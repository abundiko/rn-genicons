import { type ConfigOptions, type ConstantsStyleOptions } from "../constants/index.js";
declare function isValidStyleOption(option: string): option is ConstantsStyleOptions[number];
declare function cliArgsToValidConfig(args: Record<string, string>): Partial<ConfigOptions>;
declare function isValidConfig(config: ConfigOptions): true | string;
declare function getResolvedImportPath(inPath: string, outPath: string, alias?: string): string;
declare function writeAndCreateFolders(filePath: string, data: string): Promise<void>;
declare function mergeConfigs(...configs: Partial<ConfigOptions>[]): ConfigOptions;
export declare const Helpers: {
    isValidStyleOption: typeof isValidStyleOption;
    cliArgsToValidConfig: typeof cliArgsToValidConfig;
    isValidConfig: typeof isValidConfig;
    getResolvedImportPath: typeof getResolvedImportPath;
    writeAndCreateFolders: typeof writeAndCreateFolders;
    mergeConfigs: typeof mergeConfigs;
};
export {};
//# sourceMappingURL=helpers.d.ts.map