// Tape 07: parts 3 and 4, the ring and the slow run, and the two ways to lose.
import type { TextTable } from '../../src/engine/types';

export const ring: TextTable = {
  // ---- part 3: the ring ----
  'w3.1': {
    th: 'หลังเนินมีลานกว้าง ลานที่ไม่เคยมีอยู่ตรงนี้ เส้นปูนขาวขีดคร่อมพื้นดินเหมือนเส้นชัย แต่ยังไม่มีใครข้าม',
    en: 'Behind the hill lay a wide bare field, a field that had never been there. A chalk line ran across the earth like a finish line, but nobody had crossed it.',
  },
  'w3.2': {
    th: 'สัตว์ทุกตัวที่เมื่อเช้ายืนเชียร์ ยืนล้อมเป็นวงกว้างกลางลาน จับมือกันด้วยถุงมือขาวที่เปื้อนดิน ร้องเพลงเดิมช้าลงครึ่งหนึ่ง และยิ้มค้างไว้โดยที่ปากไม่ได้ขยับตามคำร้องเลย',
    en: 'Every animal that had cheered that morning stood in a wide ring in the middle of the field, holding hands in earth-stained white gloves, singing the same song at half the speed, and smiling a fixed smile while their mouths did not move with the words at all.',
  },
  'w3.3': {
    th: 'ตรงกลางวงคือเต่า หันหลังให้กระต่าย นิ่งจนเหมือนถูกวางไว้',
    en: 'In the middle of the ring was the tortoise, its back to the hare, so still it might have been set down there.',
  },
  'w3.4': {
    th: 'พอกระต่ายเดินเข้ามาใกล้ วงก็เปิดช่องให้หนึ่งตัวพอดี ทางกลับข้างหลังเขาเป็นต้นโอ๊กต้นเดิมอีกแล้ว',
    en: 'As the hare came closer, the ring opened a gap exactly one animal wide. Behind him, the way back was the same oak again.',
  },
  'ring.tortoise': {
    th: 'เต่ายังหันหลังอยู่กลางวง กระดองขึ้นเงาวาวเหมือนเพิ่งลงสี แต่ดินรอบตัวมันดูเป็นดินจริง',
    en: 'The tortoise still has its back turned in the middle of the ring. Its shell shines as if freshly painted, but the earth around it looks like real earth.',
  },
  'ring.circle': {
    th: 'กระต่ายรู้จักทุกหน้าในวง กบ หมูป่า กระรอก นกฮูก ทุกตัวยิ้มแบบเดียวกันหมด และไม่มีตัวไหนกะพริบตา',
    en: 'The hare knows every face in the ring. The frog, the boar, the squirrel, the owl. They all smile the same smile, and not one of them blinks.',
  },
  'ring.back': {
    th: 'ข้างหลังคือต้นโอ๊ก ไม่ว่ากระต่ายจะถอยไปทางไหนก็จะเห็นต้นโอ๊ก',
    en: 'Behind him is the oak. Whichever way the hare backs off, he sees the oak.',
  },
  'rit.1': {
    th: 'กระต่ายก้าวเข้าช่องนั้น นกฮูกที่ยืนข้างช่องหันมาช้าๆ',
    en: 'The hare stepped into the gap. The owl beside it turned to him slowly.',
  },
  'rit.owl': {
    th: 'ผู้แข่งขันโปรดจับมือ',
    en: 'Runner, take hands.',
  },
  'rit.2': {
    th: 'กระต่ายจับมือนกฮูก มือในถุงมือข้างนั้นเย็นและแข็งเหมือนกิ่งไม้ พอบีบแน่น ถุงมือของกระต่ายเองก็ไถลหลุดออกจากมือไปตกที่พื้น',
    en: 'The hare took the owl\'s hand. The hand inside that glove was cold and hard as a twig, and when it squeezed, the hare\'s own glove slid off his hand and dropped to the ground.',
  },
  'rit.3': {
    th: 'เขาไม่กล้าก้มลงเก็บ ขนที่ข้อมือของนกฮูกเป็นขนจริง',
    en: 'He did not dare bend to pick it up. The feathers at the owl\'s wrist were real feathers.',
  },
  'rit.4': {
    th: 'ทั้งวงร้องเพลงต่อ แต่ร้องไม่ครบ บางบรรทัดหายไปกลางคำ บางบรรทัดสลับที่กัน แล้วทุกตัวก็หันมามองกระต่าย รอให้เขาร้องต่อ',
    en: 'The ring went on singing, but not all of it. Some lines broke off mid-word, some came in the wrong place, and then every one of them turned to the hare, waiting for him to sing the rest.',
  },
  'rit.again': {
    th: 'วงยังรออยู่ ทุกตัวหันมาทางกระต่าย ปากยิ้มค้าง',
    en: 'The ring is still waiting, every face turned to the hare, every smile fixed.',
  },
  'opt.sing': { th: 'ร้องให้ถูกบรรทัด', en: 'Sing the lines in order' },
  'opt.hum': { th: 'ฮัมตามไปเฉยๆ', en: 'Just hum along' },
  'hum.1': {
    th: 'กระต่ายฮัมเสียงในคอโดยไม่มีคำ วงหยุดรอไปอึดใจหนึ่ง แล้วก็ร้องต่อเองโดยไม่มีเขา',
    en: 'The hare hummed in his throat with no words. The ring waited a breath, then sang on without him.',
  },
  'song.done': {
    th: 'กระต่ายร้องไล่ไปตามรูปบนป้ายผ้าที่หมูป่ายังชูอยู่ ทีละบรรทัดจนครบ เสียงของเขาสั่นแต่ไม่หลุดจังหวะ วงร้องตามพร้อมกันทุกตัว',
    en: 'The hare sang through the pictures on the banner the boar still held up, one line at a time, to the end. His voice shook but kept time, and the whole ring sang with him.',
  },
  'clap.in': {
    th: 'แล้วทุกตัวก็เริ่มปรบมือ ปรบตามจังหวะเพลงที่ช้าลงทุกที นกฮูกปล่อยมือเขาเพื่อให้เขาปรบตาม',
    en: 'Then they all began to clap, in time with the song as it slowed further. The owl let go of his hand so that he could clap too.',
  },
  'opt.clap': { th: 'ปรบมือ', en: 'Clap' },
  'opt.lower': { th: 'ลดมือลง', en: 'Lower your hands' },
  'clap.1': {
    th: 'ปรบ ทุกตัวปรบพร้อมกันจนลานสะเทือน หมูป่าที่ยืนอยู่ฝั่งตรงข้ามไม่ใช่การ์ตูนแล้ว ขนหยาบแข็งเป็นแปรง งาเปื้อนดิน',
    en: 'Clap. They all clapped together until the field shook. The boar across the ring was not a cartoon any more. His bristles were coarse as a brush and his tusks were caked with earth.',
  },
  'clap.2': {
    th: 'ปรบ จังหวะยืดออกไปอีก หมูป่ายังยืนสองขาอยู่ แบบที่หมูป่าจริงยืนไม่ได้',
    en: 'Clap. The beat stretched further. The boar was still standing on two legs, the way a real boar cannot.',
  },
  'clap.3': {
    th: 'ปรบ กบกลายเป็นกบจริงตัวซีดเปียก ยืนสองขาไม่ได้แต่ก็ยังยืนอยู่ และยังปรบมืออยู่',
    en: 'Clap. The frog had become a real frog, pale and wet, unable to stand on two legs and standing on them anyway, still clapping.',
  },
  'clap.4': {
    th: 'ปรบ เสียงเพลงช้าจนแต่ละคำลากยาวกว่าลมหายใจของกระต่าย',
    en: 'Clap. The song was so slow now that each word lasted longer than one of the hare\'s breaths.',
  },
  'clap.5': {
    th: 'ปรบ ครึ่งวงเป็นสัตว์จริงไปแล้ว ถุงมือขาวหลวมโพรกบนตีนที่ไม่ใช่มือ',
    en: 'Clap. Half the ring was real animals now, the white gloves hanging loose on feet that were not hands.',
  },
  'clap.6': {
    th: 'ปรบ บรรทัดสุดท้ายมาถึง',
    en: 'Clap. The last line came.',
  },
  'miss.1': {
    th: 'มือของกระต่ายช้าไปจังหวะหนึ่ง ทุกตัวในวงหยุดยิ้มพร้อมกันแวบหนึ่ง แล้วก็ยิ้มต่อ',
    en: 'The hare\'s hands came a beat late. Every animal in the ring stopped smiling at once, for an instant, and then smiled again.',
  },
  'miss.2': {
    th: 'เขาพลาดอีกจังหวะ วงก้าวเข้ามาหาเขาหนึ่งก้าว พร้อมกันทุกตัว',
    en: 'He missed another beat. The ring took one step in towards him, all of them together.',
  },
  'clap.end': {
    th: 'เพลงจบ เสียงปรบมือเงียบลงพร้อมกันเหมือนมีคนตัดเสียงทิ้ง แล้วเต่าก็ค่อยๆ หันมา',
    en: 'The song ended. The clapping stopped all at once, as if someone had cut the sound, and the tortoise slowly turned round.',
  },
  'turn.1': {
    th: 'หน้าของเต่าเป็นหน้าจริงทั้งหน้าแล้ว หนังย่นเป็นชั้นๆ ตาดำชื้นเหมือนเพิ่งร้องไห้หรือเพิ่งขึ้นมาจากน้ำ',
    en: 'The tortoise\'s face was a real face now, all of it, the skin wrinkled in folds, the dark eyes wet as if it had been crying or had just come up out of water.',
  },
  'turn.2': {
    th: 'มันมองกระต่ายอยู่อย่างนั้น ไม่กะพริบตา',
    en: 'It looked at the hare like that, without blinking.',
  },
  'turn.3': {
    th: 'วงสัตว์ยืนนิ่งไม่มีใครร้องต่อ กระต่ายขาสั่นจนต้องเกร็งเข่าไว้',
    en: 'The ring stood silent. Nobody sang on. The hare\'s legs shook so hard he had to lock his knees.',
  },
  'glove.1': {
    th: 'ถุงมือของเขาตกอยู่บนดินตรงที่ยืนจับมือนกฮูก ขาวสะอาดอยู่ข้างเดียวในวงที่ถุงมือทุกข้างเปื้อนดิน',
    en: 'His glove lay on the earth where he had stood holding the owl\'s hand, the only clean white glove in a ring where every other one was stained with earth.',
  },
  'glove.2': {
    th: 'กระต่ายก้มลงเก็บโดยไม่ละสายตาจากวง แล้วสวมกลับเข้าไปทั้งที่มือยังสั่น',
    en: 'The hare bent and picked it up without taking his eyes off the ring, and pulled it back on though his hand was shaking.',
  },
  'ring.circle3': {
    th: 'วงสัตว์ยืนนิ่ง ตัวที่ยังเป็นการ์ตูนเหลืออยู่ไม่กี่ตัว และพวกนั้นก็ยังยิ้มอยู่',
    en: 'The ring stands still. Only a few of them are still cartoons, and those are still smiling.',
  },
  'ring.back3': {
    th: 'ทางกลับคือต้นโอ๊กต้นเดิม ทางเดียวที่เหลือคือเส้นปูนขาวที่ยังไม่มีใครข้าม',
    en: 'The way back is the same oak. The only way left is the chalk line nobody has crossed.',
  },
  'ask.1': {
    th: 'กระต่ายกลัวจนขาสั่น แต่ก็เดินเข้าไปหาเต่าทั้งที่ไม่อยากเดิน ทุกก้าววงสัตว์หันตามเขาพร้อมกัน',
    en: 'The hare was so scared his legs shook, but he walked towards the tortoise even though he did not want to. With every step the ring turned to follow him, all together.',
  },
  'ask.2': {
    th: 'เขาก้มลงจนหน้าอยู่ระดับเดียวกับหน้าเต่า แล้วพูดเบาๆ',
    en: 'He crouched until his face was level with the tortoise\'s, and spoke softly.',
  },
  'ask.hare1': {
    th: 'ไป ไปด้วยกันได้ไหม',
    en: 'Can we, can we go together?',
  },
  'ask.hare2': {
    th: 'ไม่ต้องรีบ ข้าจะวิ่งช้าๆ อยู่ข้างๆ ไม่ไปก่อนแล้ว สัญญา',
    en: 'No hurry. I\'ll run slow, right beside you. I won\'t go ahead. I promise.',
  },
  'ask.3': {
    th: 'เต่าไม่ได้ตอบ แต่เริ่มคลาน วงสัตว์แยกออกเป็นทางให้',
    en: 'The tortoise did not answer, but it began to crawl, and the ring parted to let it through.',
  },
  'ask.4': {
    th: 'แล้วทั้งวงก็ร้องบรรทัดสุดท้ายขึ้นมาพร้อมกัน ตื่นมาเส้นชัยยังรอ',
    en: 'And the whole ring sang the last line together. Wake up, and the line will wait.',
  },

  // ---- part 4: together ----
  'w4.1': {
    th: 'ไม่มีการ์ตูนเหลืออยู่แล้ว ทุ่งหญ้าตอนโพล้เพล้เป็นทุ่งจริง หญ้าสูงถึงอก กระต่ายวิ่งช้าที่สุดเท่าที่ขากระต่ายจะช้าได้ และเต่าคลานอยู่ข้างๆ ด้วยจังหวะเดิมที่ไม่เปลี่ยน',
    en: 'There was no cartoon left. The meadow at dusk was a real meadow, the grass up to his chest. The hare ran as slowly as a hare\'s legs can go, and the tortoise crawled beside him at the same pace it always had.',
  },
  'w4.2': {
    th: 'กระดองของมันมีตะไคร่ขึ้นเป็นหย่อม มีรอยแตกยาวพาดกลาง คอเหยียดออกมายาวกว่าที่คอเต่าควรจะยาวได้ และยาวขึ้นอีกนิดทุกครั้งที่กระต่ายเหลือบไปมอง',
    en: 'Its shell was patched with moss and split by a long crack down the middle. Its neck stretched out longer than a tortoise\'s neck should be able to, and a little longer every time the hare glanced at it.',
  },
  'w4.root': {
    th: 'ในกระเป๋ามีอะไรแข็งๆ กดอยู่ แครอทจากกระรอกกลายเป็นรากไม้แห้งสีน้ำตาลไปแล้ว ใบเขียวที่เคยโผล่ออกมาหงิกเป็นเส้นดำ',
    en: 'Something hard pressed in his pocket. The squirrel\'s carrot had turned into a dry brown root, the green top that used to stick out curled into black threads.',
  },
  'w4.3': {
    th: 'ทางเดิมทั้งหมดอยู่ข้างหน้า ทางลงเนิน ลำธาร แล้วก็เส้นชัยจริง',
    en: 'The whole course lay ahead again. Down the hill, the stream, and then the real finish.',
  },
  'hill.tortoise': {
    th: 'เต่าคลานไปข้างหน้า ไม่หันมามองกระต่ายเลย ทุกครั้งที่กระต่ายช้าลง มันก็ช้าลงเท่ากัน',
    en: 'The tortoise crawls on, never turning to look at the hare. Every time the hare slows, it slows by just as much.',
  },
  'hill.oak': {
    th: 'ต้นโอ๊กบนยอดเนินเป็นต้นไม้จริงสีดำทึบตัดกับฟ้า ไม่มีหน้า ไม่มีริบบิ้น',
    en: 'The oak on the hilltop is a real tree, solid black against the sky. No face. No ribbons.',
  },
  'hill.grass': {
    th: 'หญ้าสูงจนมองไม่เห็นอะไรข้างนอกทาง มีเสียงอะไรเดินแหวกหญ้าตามมาข้างๆ ทุกครั้งที่กระต่ายหยุดฟัง เสียงนั้นก็หยุดด้วย',
    en: 'The grass is too tall to see anything beyond the path. Something moves through it alongside them, and every time the hare stops to listen, it stops too.',
  },
  'hill.path': {
    th: 'ทางลงเนินเป็นร่องหญ้าแคบๆ พอให้สองตัวเดินเคียงกัน',
    en: 'The way down is a narrow trough in the grass, just wide enough for two to go side by side.',
  },
  'opt.slow': { th: 'วิ่งช้าๆ ข้างเต่า', en: 'Run slowly beside the tortoise' },
  'opt.ahead': { th: 'วิ่งนำไปก่อน', en: 'Run on ahead' },
  'hill.go': {
    th: 'กระต่ายวิ่งลงเนินช้าๆ ข้างเต่า เสียงกระดองครูดกับพื้นดังแกรกๆ อยู่ข้างเท้าเขาตลอดทาง',
    en: 'The hare ran slowly down the hill beside the tortoise, the sound of its shell scraping the ground rasping at his feet all the way.',
  },
  's4.in': {
    th: 'น้ำในลำธารนิ่งจนเหมือนกระจก ไม่มีเสียงไหลเลย สะพานไม้ที่เมื่อเช้าซ่อนอยู่ใต้ใบไม้ตอนนี้โผล่ออกมาทั้งตัว ผุจนไม้บางแผ่นหายไป',
    en: 'The water in the stream was still as a mirror, without a sound. The wooden bridge that had hidden under the leaves that morning stood out whole now, so rotten that some of its planks were gone.',
  },
  's4.tortoise': {
    th: 'เต่ารออยู่ข้างตลิ่ง รอจนกว่ากระต่ายจะพร้อมข้าม',
    en: 'The tortoise waits on the bank, waiting until the hare is ready to cross.',
  },
  'refl.1': {
    th: 'กระต่ายก้มดูน้ำ เห็นเงาของเต่าที่ยืนอยู่ริมตลิ่ง แต่เงาในน้ำไม่ใช่เต่า มันมีหูยาวตั้งขึ้นสองข้าง',
    en: 'The hare looked down into the water and saw the reflection of the tortoise on the bank. But the reflection was not a tortoise. It had two long ears standing up.',
  },
  'refl.2': {
    th: 'เขามองอยู่นาน น้ำก็ยังนิ่ง เงาก็ยังเป็นอย่างนั้น',
    en: 'He looked for a long time. The water stayed still, and the reflection stayed as it was.',
  },
  'refl.3': {
    th: 'กระต่ายไม่ได้มองหาเงาของตัวเอง',
    en: 'The hare did not look for his own reflection.',
  },
  'bridge.look': {
    th: 'สะพานไม้ผุจนเหยียบไม่ได้หลายแผ่น บนบางแผ่นมีรอยเท้ากลมๆ เปื้อนโคลน เหมือนเต่าเคยข้ามไปแล้วครั้งหนึ่ง',
    en: 'The bridge is too rotten to stand on in places. On some of the planks there are round muddy footprints, as if the tortoise had crossed it once already.',
  },
  'opt.planks': { th: 'เหยียบตามรอยเท้าเต่า', en: 'Step where the tortoise stepped' },
  'opt.wade': { th: 'ลุยน้ำข้ามไป', en: 'Wade across' },
  'planks.done': {
    th: 'กระต่ายเหยียบแผ่นที่หนึ่ง แผ่นที่สาม แผ่นที่ห้า ไม้ลั่นแต่ไม่หัก เต่าข้ามมาข้างๆ บนแผ่นเดียวกันทุกแผ่น โดยไม่มีใครพูดอะไร',
    en: 'The hare stepped on the first plank, the third, the fifth. The wood groaned but held. The tortoise crossed beside him on the very same planks, and neither of them said a word.',
  },
  'planks.over': {
    th: 'ฝั่งโน้นเป็นทุ่งโล่ง ไกลออกไปมีเสาสองต้นยืนอยู่ในแสงสุดท้าย',
    en: 'On the far side was open field, and far off two poles stood in the last of the light.',
  },
  'wade.1': {
    th: 'กระต่ายลงน้ำ น้ำเย็นจนขาชา และลึกกว่าที่เห็น เต่ารอจนเขาลงไปแล้วจึงตามลงมาข้างๆ',
    en: 'The hare went into the water. It was cold enough to numb his legs and deeper than it looked. The tortoise waited until he was in, then came down beside him.',
  },
  'wade.2': {
    th: 'น้ำนิ่งไม่แตกระลอกสักนิดตอนที่ทั้งสองตัวลุยผ่าน พอขึ้นฝั่งได้ ขนของกระต่ายก็หนักจนลู่ติดตัว',
    en: 'The water did not ripple at all as they waded through. When they climbed out, the hare\'s fur was so heavy it clung flat to him.',
  },
  'fin.in': {
    th: 'ทุ่งเส้นชัยว่างเปล่า ป้ายผ้าที่ขึงระหว่างเสาขาดเป็นริ้ว ไม่มีคนดูเหลืออยู่สักตัว เส้นปูนขาวขีดอยู่บนหญ้าตรงหน้า',
    en: 'The finish field was empty. The banner strung between the poles hung in torn strips, and there was not one spectator left. A chalk line lay across the grass in front of them.',
  },
  'fin.banner': {
    th: 'ป้ายผ้าเส้นชัยขาดเป็นริ้วยาว แต่ละริ้วห้อยนิ่ง ไม่มีลมพัดให้ไหว',
    en: 'The finish banner is torn into long strips. Each one hangs still, with no wind to move it.',
  },
  'fin.tortoise': {
    th: 'เต่ามาหยุดอยู่ข้างกระต่ายพอดี ห่างจากเส้นเท่ากัน',
    en: 'The tortoise has stopped exactly beside the hare, just as far from the line.',
  },
  'fin.1': {
    th: 'กระต่ายกับเต่ามาถึงเส้นชัยพร้อมกัน',
    en: 'The hare and the tortoise reached the finish line together.',
  },
  'opt.wait': { th: 'หยุดรอให้เต่าข้ามไปก่อน', en: 'Stop and let the tortoise cross first' },
  'opt.first': { th: 'ก้าวข้ามเส้นไปก่อน', en: 'Step over the line first' },
  'fin.2': {
    th: 'กระต่ายหยุดรอ เขาไม่ได้หันไปมอง ได้ยินแค่เสียงกระดองครูดหญ้าครั้งหนึ่ง แล้วก็เงียบ',
    en: 'The hare stopped and waited. He did not turn to look. He heard the shell scrape the grass once, and then nothing.',
  },
  'fin.3': {
    th: 'พอหันไปดูอีกที ก็เหลือแค่กระดองว่างวางอยู่บนเส้นปูนขาว ข้างในไม่มีอะไร',
    en: 'When he looked again, there was only an empty shell lying on the chalk line. There was nothing inside it.',
  },
  'fin.4': {
    th: 'กระต่ายยืนอยู่ตรงนั้นนานจนแสงสุดท้ายหมดไป',
    en: 'The hare stood there until the last of the light was gone.',
  },
  'fin.5': {
    th: 'แล้วเขาก็ข้ามเส้นไปคนเดียว',
    en: 'Then he crossed the line alone.',
  },

  // ---- the two ways to lose ----
  'ahead.1': {
    th: 'กระต่ายวิ่งนำไป วิ่งเร็วที่สุดเท่าที่เคยวิ่งมา เสียงกระดองครูดพื้นหายไปข้างหลัง หญ้าแหวกเป็นทางให้ แล้วต้นโอ๊กก็โผล่ขึ้นมาข้างหน้าอีกครั้ง',
    en: 'The hare ran on ahead, faster than he had ever run. The scrape of the shell fell away behind him, the grass parted for him, and the oak rose up ahead of him once again.',
  },
  'ahead.2': {
    th: 'ใต้ต้นมีกระต่ายตัวหนึ่งนอนหลับ เอาหมวกฟางปิดหน้า นาฬิกาพกแขวนอยู่ที่กิ่ง แดดยังเป็นแดดตอนสาย',
    en: 'Under it a hare lay asleep with a straw hat over his face and a pocket watch hanging from the branch. The sun was still a late-morning sun.',
  },
  'ahead.3': {
    th: 'และเพลงสดใสก็เริ่มเล่นจากทุ่งข้างล่างอีกรอบ กบเป่าแตรท่อนแรก',
    en: 'And the bright song began again in the meadow below, the frog blowing the first bars on his trumpet.',
  },
  'stop.1': {
    th: 'มือของกระต่ายหยุดกลางเพลง ทั้งวงหยุดตาม ทุกตัวหันมาทางเขาพร้อมกัน',
    en: 'The hare\'s hands stopped in the middle of the song. The whole ring stopped with him, and every one of them turned to him at once.',
  },
  'stop.2': {
    th: 'วงหดเข้ามาทีละก้าวจนถุงมือขาวเปื้อนดินบังฟ้าจนมืด แล้วเสียงปรบมือก็เริ่มใหม่จากที่ไหนสักแห่งเหนือหัว',
    en: 'The ring closed in one step at a time until the earth-stained white gloves blotted out the sky. Then the clapping started again, somewhere above his head.',
  },
};
