import path from "path";
import {
  CONSTANTS,
  type ConfigOptions,
  type ConstantsStyleOptions,
} from "../constants/index.js";
import * as fs from "fs/promises";
import prettier from "prettier";

function isValidStyleOption(
  option: string
): option is ConstantsStyleOptions[number] {
  return CONSTANTS.styleOptions.includes(
    option as unknown as ConstantsStyleOptions[number]
  );
}

function cliArgsToValidConfig(
  args: Record<string, string>
): Partial<ConfigOptions> {
  const config: Partial<ConfigOptions> = {};

  if (args.in) config.in = args.in;
  if (args.out) config.out = args.out;
  if (args.style) config.style = args.style;
  if (args.alias !== undefined) config.alias = args.alias;
  if (args["svg-full-size"] !== undefined)
    config.svgFullSize = args["svg-full-size"].trim() === "true";
  if (args["unsafe-neutralize-colors"] !== undefined)
    config.unsafeNeutralizeColors =
      args["unsafe-neutralize-colors"].trim() === "true";
  if (args.name !== undefined) config.name = args.name;

  return config;
}

function isValidConfig(config: ConfigOptions): true | string {
  if (!config.in) return "in is required";
  if (!config.out) return "out is required";
  if (!CONSTANTS.validOutExtensions.some((ext) => config.out.endsWith(ext)))
    return "out must end with .js, .jsx, or .tsx";
  if (!config.style) return "style is required";
  if (!isValidStyleOption(config.style))
    return `style is invalid, use one of ${CONSTANTS.styleOptions.join(", ")}`;
  if (typeof config.svgFullSize !== "boolean")
    return 'svg-full-size must be left unset or use "true"';
  if (typeof config.unsafeNeutralizeColors !== "boolean")
    return 'unsafe-neutralize-colors must be left unset or use "true"';
  return true;
}

function getResolvedImportPath(
  inPath: string,
  outPath: string,
  alias?: string
) {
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

async function writeAndCreateFolders(filePath: string, data: string) {
  try {
    const dirName = path.dirname(filePath);

    // Recursively create parent directories if they don't exist
    await fs.mkdir(dirName, { recursive: true });
    // console.log(`Directory created or already exists: ${dirName}`);

    // Write the file (overwrites if it exists, creates if it doesn't)
    const formattedData = await prettier.format(data, { parser: "typescript" });
    await fs.writeFile(filePath, formattedData, "utf8");
    console.log(`Successfully wrote to file: ${filePath}`);
  } catch (error) {
    console.error("Failed to generate icon file:", error);
    process.exit(1);
  }
}

function mergeConfigs(...configs: Partial<ConfigOptions>[]): ConfigOptions {
  const result: any = {};
  for (const config of configs) {
    for (const key in config) {
      const value = config[key as keyof ConfigOptions];
      if (value !== undefined && value !== null) {
        result[key] = value;
      }
    }
  }
  return result as ConfigOptions;
}

export const Helpers = {
  isValidStyleOption,
  cliArgsToValidConfig,
  isValidConfig,
  getResolvedImportPath,
  writeAndCreateFolders,
  mergeConfigs,
};
