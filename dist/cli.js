#!/usr/bin/env node
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { program } from "commander";
import { cosmiconfigSync } from "cosmiconfig";
import fs from "fs";
import path from "path";
import { CONSTANTS, } from "./constants/index.js";
import { Helpers } from "./utils/helpers.js";
import { Transformers } from "./utils/transformers.js";
import { Renderers } from "./utils/renderers.js";
// 1. Setup CLI Args
program
    .option("-i, --in <path>", "Input folder")
    .option("-o, --out <path>", "Output folder")
    .option("-s, --style <type>", "Style options")
    .option("-n, --name <string>", "Pascal case name of exported object (defaults to 'Icons')")
    .option("-a, --alias <string>", "Alias to use for icons import. (if not set, defaults to directory import)")
    .option("--svg-full-size <type>", "Reset svg size to full (100% for width and height)")
    .option("--unsafe-neutralize-colors <type>", "[UNSAFE] Neutralize colors (use currentColor instead of hex colors)")
    .parse(process.argv);
const cliArgs = program.opts();
// 2. Load Config from package.json or .rc files
const explorer = cosmiconfigSync(CONSTANTS.moduleName);
const result = explorer.search();
const configFromFile = result ? result.config : {};
const configFromArgs = Helpers.cliArgsToValidConfig(cliArgs);
const options = Helpers.mergeConfigs({
    name: "Icons",
    svgFullSize: false,
    unsafeNeutralizeColors: false,
}, configFromFile, configFromArgs);
console.log(`
----CONFIG----

${JSON.stringify(options, null, 2)}
----------------
    `);
import { Modifiers } from "./utils/modifiers.js";
// 4. Example Logic: Scan folder
const run = () => __awaiter(void 0, void 0, void 0, function* () {
    const checkConfigValidity = Helpers.isValidConfig(options);
    if (typeof checkConfigValidity === "string") {
        console.error(checkConfigValidity);
        process.exit(1);
    }
    const fullInPath = path.resolve(process.cwd(), options.in);
    const fullOutPath = path.resolve(process.cwd(), options.out);
    if (!fs.existsSync(fullInPath)) {
        console.error(`Error: Path ${fullInPath} does not exist.`);
        process.exit(1);
    }
    const files = fs
        .readdirSync(fullInPath)
        .filter((file) => file.toLowerCase().endsWith(".svg"));
    console.log(`Found ${files.length} SVGs in ${options.in}`);
    // Apply modifiers if needed
    if (options.svgFullSize || options.unsafeNeutralizeColors) {
        console.log("Applying modifiers to SVGs...");
        for (const file of files) {
            const filePath = path.join(fullInPath, file);
            if (options.svgFullSize)
                yield Modifiers.resetSvgSize(filePath);
            if (options.unsafeNeutralizeColors)
                yield Modifiers.neutralizeSvgColors(filePath);
        }
    }
    const importPaths = files.map((file) => Helpers.getResolvedImportPath(path.join(fullInPath, file), fullOutPath, options.alias));
    const importsMap = Transformers.buildIconsImports(importPaths);
    const iconsFileContent = options.out.toLowerCase().trim().endsWith("tsx")
        ? Renderers.generateIconsFileTS(importsMap, options.style, options.name)
        : Renderers.generateIconsFileJS(importsMap, options.style, options.name);
    Helpers.writeAndCreateFolders(fullOutPath, iconsFileContent)
        .then(() => {
        console.log(`
        ${options.name} generated successfully in ${options.out}!
        HAPPY CODING!
        `);
    })
        .catch((e) => {
        console.error(e);
        process.exit(1);
    });
});
run();
//# sourceMappingURL=cli.js.map