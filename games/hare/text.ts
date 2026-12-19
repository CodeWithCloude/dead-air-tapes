// Tape 07: every line, { en, th }. Split by job; this file only joins the parts.
import type { TextTable } from '../../src/engine/types';
import { box } from './text-box';
import { race } from './text-race';
import { ring } from './text-ring';

export const text: TextTable = { ...box, ...race, ...ring };
