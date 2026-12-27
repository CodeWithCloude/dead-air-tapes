// The shelf: every folder under /games that exports a game is picked up here.
import type { Game } from './engine/types';
import { t } from './i18n';

const modules = import.meta.glob<{ default: Game }>('../games/*/game.ts', { eager: true });
const assets = import.meta.glob<string>('../games/*/assets/*', { eager: true, query: '?url', import: 'default' });

export const games: Game[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.tapeNo - b.tapeNo);

/** What is printed on the box: "Tape 09", or "Extra 01" for a tape of the Mirror World shelf. */
export const tapeLabel = (g: Game): string => t(g.extra ? 'card.extra' : 'card.tape', { n: String(g.extra ?? g.tapeNo).padStart(2, '0') });

export const findGame = (id: string) => games.find((g) => g.id === id);

export function asset(game: Game, file: string): string {
  const url = assets[`../games/${game.id}/assets/${file}`];
  if (!url) throw new Error(`Missing asset ${game.id}/assets/${file}`);
  return url;
}
