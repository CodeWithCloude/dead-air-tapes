// Tape 06: every line, { en, th }. Split by job; this file only joins the parts.
import type { TextTable } from '../../src/engine/types';
import { rooms } from './text-rooms';
import { nights } from './text-nights';
import { report } from './text-report';

export const text: TextTable = { ...rooms, ...nights, ...report };
