import {
  ColorBaseDark100,
  ColorBaseLight100,
} from "@codigo-obsidiana/design-tokens/ixiptla";

/** data-theme values; they match the DaisyUI theme names from @codigo-obsidiana/themes. */
export const THEME_LIGHT = "ixiptla";
export const THEME_DARK = "ixiptla-dark";

/**
 * Converts a CSS `oklch(L% C H)` string to `#rrggbb`. `<meta name="theme-color">`
 * and `msapplication-TileColor` need a plain sRGB color in every browser, and the
 * token package ships OKLCH only.
 */
export function oklchToHex(value: string): string {
  const match = value.match(/oklch\(\s*([\d.]+)%\s+([\d.]+)\s+([\d.]+)/);
  if (!match) throw new Error(`Not an oklch() color: ${value}`);
  const l = Number(match[1]) / 100;
  const c = Number(match[2]);
  const h = (Number(match[3]) * Math.PI) / 180;
  const a = c * Math.cos(h);
  const b = c * Math.sin(h);

  const l_ = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m_ = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s_ = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;

  const linear = [
    4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
    -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
    -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
  ];

  return (
    "#" +
    linear
      .map((v) => {
        const srgb = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
        const byte = Math.round(Math.min(1, Math.max(0, srgb)) * 255);
        return byte.toString(16).padStart(2, "0");
      })
      .join("")
  );
}

/** Page background per theme, as hex, for browser UI colors. */
export const THEME_COLORS: Record<string, string> = {
  [THEME_LIGHT]: oklchToHex(ColorBaseLight100),
  [THEME_DARK]: oklchToHex(ColorBaseDark100),
};
