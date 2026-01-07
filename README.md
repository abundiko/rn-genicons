# @abundiko/rn-genicons

Generate thin, high-performance icon components for React Native from SVG files. Supports standard StyleSheet, NativeWind v2 (v4, v5 [BETA]), and Uniwind.

## Features

- 🚀 **High Performance**: Generates a single file with optimized icon components.
- 🎨 **Style Support**: Seamless integration with NativeWind, UniWind, and standard React Native StyleSheet.
- 📦 **TS/JS Support**: Automatically generates `.tsx`, `.jsx`, or `.js` files with appropriate types.
- 🛠️ **Configurable**: Setup via CLI, `package.json`, or `.rc` file.
- 🌈 **Customizable**: Optional SVG size reset and color neutralization.

## Installation

```bash
npm install @abundiko/rn-genicons --dev
```

or

```bash
bun add @abundiko/rn-genicons -d
```

## Configuration

You can configure `rn-genicons` using multiple methods. We recommend using `package.json` for persistent configuration.

### Parameters

| Option                   | CLI Flag                     | Description                                                                                                   | Default         |
| ------------------------ | ---------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------- |
| `in`                     | `-i, --in`                   | **Required**. Path to the folder containing your `.svg` icons.                                                | -               |
| `out`                    | `-o, --out`                  | **Required**. Path to the generated output file (must end in `.js`, `.jsx`, or `.tsx`).                       | -               |
| `style`                  | `-s, --style`                | **Required**. Styling system to use: `stylesheet`, `uniwind`, `nativewindv2`, `nativewindv4`, `nativewindv5`. | -               |
| `name`                   | `-n, --name`                 | The name of the exported object containing all icons.                                                         | `Icons`         |
| `alias`                  | `-a, --alias`                | An alias to use for SVG imports (useful if your SVGs are in a different module).                              | (Auto-relative) |
| `svgFullSize`            | `--svg-full-size`            | If `true`, resets width and height of SVGs to `100%`.                                                         | `false`         |
| `unsafeNeutralizeColors` | `--unsafe-neutralize-colors` | If `true`, replaces all hex colors with `currentColor`.                                                       | `false`         |

---

### Method 1: package.json (Recommended)

Add a `rn-genicons` key to your `package.json`:

```json
{
  "name": "your-app",
  "scripts": {
    "icons": "rn-genicons"
  },
  "rn-genicons": {
    "in": "./assets/icons",
    "out": "./src/components/Icons.tsx",
    "style": "nativewindv4",
    "svgFullSize": true
  }
}
```

Then run:

```bash
npm run icons
```

### Method 2: CLI Arguments

```bash
npx rn-genicons -i ./icons -o ./src/Icons.tsx -s nativewindv5 --svg-full-size true
```

### Method 3: .rn-geniconsrc File

Create a `.rn-geniconsrc` (JSON or YAML) in your project root:

```json
{
  "in": "./assets/svgs",
  "out": "./src/generated/icons.js",
  "style": "stylesheet"
}
```

## Usage in App

Once generated, use your icons easily:

```tsx
import { Icons } from "./src/components/Icons";

function App() {
  return (
    <Icons.Home
      className="text-blue-500 w-10 h-10" // Works if style is nativewind or uniwind
      style={{ marginTop: 10 }}
    />
  );
}
```

## License

[MIT](LICENSE)
