import * as fs from "fs/promises";
import * as path from "path";

/**
 * Neutralizes SVG colors by replacing hex color codes in fill and stroke attributes
 * with `currentColor`. This allows the SVG to inherit colors from its parent.
 */
async function neutralizeSvgColors(filePath: string): Promise<void> {
  try {
    const absolutePath = path.resolve(filePath);
    const content = await fs.readFile(absolutePath, "utf8");

    // Replace hex colors in attributes: fill="#000" or stroke="#123456"
    // Also handles styles filled: #000 or stroke: #abc
    let modified = content.replace(
      /(fill|stroke)([:=]["']?)\s*(#[0-9a-fA-F]{3,6})(\s*["']?)/gi,
      (match, attr, separator, color, end) => {
        return `${attr}${separator}currentColor${end}`;
      }
    );

    if (content !== modified) {
      await fs.writeFile(absolutePath, modified, "utf8");
      console.log(`[Modifiers] Neutralized colors in ${filePath}`);
    }
  } catch (error) {
    console.error(
      `[Modifiers] Failed to neutralize colors in ${filePath}:`,
      error
    );
    throw error;
  }
}

/**
 * Resets SVG dimensions to 100% by modifying width and height attributes
 * in the root <svg> tag.
 */
async function resetSvgSize(filePath: string): Promise<void> {
  try {
    const absolutePath = path.resolve(filePath);
    const content = await fs.readFile(absolutePath, "utf8");

    // Regex to find the <svg ... > tag
    const svgTagRegex = /<svg([^>]*)>/i;
    const match = content.match(svgTagRegex);

    if (!match) return;

    let attributes = match[1] || "";

    // Replace or add width and height attributes within the tag
    const widthRegex = /(?:\s|^)width=["'][^"']*["']/i;
    const heightRegex = /(?:\s|^)height=["'][^"']*["']/i;

    const hasWidth = widthRegex.test(attributes);
    const hasHeight = heightRegex.test(attributes);

    if (hasWidth) {
      attributes = attributes.replace(widthRegex, (match) => {
        return match.startsWith(" ") ? ' width="100%"' : 'width="100%"';
      });
    } else {
      attributes += ' width="100%"';
    }

    if (hasHeight) {
      attributes = attributes.replace(heightRegex, (match) => {
        return match.startsWith(" ") ? ' height="100%"' : 'height="100%"';
      });
    } else {
      attributes += ' height="100%"';
    }

    const modified = content.replace(svgTagRegex, `<svg${attributes}>`);

    if (content !== modified) {
      await fs.writeFile(absolutePath, modified, "utf8");
      console.log(`[Modifiers] Reset size in ${filePath}`);
    }
  } catch (error) {
    console.error(`[Modifiers] Failed to reset size in ${filePath}:`, error);
    throw error;
  }
}

export const Modifiers = {
  neutralizeSvgColors,
  resetSvgSize,
};
