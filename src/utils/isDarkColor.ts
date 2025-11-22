// utils/isDarkColor.ts
export function isDarkColor(hex: string) {
  if (!hex || hex.length !== 7 || !hex.startsWith("#")) return false;

  const r = parseInt(hex.substring(1, 3), 16);
  const g = parseInt(hex.substring(3, 5), 16);
  const b = parseInt(hex.substring(5, 7), 16);

  // Cálculo de luminância
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance < 0.5; // true se for escura
}
