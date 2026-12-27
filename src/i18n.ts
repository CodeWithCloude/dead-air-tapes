// Site and player interface text. Story text lives in each game's own table.
import type { Game, Lang, Row, TextTable } from './engine/types';
import { prefs, setPref } from './prefs';

export const ui = {
  'site.name': { en: 'Dead Air Tapes', th: 'Dead Air Tapes' },
  'site.lede': {
    en: 'Short horror stories on tape. Each one plays in a single sitting and can end in several ways.',
    th: 'เรื่องสั้นสยองขวัญในม้วนเทป แต่ละม้วนเล่นจบในรอบเดียว และจบได้หลายแบบ',
  },
  'site.shelf': { en: 'On the shelf', th: 'บนชั้นวาง' },
  'site.extra': { en: 'Mirror World', th: 'Mirror World' },
  'site.extra.line': { en: 'One world, in the order it happened', th: 'จักรวาลเดียวกัน เรียงตามเวลาที่เกิด' },
  'site.count': { en: '{n} tape(s) in', th: 'มีเทป {n} ม้วน' },
  'site.foot': {
    en: 'Best with headphones, in a dark room. Progress is kept in this browser only.',
    th: 'แนะนำให้ใส่หูฟังและเล่นในห้องมืด ความคืบหน้าเก็บไว้ในเบราว์เซอร์นี้เท่านั้น',
  },
  'site.lang': { en: 'Language', th: 'ภาษา' },
  'card.extra': { en: 'Extra {n}', th: 'Extra {n}' },
  'card.tape': { en: 'Tape {n}', th: 'ม้วนที่ {n}' },
  'card.minutes': { en: 'about {n} min', th: 'ราว {n} นาที' },
  'card.endings': { en: 'Endings {found}/{total}', th: 'ฉากจบ {found}/{total}' },
  'card.open': { en: 'Read the back of the box', th: 'อ่านหลังกล่อง' },
  'card.resume': { en: 'Paused', th: 'ค้างอยู่' },
  'brief.back': { en: 'Back to the shelf', th: 'กลับไปที่ชั้นวาง' },
  'brief.synopsis': { en: 'Synopsis', th: 'เรื่องย่อ' },
  'brief.howto': { en: 'How it plays', th: 'วิธีเล่น' },
  'brief.how1': {
    en: 'Click things in the room to look, take, and use what you carry.',
    th: 'คลิกสิ่งของในห้องเพื่อสำรวจ เก็บ และใช้ของที่ถืออยู่',
  },
  'brief.how2': {
    en: 'The clock in the corner runs while you explore. When it runs out, the night is over.',
    th: 'นาฬิกาที่มุมจอเดินตลอดเวลาที่สำรวจ เมื่อเวลาหมด คืนนั้นก็จบลง',
  },
  'brief.how2free': {
    en: 'There is no time limit. Look around for as long as you like.',
    th: 'ไม่มีการจับเวลา จะเดินดูนานแค่ไหนก็ได้',
  },
  'brief.how3': {
    en: 'How the tape ends depends on the puzzles you solve and the things you find.',
    th: 'ฉากจบขึ้นอยู่กับปริศนาที่ไขได้และของที่หาเจอ',
  },
  'brief.facts': { en: 'On this tape', th: 'ในม้วนนี้' },
  'brief.length': { en: 'Length', th: 'ความยาว' },
  'brief.items': { en: 'Things to find', th: 'ของที่ต้องหา' },
  'brief.puzzles': { en: 'Puzzles', th: 'ปริศนา' },
  'brief.notes': { en: 'Content', th: 'เนื้อหา' },
  'brief.endings': { en: 'Endings found', th: 'ฉากจบที่พบแล้ว' },
  'brief.locked': { en: 'Not seen yet', th: 'ยังไม่เคยเห็น' },
  'brief.start': { en: 'Insert tape', th: 'ใส่เทป' },
  'brief.continue': { en: 'Continue from {time}', th: 'เล่นต่อจาก {time}' },
  'brief.resume': { en: 'Continue', th: 'เล่นต่อ' },
  'brief.restart': { en: 'Start over', th: 'เริ่มใหม่' },
  'brief.missing': { en: 'That tape is not on the shelf.', th: 'ไม่มีเทปม้วนนั้นบนชั้นวาง' },
  'end.good': { en: 'Good ending', th: 'จบแบบดี' },
  'end.normal': { en: 'Normal ending', th: 'จบแบบปกติ' },
  'end.bad': { en: 'Bad ending', th: 'จบแบบเลวร้าย' },
  'end.gameover': { en: 'Game over', th: 'เกมโอเวอร์' },
  'end.tally': {
    en: 'Found {found}/{items} · Solved {solved}/{puzzles} · Stopped at {time}',
    th: 'เจอของ {found}/{items} · ไขปริศนา {solved}/{puzzles} · หยุดที่ {time}',
  },
  'end.tallyFree': { en: 'Found {found}/{items} · Solved {solved}/{puzzles}', th: 'เจอของ {found}/{items} · ไขปริศนา {solved}/{puzzles}' },
  'end.retry': { en: 'Before that door', th: 'กลับไปก่อนประตูเปิด' },
  'end.again': { en: 'Rewind', th: 'กรอเทป' },
  'end.eject': { en: 'Eject', th: 'เอาเทปออก' },
  'play.menu': { en: 'Pause', th: 'หยุดชั่วคราว' },
  'play.log': { en: 'Log', th: 'ย้อนอ่าน' },
  'play.auto': { en: 'Auto', th: 'อัตโนมัติ' },
  'play.skip': { en: 'Skip read', th: 'ข้ามที่อ่านแล้ว' },
  'play.night': { en: 'Night {n}', th: 'คืนที่ {n}' },
  'play.next': { en: 'Continue', th: 'ต่อไป' },
  'play.goto': { en: 'Go to {name}', th: 'ไปที่{name}' },
  'play.took': { en: 'Took: {name}', th: 'ได้รับ: {name}' },
  'play.tray': { en: 'Carried', th: 'ของที่ถืออยู่' },
  'play.empty': { en: 'Nothing yet.', th: 'ยังไม่มีอะไร' },
  'play.paused': { en: 'Paused', th: 'หยุดชั่วคราว' },
  'play.resume': { en: 'Resume', th: 'เล่นต่อ' },
  'play.textSpeed': { en: 'Text speed', th: 'ความเร็วตัวอักษร' },
  'play.slow': { en: 'Slow', th: 'ช้า' },
  'play.fast': { en: 'Fast', th: 'เร็ว' },
  'play.instant': { en: 'Instant', th: 'ทันที' },
  'play.sound': { en: 'Sound', th: 'เสียง' },
  'play.on': { en: 'On', th: 'เปิด' },
  'play.off': { en: 'Off', th: 'ปิด' },
  'play.restart': { en: 'Rewind to the start', th: 'กรอกลับไปต้นม้วน' },
  'play.quit': { en: 'Eject and keep my place', th: 'เอาเทปออกและจำตำแหน่งไว้' },
  'play.logEmpty': { en: 'Nothing has been said yet.', th: 'ยังไม่มีข้อความ' },
  'play.close': { en: 'Close', th: 'ปิด' },
  'puzzle.enter': { en: 'Enter', th: 'ยืนยัน' },
  'puzzle.clear': { en: 'Delete', th: 'ลบ' },
  'puzzle.leave': { en: 'Step away', th: 'ถอยออกมา' },
  'puzzle.piece': { en: 'Piece {n}, in place {slot}', th: 'ชิ้นที่ {n} อยู่ช่องที่ {slot}' },
  'puzzle.swap': { en: 'Pick two pieces to swap them.', th: 'เลือกสองชิ้นเพื่อสลับที่กัน' },
  'puzzle.up': { en: 'Move up', th: 'เลื่อนขึ้น' },
  'puzzle.down': { en: 'Move down', th: 'เลื่อนลง' },
  'puzzle.wrong': { en: 'That is not it. Try again.', th: 'ไม่ใช่ ลองใหม่อีกที' },
  'puzzle.kept': { en: 'The digits that were right stay where they are.', th: 'ตัวเลขที่ถูกแล้วค้างไว้ให้ตรงที่เดิม' },
  'puzzle.gave': { en: 'One more digit is filled in for you.', th: 'เติมให้อีกหนึ่งตัวแล้ว' },
  'puzzle.keptCards': { en: 'The cards already in the right place are locked.', th: 'การ์ดที่อยู่ถูกที่แล้วล็อกไว้ให้' },
  'puzzle.gaveCard': { en: 'One more card is put in its place for you.', th: 'วางให้อีกหนึ่งใบแล้ว' },
  'end.only': { en: 'The end of the tape', th: 'จบม้วน' },
  'brief.how1look': { en: 'Click things in the picture to look, and pick a way to go.', th: 'คลิกสิ่งที่อยู่ในภาพเพื่อดู แล้วเลือกทางที่จะไป' },
  'brief.how2quiet': { en: 'There is no clock. Some moments ask you to keep time with somebody else.', th: 'ไม่มีนาฬิกา แต่บางช่วงต้องทำจังหวะให้ตรงกับอีกฝ่าย' },
  'brief.how2story': { en: 'There is no clock: the story sets the pace. Some moments are small games against a short bar.', th: 'ไม่มีนาฬิกา เรื่องเล่าเป็นตัวกำหนดจังหวะ บางช่วงเป็นมินิเกมที่มีเวลาสั้นๆ' },
  'brief.how3one': { en: 'The tape has one ending. A wrong move stops it early, and you can go back.', th: 'ม้วนนี้มีตอนจบเดียว ถ้าก้าวผิดเทปจะหยุดกลางคัน แล้วย้อนกลับไปเล่นใหม่ได้' },
  'clap.listen': { en: 'Listen', th: 'ฟังจังหวะ' },
  'clap.turn': { en: 'Your turn', th: 'ตาคุณ' },
  'clap.btn': { en: 'Clap', th: 'ปรบมือ' },
  'clap.again': { en: 'Hear it again', th: 'ฟังอีกรอบ' },
  'clap.round': { en: 'Round {n} of {total}', th: 'รอบที่ {n} จาก {total}' },
  'clap.miss': { en: 'Out of time with them. Listen again.', th: 'จังหวะไม่ตรงกับเขา ฟังใหม่อีกที' },
  'clap.last': { en: 'Every head turned a little. One more miss and they will stop.', th: 'ทุกหัวหันมานิดหนึ่ง พลาดอีกครั้งเดียวเขาจะหยุด' },
  'tune.dial': { en: 'Radio dial', th: 'ปุ่มหมุนหาคลื่น' },
  'tune.listen': { en: 'Listen', th: 'ฟัง' },
  'tune.higher': { en: 'The voice is further up the dial.', th: 'เสียงอยู่สูงกว่านี้บนหน้าปัด' },
  'tune.lower': { en: 'The voice is further down the dial.', th: 'เสียงอยู่ต่ำกว่านี้บนหน้าปัด' },
  'hold.btn': { en: 'Hold your breath (keep it pressed)', th: 'กลั้นหายใจ (กดค้างไว้)' },
  'pose.short': { en: 'That was too short.', th: 'สั้นไป' },
  'pose.early': { en: 'That was too soon.', th: 'เร็วไป' },
  'pose.late': { en: 'That was too late.', th: 'ช้าไป' },
  'pose.long': { en: 'That was too long.', th: 'นานไป' },
  'hold.let': { en: 'A breath got out. Something stopped on the other side. Hold it again.', th: 'ลมหายใจหลุดออกไป อะไรบางอย่างอีกฝั่งหยุดนิ่ง กลั้นไว้ใหม่' },
  'desk.leave': { en: 'Get up', th: 'ลุกจากเก้าอี้' },
  'desk.back': { en: 'Back', th: 'กลับ' },
  'desk.close': { en: 'Close window', th: 'ปิดหน้าต่าง' },
  'desk.typing': { en: '{name} is typing…', th: '{name} กำลังพิมพ์…' },
  'spot.count': { en: '{n} of {total} found', th: 'เจอแล้ว {n} จาก {total}' },
  'spot.miss': { en: 'That is the same in both.', th: 'ตรงนั้นเหมือนกันทั้งสองภาพ' },
  'spot.hint': { en: 'That is the same in both. Look inside the dashed ring.', th: 'ตรงนั้นเหมือนกันทั้งสองภาพ ลองดูในวงเส้นประ' },
  'spot.again': { en: 'You have found that one already.', th: 'ตรงนี้เจอไปแล้ว' },
  'spot.done': { en: 'Lower the camera', th: 'ลดกล้องลง' },
  'spot.keys': { en: 'Arrow keys move the cross, Enter marks.', th: 'ปุ่มลูกศรเลื่อนกากบาท Enter เลือกจุด' },
  'scope.keys': { en: 'Drag, or use the arrow keys. Keep a thing in the middle to look at it.', th: 'ลากหรือกดปุ่มลูกศรเพื่อเลื่อน ค้างสิ่งที่อยากดูไว้ตรงกลาง' },
  'scope.turnleft': { en: 'Turn left', th: 'หันไปทางซ้าย' },
  'scope.turnright': { en: 'Turn right', th: 'หันไปทางขวา' },
  'scope.left': { en: 'There is still something further left.', th: 'ยังมีอีกอย่างอยู่ทางซ้าย' },
  'scope.right': { en: 'There is still something further right.', th: 'ยังมีอีกอย่างอยู่ทางขวา' },
  'scope.up': { en: 'There is still something higher up.', th: 'ยังมีอีกอย่างอยู่สูงขึ้นไป' },
  'scope.down': { en: 'There is still something lower down.', th: 'ยังมีอีกอย่างอยู่ต่ำลงมา' },
  'scope.done': { en: 'Leave the telescope', th: 'ละจากกล้อง' },
  'sweep.keys': { en: 'Drag to the right, hold the button, or use the arrow keys.', th: 'ลากไปทางขวา กดปุ่มค้าง หรือใช้ปุ่มลูกศร' },
  'care.miss': { en: 'Not that. Try again.', th: 'ไม่ใช่อย่างนั้น ลองใหม่' },
  'care.last': { en: 'It is getting worse. One more mistake is too many.', th: 'อาการแย่ลง พลาดอีกครั้งเดียวก็เกินไปแล้ว' },
  'walk.btn': { en: 'Step', th: 'ก้าว' },
  'walk.how': { en: 'Take a step only after Samuel takes one.', th: 'ก้าวตามหลังจากที่แซมเมิลก้าวแล้วเท่านั้น' },
  'walk.him': { en: 'Samuel {n}', th: 'แซมเมิล {n}' },
  'walk.you': { en: 'You {n}', th: 'คุณ {n}' },
  'walk.ahead': { en: 'You were about to pass him. You stopped with your foot in the air.', th: 'คุณเกือบจะแซงเขาแล้ว เลยชะงักเท้าค้างไว้กลางอากาศ' },
  'qte.tap': { en: 'Press when the mark is inside the band.', th: 'กดตอนที่ขีดวิ่งเข้ามาอยู่ในแถบ' },
  'qte.tap.btn': { en: 'Now', th: 'ตอนนี้' },
  'qte.hold': { en: 'Press and hold. Do not let go until the bar is full.', th: 'กดค้างไว้ อย่าปล่อยจนกว่าแถบจะเต็ม' },
  'qte.hold.btn': { en: 'Hold', th: 'กดค้าง' },
  'qte.mash': { en: 'Press again and again until the bar is full.', th: 'กดรัวๆ จนกว่าแถบจะเต็ม' },
  'qte.mash.btn': { en: 'Press', th: 'กด' },
  'qte.left': { en: 'Misses left: {n}', th: 'พลาดได้อีก {n}' },
  'qte.speed': { en: 'Quick-time events', th: 'จังหวะกดปุ่ม' },
  'qte.normal': { en: 'Normal', th: 'ปกติ' },
  'qte.slow': { en: 'Slower', th: 'ช้าลง' },
  'end.skipTape': { en: 'Skip the tape', th: 'ข้ามเทป' },
  'level.easy': { en: 'Easy', th: 'ง่าย' },
  'level.normal': { en: 'Normal', th: 'ปกติ' },
  'level.story': { en: 'Story', th: 'เนื้อเรื่อง' },
  'brief.level': { en: 'Difficulty', th: 'ระดับ' },
  'brief.how2timed': {
    en: 'There is no clock, but some choices must be made before the bar under them runs out. "Slower" in the pause menu gives you more time.',
    th: 'ไม่มีนาฬิกา แต่บางตัวเลือกต้องเลือกก่อนแถบเวลาใต้ตัวเลือกจะหมด ถ้าอยากได้เวลามากขึ้นให้เลือก "ช้าลง" ในเมนูหยุดเกม',
  },
  'brief.how2days': {
    en: 'Nothing is timed, but a day only ends once its repair is done. The more you search the house, the greater the risk; when a warning comes up on screen, leave that room.',
    th: 'ไม่มีการจับเวลา แต่วันจะจบได้ก็ต่อเมื่อซ่อมบ้านเสร็จ ยิ่งค้นบ้านมากก็ยิ่งเสี่ยง เมื่อมีคำเตือนขึ้นบนจอให้ออกจากห้องนั้น',
  },
} satisfies TextTable;

export type UiKey = keyof typeof ui;
type Params = Record<string, string | number>;

export const lang = (): Lang => prefs.lang;

function fill(row: Row | undefined, key: string, params?: Params): string {
  if (!row) return `[${key}]`;
  const text = row[prefs.lang] || row.en;
  return params ? text.replace(/\{(\w+)\}/g, (_, k: string) => String(params[k] ?? `{${k}}`)) : text;
}

/** Interface text. */
export const t = (key: UiKey, params?: Params) => fill(ui[key], key, params);

/** Story text from a game's own table. */
export const gt = (game: Game, key: string, params?: Params) => fill(game.text[key], key, params);

const listeners = new Set<() => void>();
export function onLang(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setLang(next: Lang) {
  if (next === prefs.lang) return;
  setPref('lang', next);
  document.documentElement.lang = next;
  listeners.forEach((fn) => fn());
}
