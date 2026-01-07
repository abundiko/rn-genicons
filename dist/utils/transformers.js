function normalizeVariableName(name, isPath = false) {
    if (isPath)
        name = name.split("/").pop().split(".")[0];
    return name.replace(/[^a-zA-Z0-9]/g, "_");
}
function buildIconsImports(files) {
    const imports = files.reduce((acc, file) => {
        const name = normalizeVariableName(file, true);
        acc[name] = file;
        return acc;
    }, {});
    return imports;
}
export const Transformers = {
    buildIconsImports,
};
//# sourceMappingURL=transformers.js.map