// Tape 07 text. Thai is written first; English sits beside it in the same row. The plan is in CLAUDE.md.
import type { TextTable } from '../../src/engine/types';

export const text: TextTable = {
  title: { th: 'กระต่ายกับเต่า', en: 'The Hare and the Tortoise' },
  tagline: { th: 'นิทานเรื่องเดิม วันที่กระต่ายเผลอหลับ', en: 'The old story, the day the hare dozed off.' },
  synopsis: {
    th: 'ทั้งป่าออกมาดูฮ็อปปี้กระต่ายวิ่งแข่งกับแซมเมิลเต่า ฮ็อปปี้นำไปไกลจนมองย้อนกลับไปแทบไม่เห็นใคร เลยคิดว่างีบใต้ต้นโอ๊กสักหน่อยคงไม่เป็นไร',
    en: 'The whole wood has turned out to watch Hoppy the hare race Samuel the tortoise. Hoppy is so far ahead that there is hardly anyone to see behind him, and a short nap under the oak can do no harm.',
  },
  notes: { th: 'ร่างกายผิดรูป ใบหน้าบิดเบี้ยว เสียงดังกะทันหัน ความมืด', en: 'Distorted bodies and faces, sudden loud sounds, darkness.' },
  retry: { th: 'ย้อนกลับไปอีกนิด', en: 'Back a little' },

  'who.hoppy': { th: 'ฮ็อปปี้', en: 'Hoppy' },
  'who.sam': { th: 'แซมเมิล', en: 'Samuel' },

  'scene.oak': { th: 'ใต้ต้นโอ๊ก', en: 'Under the oak' },
  'scene.fork1': { th: 'ทางแยกแรก', en: 'The first fork' },
  'scene.fork2': { th: 'ทางแยกที่สอง', en: 'The second fork' },
  'scene.fork3': { th: 'ทางแยกที่สาม', en: 'The third fork' },
  'scene.ring': { th: 'ลานกลางป่า', en: 'The clearing' },
  'scene.path': { th: 'ทางหญ้าสูง', en: 'The path through the tall grass' },

  'hs.map': { th: 'แผนที่สนามแข่ง', en: 'The race map' },
  'hs.hollow': { th: 'รอยหญ้าที่นอนหลับ', en: 'The flattened grass' },
  'hs.onward': { th: 'ทางที่ทอดออกไป', en: 'The path onward' },
  'hs.bridge': { th: 'ทางข้ามสะพาน', en: 'The bridge' },
  'hs.shrooms': { th: 'ดงเห็ด', en: 'The mushrooms' },
  'hs.log': { th: 'ทางลอดขอนไม้', en: 'The hollow log' },
  'hs.hill': { th: 'เนินธงแดง', en: 'The hill with the red flag' },
  'hs.well': { th: 'บ่อน้ำ', en: 'The well' },
  'hs.mill': { th: 'กังหันลม', en: 'The windmill' },
  'hs.circle': { th: 'ปรบมือไปกับเขา', en: 'Clap with them' },
  'hs.sam': { th: 'แซมเมิล', en: 'Samuel' },
  'hs.gap': { th: 'ช่องว่างในวง', en: 'The gap in the ring' },
  'hs.walk': { th: 'เดินต่อ', en: 'Walk on' },

  // ---- the race, told like a storybook ----
  'r.1': {
    th: 'เช้าวันนั้นแดดดีมาก ทั้งป่าเลยพากันออกมายืนเรียงข้างเส้นเริ่ม กบ หมูป่า นกฮูก กระรอก แม้แต่ต้นไม้สองต้นตรงหัวมุมก็ยังปรบมือกับเขาด้วย',
    en: 'It was a very fine morning, so the whole wood came out to line up beside the start: the frog, the boar, the owl, the squirrel, and even the two trees on the corner were clapping along.',
  },
  'r.2': {
    th: 'ฮ็อปปี้ดึงหมวกให้เข้าที่แล้วหันไปยิ้มให้เพื่อน ส่วนแซมเมิลก็แค่ยืนของเขาอย่างนั้น ตาปรือๆ เหมือนยังไม่ตื่นดี',
    en: 'Hoppy set his cap straight and grinned at his friend. Samuel just stood the way he always stood, eyes half shut, as if he had not quite woken up.',
  },
  'r.3': { th: 'ไปก่อนนะแซมเมิล เดี๋ยวฉันรอที่เส้นชัย', en: 'See you, Samuel. I will wait for you at the finish.' },
  'r.4': { th: 'ไปเถอะ เดี๋ยวเราก็ถึง', en: 'Off you go. I will get there.' },
  'r.5': {
    th: 'พอเชือกตก ฮ็อปปี้ก็พุ่งออกไปจนฝุ่นตลบ วิ่งข้ามทุ่ง ลัดเลาะพุ่มไม้ พอหันกลับมาอีกที แซมเมิลก็เหลือตัวเท่าเม็ดถั่วอยู่ท้ายทุ่งโน้น',
    en: 'When the rope dropped Hoppy was off in a cloud of dust, over the meadow and round the bushes, and when he looked back Samuel was no bigger than a bean at the far end of the field.',
  },
  'r.6': {
    th: 'ตรงกลางทางมีต้นโอ๊กใหญ่ต้นหนึ่ง ร่มเย็นกำลังดี ฮ็อปปี้คิดว่าเอนหลังแป๊บเดียวคงไม่เป็นไร แล้วก็ดึงหมวกลงมาปิดตา',
    en: 'Halfway along there stood a great oak with the coolest shade, and Hoppy thought that lying back for a moment could not hurt, and tipped his cap down over one eye.',
  },
  'r.7': {
    th: 'ส่วนแซมเมิลก็เดินของเขาไปเรื่อยๆ ก้าวหนึ่ง แล้วก็อีกก้าวหนึ่ง จนตะวันคล้อย เขาก็มาหยุดยืนอยู่ข้างเพื่อนที่ยังหลับไม่รู้เรื่อง',
    en: 'Samuel went on walking, one step and then another, until the sun was low and he came to a stop beside his friend, who was still sound asleep.',
  },

  // ---- waking: from here the tape is Hoppy's ----
  'w.1': { th: 'ผมสะดุ้งตื่น ท้องฟ้าเป็นสีส้มขุ่นไปหมดแล้ว และหญ้าข้างตัวมีรอยใครบางคนเดินผ่านไป', en: 'I woke with a jolt. The whole sky had turned a murky orange, and the grass beside me was pressed flat where someone had gone by.' },
  'w.2': { th: 'ตายแล้ว เขาแซงไปแล้ว เขาต้องแซงไปแล้วแน่ๆ', en: 'Oh no. He has passed me. He must have passed me.' },
  'w.3': {
    th: 'ผมวิ่งทั้งที่ขายังชาอยู่ วิ่งผ่านพุ่มไม้ ข้ามลำธาร ขึ้นเนิน ไม่ได้มองอะไรเลยนอกจากทางข้างหน้า แล้วต้นโอ๊กต้นเดิมก็โผล่ขึ้นมาตรงนั้น',
    en: 'I ran before my legs had woken, through the bushes, over the stream, up the hill, looking at nothing but the way ahead, and then there in front of me was the same oak.',
  },
  'w.4': {
    th: 'รอยนอนของผมยังอยู่ หญ้าตรงนั้นยังอุ่น มีแต่สีของใบไม้ที่จืดลงกว่าเมื่อครู่',
    en: 'The shape I had slept in was still there, and the grass in it still warm. Only the leaves had lost some of their colour.',
  },
  'w.5': { th: 'บนป้ายข้างทางมีแผนที่สนามปักอยู่ คราวนี้ดูให้ดีก่อนดีกว่า', en: 'There is a map of the course pinned on the board by the path. Better to read it properly this time.' },

  'map.1': {
    th: 'เส้นประสีแดงออกจากต้นโอ๊ก ข้ามสะพาน ผ่านเนินที่ปักธง แล้วเลี้ยวไปทางกังหันลม ก่อนถึงเส้นชัย',
    en: 'The red dotted line leaves the oak, goes over the bridge, past the hill with the flag, and turns by the windmill before the finish.',
  },
  'oak.hollow': { th: 'หญ้าตรงนี้ยังแบนเป็นรูปตัวผม ผมไม่อยากนั่งลงไปอีกแล้ว', en: 'The grass is still flat in the shape of me. I do not want to sit down in it again.' },
  'oak.onward': { th: 'ผมออกวิ่งอีกรอบ', en: 'I set off running again.' },

  'back.1': {
    th: 'ทางโค้งอยู่พักหนึ่งแล้วก็พาผมกลับมาใต้ต้นโอ๊ก หายใจเริ่มไม่ทัน ลองดูแผนที่อีกทีดีกว่า',
    en: 'The path curved for a while and set me down under the oak again. I am getting short of breath. Better to look at the map again.',
  },
  'back.2': {
    th: 'ต้นโอ๊กอีกแล้ว ขาผมหนักจนแทบยกไม่ขึ้น สีรอบตัวหายไปเกือบหมด ถ้าหลงอีกครั้งคงวิ่งต่อไม่ไหว แผนที่บอกให้ข้ามสะพาน ไปทางธง แล้วไปทางกังหัน',
    en: 'The oak again. I can hardly lift my legs and nearly all the colour has gone. One more wrong turn and I will not be able to go on. The map said the bridge, then the flag, then the windmill.',
  },
  'tired.1': {
    th: 'คราวนี้พอเห็นต้นโอ๊ก เข่าผมก็พับลงเอง ผมนอนฟังเสียงตัวเองหอบอยู่นาน จนได้ยินเสียงฝีเท้าช้าๆ ดังมาจากอีกฝั่งของหญ้า แล้วก็ผ่านผมไป',
    en: 'This time when I saw the oak my knees gave way. I lay listening to myself gasp for a long while, until slow footsteps came from the other side of the grass, and went past me.',
  },

  // ---- the ritual ----
  'c.1': {
    th: 'พ้นกังหันลมมา ผมคิดว่าจะได้เห็นเส้นชัย แต่ตรงนั้นเป็นลานหญ้าที่มืดสนิท มีเทียนวางอยู่บนพื้น และชาวป่ายืนล้อมกันเป็นวง',
    en: 'Past the windmill I thought I would see the finish. What was there instead was a clearing gone completely dark, candles on the ground, and the wood standing round it in a ring.',
  },
  'c.2': {
    th: 'เป็นเขาพวกนั้นแหละ กบ หมูป่า นกฮูก กระรอก ต้นไม้สองต้น แต่หน้าเหมือนหน้าคนที่ถ่ายเอกสารมาแปะไว้ ขาวแบน ตากลมโตอยู่ไม่เท่ากัน แล้วทุกปากก็ยิ้มกว้างค้างอยู่เท่ากันหมด',
    en: 'It was them: the frog, the boar, the owl, the squirrel, the two trees. But their faces were like photocopies of a human face stuck on, flat and white, the big round eyes not quite level, and every mouth was stretched in the same wide smile.',
  },
  'c.3': {
    th: 'แซมเมิลยืนอยู่กลางวง ยังตัวเขียวๆ ตาปรือๆ เหมือนเมื่อเช้าไม่มีผิด เขาไม่ได้มองใคร แค่รอ',
    en: 'Samuel stood in the middle of the ring, as green and sleepy-eyed as he had been that morning. He was not looking at anyone. He was only waiting.',
  },
  'c.4': {
    th: 'ไม่มีใครเรียกผม แต่วงเว้นที่ว่างไว้ให้ที่หนึ่ง แล้วทุกมือก็ยกขึ้นปรบพร้อมกัน ส่วนอีกด้านหนึ่งมีช่องมืดๆ พอให้ตัวผมลอดออกไปได้',
    en: 'Nobody called me, but there was one place left empty in the ring. Then every hand went up and clapped at once, and on the far side there was a dark gap just wide enough to slip out through.',
  },
  'ring.sam': { th: 'ผมกระซิบเรียกเขา แซมเมิลกะพริบตาช้าๆ หนึ่งที แล้วมองไปที่ที่ว่างในวง เหมือนบอกให้ผมปรบมือไปก่อน', en: 'I whispered his name. Samuel gave one slow blink and looked at the empty place in the ring, as if to say: clap first.' },
  'gap.look': { th: 'ช่องนั้นมืดจนมองไม่เห็นพื้น แต่ถ้าวิ่งตอนนี้ก็คงพ้น', en: 'The gap is too dark to see the ground, but if I ran now I would likely get clear.' },
  'gap.run': { th: 'วิ่งออกไป', en: 'Run for it' },
  'gap.stay': { th: 'อยู่ตรงนี้ก่อน', en: 'Stay where I am' },
  'flee.1': {
    th: 'พอผมก้าวพ้นเทียน เสียงปรบมือก็หยุดกึก แขนยาวๆ ยื่นมาจากสองข้างพร้อมกัน และช่องว่างที่เห็นเมื่อกี้ก็แคบลง แคบลง จนไม่เหลือเลย',
    en: 'As I stepped past the candles the clapping stopped dead. Long arms came from both sides at once, and the gap I had seen grew narrower and narrower until there was none.',
  },
  'miss.1': {
    th: 'มือผมดังแปะออกมาอยู่คนเดียว มือคนอื่นค้างอยู่กลางอากาศ แล้วทุกหน้าในวงก็หันมาทางผมช้าๆ ไม่มีใครเอามือลงเลย',
    en: 'My paws came together on their own, with nobody else’s. Theirs hung in the air, and every face in the ring turned slowly to me. Not one of them lowered their hands.',
  },
  'a.1': {
    th: 'เสียงปรบมือหยุดแล้ว แต่วงยังไม่แตก ผมเดินเข้าไปหาแซมเมิลทั้งที่ขาสั่น แล้วคว้าแขนเขาไว้',
    en: 'The clapping ended but the ring did not break. I went to Samuel on shaking legs and caught hold of his arm.',
  },
  'a.2': { th: 'แซมเมิล ฉันกลัว วิ่งไปด้วยกันนะ ฉันจะไม่ทิ้งนายอีกแล้ว', en: 'Samuel, I am scared. Run with me. I will not leave you behind again.' },
  'a.3': { th: 'ได้สิ ไปด้วยกัน', en: 'All right. Together.' },

  // ---- walking out together ----
  'p.1': {
    th: 'ทางหญ้าสูงมีแค่เราสองคน แซมเมิลก้าวทีละก้าวเหมือนเดิม ผมอยากวิ่งใจจะขาด แต่สัญญาไว้แล้ว ก็ต้องรอให้เขาก้าวก่อน',
    en: 'On the path through the tall grass there was only the two of us. Samuel took one step and then another as he always had. I wanted badly to run, but I had promised, so I waited for him to step first.',
  },
  'ahead.1': {
    th: 'ผมก้าวเลยเขาไป พอหันกลับมา แซมเมิลหยุดยืนอยู่ไกลกว่าที่ควรจะเป็นมาก คอเขายืดสูงขึ้นพ้นยอดหญ้า แล้วก็ยังยืดไม่หยุด',
    en: 'I stepped past him. When I turned, Samuel had stopped much farther back than he could have been, and his neck was rising above the tall grass, and went on rising.',
  },
  'o.1': { th: 'ก้าวสุดท้ายผมรอเขาเหมือนทุกก้าว แต่ไม่มีเสียงอะไรตามมา ข้างตัวมีแค่หญ้าที่ยังไหวอยู่', en: 'At the last step I waited for him as I had at every step, and no sound came. Beside me there was only the grass, still moving.' },
  'o.2': { th: 'แซมเมิล', en: 'Samuel?' },
  'o.3': { th: 'ผมยืนรออยู่ตรงนั้นนานมาก แล้วก็เดินออกมาคนเดียว ช้าๆ ทีละก้าว', en: 'I stood there waiting a very long time, and then I walked out on my own, slowly, one step at a time.' },

  // ---- puzzles ----
  'pz.way': { th: 'ทางกลับสู่สนาม', en: 'The way back to the course' },
  'pz.way.p': { th: 'เลือกทางตามเส้นแดงในแผนที่', en: 'Follow the red line on the map.' },
  'pz.clap': { th: 'ปรบมือตามจังหวะ', en: 'Clap with them' },
  'pz.clap.p': { th: 'ฟังจังหวะที่วงปรบ แล้วปรบตาม', en: 'Listen to the ring clap, then clap it back.' },
  'pz.walk': { th: 'เดินข้างแซมเมิล', en: 'Walk beside Samuel' },
  'pz.walk.p': { th: 'รอให้แซมเมิลก้าว แล้วค่อยก้าวตาม อย่านำเขา', en: 'Wait for Samuel to step, then step. Do not get ahead of him.' },

  // ---- ending cards ----
  'end.good.t': { th: 'ถึงแล้ว', en: 'Home' },
  'end.good.1': { th: 'ชาวป่าที่เฝ้าเส้นชัยบอกว่าวันนั้นมีผู้เข้าเส้นชัยคนเดียว เดินมาช้าๆ ตอนมืดสนิทแล้ว', en: 'Those who waited at the finish say only one runner came in that day, walking slowly, long after dark.' },
  'end.good.2': { th: 'เขายังผูกผ้าสีแดงผืนเดิมไว้ที่คอ', en: 'He still had the red neckerchief tied at his throat.' },
  'over.tired': {
    th: "ฮ็อปปี้วิ่งวนกลับมาถึงต้นโอ๊กต้นเดิมเป็นครั้งที่สาม แล้วก็หมดแรงอยู่ตรงนั้น ส่วนแซมเมิลเดินผ่านที่ที่เขานอนอยู่ไปโดยไม่ได้หยุด",
    en: "Hoppy came back round to the same oak a third time and had no more run left in him. Samuel walked past where he lay and did not stop.",
  },
  'over.flee': {
    th: "ฮ็อปปี้พยายามวิ่งหนีออกจากวง แต่วงไม่ยอมให้ใครออกไปกลางคัน แขนยาวๆ พาเขากลับเข้ามาอยู่ตรงกลาง",
    en: "Hoppy tried to run out of the ring, and the ring lets nobody out in the middle of it. The long arms brought him back to the centre.",
  },
  'over.mistake': {
    th: "ฮ็อปปี้ปรบมือผิดจังหวะมากครั้งเกินไป ทั้งวงหยุดปรบแล้วหันมามองเขาพร้อมกัน และไม่มีใครหันกลับไปอีกเลย",
    en: "Hoppy clapped out of time once too often. The whole ring stopped clapping and turned to look at him, and none of them turned away again.",
  },
  'over.ahead': {
    th: "ฮ็อปปี้เดินนำหน้าแซมเมิลทั้งที่ถูกเตือนแล้วครั้งหนึ่ง แซมเมิลหยุดเดิน แล้วคอของเขาก็ยืดขึ้นเหนือยอดหญ้าตามฮ็อปปี้มา",
    en: "Hoppy got ahead of Samuel after being warned once. Samuel stopped walking, and his neck came up over the tall grass after him.",
  },
  'end.over.t': { th: 'เทปหยุดตรงนี้', en: 'The tape stops here' },
  'end.over.1': { th: 'ภาพค้างอยู่อย่างนั้น มีแต่เสียงม้วนเทปที่ยังหมุนต่อไป', en: 'The picture stays where it is. Only the reel goes on turning.' },
};
