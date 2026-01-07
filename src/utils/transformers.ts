function normalizeVariableName(name: string, isPath = false) {
  if (isPath) name = name.split("/").pop()!.split(".")[0]!;
  return name.replace(/[^a-zA-Z0-9]/g, "_");
}

function buildIconsImports(files: string[]): Record<string, string> {
  const imports = files.reduce((acc, file) => {
    const name = normalizeVariableName(file, true);
    acc[name] = file;
    return acc;
  }, {} as Record<string, string>);
  return imports;
}

export const Transformers = {
  buildIconsImports,
};
