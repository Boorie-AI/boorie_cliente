const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/**
 * El grado de IMM en números romanos, redondeado al entero más cercano.
 *
 * Solo formato: la conversión entre IMM y PGV la hace el motor en Python
 * (Worden et al. 2012), y no se repite aquí para que no haya dos versiones.
 */
export function aRomano(mmi: number): string {
  const grado = Math.min(12, Math.max(1, Math.round(mmi)));
  return ROMANOS[grado - 1];
}

/**
 * Las marcas de un eje en IMM: el romano en el punto más cercano a cada grado
 * entero, null en los demás.
 *
 * El eje tiene decenas de puntos con IMM decimal; rotularlos todos tapa la
 * escala, y rotular por redondeo repetiría «VII» en cada punto entre 6,5 y 7,5.
 * Solo se marca un grado si cae dentro del tramo cubierto, para no anunciar en
 * el borde un grado al que la curva no llega.
 */
export function marcasRomanas(valores: (number | null)[]): (string | null)[] {
  const marcas: (string | null)[] = valores.map(() => null);
  const validos = valores
    .map((v, i) => ({ v, i }))
    .filter((p): p is { v: number; i: number } => typeof p.v === 'number' && Number.isFinite(p.v));
  if (validos.length === 0) return marcas;
  const min = Math.min(...validos.map(p => p.v));
  const max = Math.max(...validos.map(p => p.v));
  // Holgura para que un 9,9999999 que sale de la rejilla en Python cuente como X.
  const holgura = 1e-6;
  for (let grado = Math.max(1, Math.ceil(min - holgura)); grado <= Math.min(12, Math.floor(max + holgura)); grado++) {
    const cercano = validos.reduce((a, b) => (Math.abs(b.v - grado) < Math.abs(a.v - grado) ? b : a));
    // Con una rejilla gruesa el punto más cercano puede estar a más de medio
    // grado: rotularlo pondría el romano sobre otro grado.
    if (Math.abs(cercano.v - grado) <= 0.5) marcas[cercano.i] = aRomano(grado);
  }
  return marcas;
}
