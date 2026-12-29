/** Ready-made levels from ACTIVITIES in the app. The colours are drawn for the website; the app shows the names. */
export type Step = readonly [name: string, colour: string];
const shades = (names: string[], from: number[], to: number[]): Step[] =>
  names.map((n, i) => [n, `rgb(${from.map((c, k) => Math.round(c + ((to[k] - c) * i) / Math.max(1, names.length - 1))).join(' ')})`]);
const count = (word: string, n: number) => Array.from({ length: n }, (_, i) => `${word} ${i + 1}`);
const three = ['Beginner', 'Intermediate', 'Advanced'];

export const karate: Step[] = [['White belt', '#ffffff'], ['Yellow belt', '#f5cf3f'], ['Orange belt', '#f08a35'], ['Green belt', '#2f9a5b'], ['Blue belt', '#2f6fb5'], ['Brown belt', '#7a4a2b'], ['Black belt', '#1c1917']];
export const taekwondo: Step[] = [['White belt', '#ffffff'], ['Yellow belt', '#f5cf3f'], ['Green belt', '#2f9a5b'], ['Blue belt', '#2f6fb5'], ['Red belt', '#c0392f'], ['Black belt', '#1c1917']];
export const swimming = shades(['Water confidence', 'Beginner strokes', 'Improver', 'Intermediate', 'Advanced'], [191, 227, 240], [24, 99, 138]);
export const music = shades(count('Grade', 8), [247, 214, 208], [158, 42, 34]);
export const abacus = shades(count('Level', 8), [251, 234, 180], [201, 143, 20]);
export const silambam = shades(count('Level', 5), [226, 214, 194], [110, 84, 52]);
export const sport = shades(three, [168, 217, 186], [14, 59, 36]);
export const arts = shades(three, [217, 208, 236], [91, 66, 143]);
