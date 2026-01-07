var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import path from "path";
import { CONSTANTS, } from "../constants/index.js";
import * as fs from "fs/promises";
import prettier from "prettier";
function isValidStyleOption(option) {
    return CONSTANTS.styleOptions.includes(option);
}
function cliArgsToValidConfig(args) {
    const config = {};
    if (args.in)
        config.in = args.in;
    if (args.out)
        config.out = args.out;
    if (args.style)
        config.style = args.style;
    if (args.alias !== undefined)
        config.alias = args.alias;
    if (args["svg-full-size"] !== undefined)
        config.svgFullSize = args["svg-full-size"].trim() === "true";
    if (args["unsafe-neutralize-colors"] !== undefined)
        config.unsafeNeutralizeColors =
            args["unsafe-neutralize-colors"].trim() === "true";
    if (args.name !== undefined)
        config.name = args.name;
    return config;
}
function isValidConfig(config) {
    if (!config.in)
        return "in is required";
    if (!config.out)
        return "out is required";
    if (!CONSTANTS.validOutExtensions.some((ext) => config.out.endsWith(ext)))
        return "out must end with .js, .jsx, or .tsx";
    if (!config.style)
        return "style is required";
    if (!isValidStyleOption(config.style))
        return `style is invalid, use one of ${CONSTANTS.styleOptions.join(", ")}`;
    if (typeof config.svgFullSize !== "boolean")
        return 'svg-full-size must be left unset or use "true"';
    if (typeof config.unsafeNeutralizeColors !== "boolean")
        return 'unsafe-neutralize-colors must be left unset or use "true"';
    return true;
}
function getResolvedImportPath(inPath, outPath, alias) {
    if (alias) {
        return (alias.endsWith("/") ? alias : `${alias}/`) + path.basename(inPath);
    }
    // dirname of the output file
    const outDir = path.dirname(outPath);
    // relative path from output file → input file
    let relativePath = path.relative(outDir, inPath);
    // ensure "./" prefix for same-folder imports
    if (!relativePath.startsWith(".")) {
        relativePath = "./" + relativePath;
    }
    // normalize Windows backslashes → forward slashes (IMPORTANT for imports)
    relativePath = relativePath.replace(/\\/g, "/");
    return relativePath;
}
function writeAndCreateFolders(filePath, data) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const dirName = path.dirname(filePath);
            // Recursively create parent directories if they don't exist
            yield fs.mkdir(dirName, { recursive: true });
            // console.log(`Directory created or already exists: ${dirName}`);
            // Write the file (overwrites if it exists, creates if it doesn't)
            const formattedData = yield prettier.format(data, { parser: "typescript" });
            yield fs.writeFile(filePath, formattedData, "utf8");
            console.log(`Successfully wrote to file: ${filePath}`);
        }
        catch (error) {
            console.error("Failed to generate icon file:", error);
            process.exit(1);
        }
    });
}
function mergeConfigs(...configs) {
    const result = {};
    for (const config of configs) {
        for (const key in config) {
            const value = config[key];
            if (value !== undefined && value !== null) {
                result[key] = value;
            }
        }
    }
    return result;
}
export const Helpers = {
    isValidStyleOption,
    cliArgsToValidConfig,
    isValidConfig,
    getResolvedImportPath,
    writeAndCreateFolders,
    mergeConfigs,
};
//# sourceMappingURL=helpers.js.map