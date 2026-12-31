import spectral from 'spectral.js';

/**
 * AgroLink Spectral Pigment System
 * Uses Kubelka-Munk pigment mixing (spectral.js) instead of synthetic RGB interpolation
 * for natural agrarian color scales (risk indicators, weather bands, yield heatmaps).
 */
export const PIGMENTS = {
  botanical: '#14291E',
  moss: '#2E6B4C',
  ricePaper: '#F7F5F0',
  ochre: '#C89B3C',
  terracotta: '#B85D2B',
};

/**
 * Mix two pigments physically using Kubelka-Munk optics.
 * @param {string} hexA
 * @param {string} hexB
 * @param {number} ratio 0..1 weight of hexB
 * @returns {string} CSS hex color
 */
export function mixPigment(hexA, hexB, ratio = 0.5) {
  try {
    const a = new spectral.Color(hexA);
    const b = new spectral.Color(hexB);
    const clamped = Math.max(0, Math.min(1, ratio));
    return spectral.mix([a, 1 - clamped], [b, clamped]).toString('hex');
  } catch {
    return hexA;
  }
}

/**
 * Returns a natural pigment color for a 0..1 risk score
 * (Moss -> Paddy Ochre -> Harvest Terracotta).
 */
export function riskPigmentColor(score = 0) {
  const s = Math.max(0, Math.min(1, score));
  if (s <= 0.5) {
    return mixPigment(PIGMENTS.moss, PIGMENTS.ochre, s * 2);
  }
  return mixPigment(PIGMENTS.ochre, PIGMENTS.terracotta, (s - 0.5) * 2);
}

/**
 * Generates an N-step natural pigment palette between two colors.
 */
export function pigmentRamp(hexA, hexB, steps = 5) {
  return Array.from({ length: steps }, (_, i) =>
    mixPigment(hexA, hexB, steps === 1 ? 0 : i / (steps - 1))
  );
}
