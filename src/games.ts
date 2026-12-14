// The shelf: every folder under /games that exports a game is picked up here.
import type { Game } from './engine/types';

const modules = import.meta.glob<{ default: Game }>('../games/*/game.ts', { eager: true });
const assets = import.meta.glob<string>('../games/*/assets/*', { eager: true, query: '?url', import: 'default' });

export const games: Game[] = Object.values(modules)
  .map((m) => m.default)
  .sort((a, b) => a.tapeNo - b.tapeNo);

export const findGame = (id: string) => games.find((g) => g.id === id);

export function asset(game: Game, file: string): string {
  const url = assets[`../games/${game.id}/assets/${file}`];
  if (!url) throw new Error(`Missing asset ${game.id}/assets/${file}`);
  return url;
}

/** Shelf slots shown after the real tapes, so the shelf reads as a collection in progress. */
export const BLANK_SLOTS = 2;
