// Tape 07: parts 1 and 2, the race and the loop. Told like a fairy tale read aloud; the hare is "he".
import type { TextTable } from '../../src/engine/types';

export const race: TextTable = {
  // ---- part 1: the start line ----
  'in.1': {
    th: 'เช้าวันแข่งในทุ่งหญ้า สัตว์ทั้งป่ามายืนเบียดกันริมเส้นปูนขาวตั้งแต่น้ำค้างยังไม่แห้ง กบยืนเป่าแตรจนแก้มป่อง หมูป่าชูป้ายผ้าที่วาดเพลงไว้ให้ทุกตัวร้องตาม แล้วทั้งทุ่งก็ร้องขึ้นมาพร้อมกัน',
    en: 'It was the morning of the race, and every animal in the wood had come to crowd along the chalk line before the dew was even dry. The frog blew his trumpet until his cheeks puffed out, the boar held up a cloth banner with the song painted on it so everyone could sing along, and the whole meadow sang at once.',
  },
  'in.song': {
    th: '♪ กระต่ายกระโดดไวไว / เต่าคลานไปช้าช้า / ใครแวะนอนใต้ต้นไม้ / ตื่นมาเส้นชัยไม่รอ ♪',
    en: '♪ The hare goes hop, so quick, so quick / The tortoise creeps, so slow, so slow / Whoever naps beneath a tree / Wakes up to find the line won\'t wait ♪',
  },
  'in.2': {
    th: 'กระต่ายยืนยืดขาอยู่ที่เส้นสตาร์ท ยิ้มให้คนดูทุกทิศจนแก้มแทบปริ เพราะเพลงนี้แต่งให้เขา ทุกคนรู้ดีว่าใครจะชนะ ส่วนเต่ามาถึงทีหลังทุกคน ค่อยๆ คลานมาหยุดข้างเส้นแล้วก็ไม่ได้หันไปมองใครเลย',
    en: 'The hare stood at the start line stretching his legs and grinning at the crowd on every side until his cheeks ached, because the song was about him and everybody knew who was going to win. The tortoise came last of all, crept up to stop beside the line, and did not look at anyone.',
  },
  'in.3': {
    th: 'นกฮูกกรรมการยืนถือธงแดงอยู่หน้าเต็นท์ รอแค่ให้กระต่ายบอกว่าพร้อม',
    en: 'The owl, who was the judge, stood in front of his tent with a red flag in his hand, waiting only for the hare to say he was ready.',
  },
  'owl.1': {
    th: 'ผู้แข่งขันทั้งสองโปรดทราบ ทางวิ่งผ่านลำธาร ข้ามสะพานไม้ ขึ้นเนินต้นโอ๊ก แล้ววนลงมาที่ลานเส้นชัย ห้ามตัดทาง พร้อมเมื่อไรก็บอก',
    en: 'Attention, both runners. The course goes past the stream, over the wooden bridge, up the oak hill and round down to the finish field. No cutting corners. Tell me when you are ready.',
  },
  'opt.ready': { th: 'พร้อมตั้งแต่เกิดแล้ว', en: 'Born ready' },
  'opt.notyet': { th: 'ขอเดินดูรอบๆ ก่อน', en: 'Let me look around first' },
  'owl.wait': {
    th: 'ตามสบาย ผู้แข่งขันอีกคนดูท่าจะไม่รีบอยู่แล้ว',
    en: 'Take your time. The other runner does not seem to be in a hurry.',
  },
  'owl.go': { th: 'สาม สอง หนึ่ง ไป!', en: 'Three, two, one, go!' },
  'race.1': {
    th: 'ธงแดงฟาดลงมา แล้วกระต่ายก็พุ่งออกไปจนฝุ่นตลบ ได้ยินเสียงเชียร์ดังขึ้นข้างหลังแล้วค่อยๆ เบาลง เพราะขาของเขาพาไปไกลกว่าเสียงจะตามทัน',
    en: 'The red flag swept down and the hare shot off in a cloud of dust. He heard the cheering swell behind him and then fade, because his legs carried him further than the sound could follow.',
  },
  'race.2': {
    th: 'เต่ายังยกเท้าข้างแรกอยู่เลยตอนที่กระต่ายลับเนินไปแล้ว',
    en: 'The tortoise was still lifting its first foot when the hare went over the rise.',
  },
  'frog.1': {
    th: 'ฟังนะ พอธงลงฉันจะเป่าเพลงเดิมวนไปจนกว่าจะมีคนเข้าเส้นชัย ปีที่แล้วเป่าจนปากบวมเลย',
    en: 'Listen. When the flag drops I play the song round and round until somebody crosses the line. Last year I played till my lips swelled up.',
  },
  'frog.hare': {
    th: 'ปีนี้ไม่ต้องห่วงหรอก ยังไม่ทันได้เปลี่ยนท่อนเลย ข้าก็ถึงแล้ว',
    en: 'Not this year, pal. You won\'t even get to the second verse before I\'m home.',
  },
  'boar.1': {
    th: 'ป้ายนี้วาดเป็นรูปทั้งหมด สัตว์ตัวเล็กๆ อ่านหนังสือไม่ออกก็ร้องตามได้ บรรทัดละรูป เรียงจากซ้ายไปขวา',
    en: 'It\'s all pictures, this banner, so the little ones who can\'t read can still sing. One picture a line, left to right.',
  },
  'banner.look': {
    th: 'รูปแรกเป็นกระต่ายกระโดดสูง รูปที่สองเป็นเต่าคลาน รูปที่สามเป็นกระต่ายนอนใต้ต้นไม้ และรูปสุดท้ายเป็นริบบิ้นเส้นชัยกับนาฬิกา',
    en: 'The first picture is a hare leaping high, the second a tortoise crawling, the third a hare asleep under a tree, and the last a finish ribbon with a clock.',
  },
  'tor.brag': {
    th: 'เฮ้ เจ้าตัวช้า อยากได้แต้มต่อไหม ข้าให้ออกก่อนสักครึ่งวันก็ได้นะ ไม่ต้องเกรงใจ',
    en: 'Hey, slowpoke. Want a head start? I\'ll give you half a day. Don\'t be shy.',
  },
  'tor.none': {
    th: 'เต่ากะพริบตาช้าๆ ครั้งหนึ่ง แล้วก็มองตรงไปข้างหน้าเหมือนเดิม คนดูหัวเราะกันทั้งแถว กระต่ายก็หัวเราะด้วย',
    en: 'The tortoise blinked once, slowly, and went on looking straight ahead. The whole row of spectators laughed, and the hare laughed with them.',
  },
  'tor.again': {
    th: 'เต่ายังยืนอยู่ตรงเดิม หันหน้าไปทางเดียวกับทางวิ่ง เหมือนมองเห็นเส้นชัยจากตรงนี้แล้ว',
    en: 'The tortoise stood where it was, facing down the course as if it could already see the finish from here.',
  },
  'map.look': {
    th: 'แผนที่สนามที่ปักไว้ข้างเต็นท์วาดเส้นประจากเส้นสตาร์ท ผ่านลำธาร ข้ามสะพานไม้ ขึ้นเนินต้นโอ๊ก แล้ววนลงมาที่ธงเส้นชัย กระต่ายพับแผนที่ฉบับเล็กที่แจกให้ใส่กระเป๋าไว้ ทั้งที่คิดว่าคงไม่ได้ใช้',
    en: 'The course map on the easel by the tent shows a dotted line from the start, past the stream, over the wooden bridge, up the oak hill and round down to the finish flag. The hare folded the little copy they had handed out and put it in his pocket, though he did not think he would need it.',
  },
  'line.look': {
    th: 'เส้นปูนขาวตีมาตรงเป๊ะ ปีก่อนๆ ก็ตีตรงนี้ เส้นชัยปีที่แล้วยังมีรอยจางๆ อยู่ใต้หญ้าใหม่',
    en: 'The chalk line is dead straight. They paint it in the same place every year, and last year\'s line still shows faintly under the new grass.',
  },
  'tent.look': {
    th: 'เต็นท์ลายแดงขาวของกรรมการ ข้างในมีโต๊ะเล็กกับเหรียญทองหนึ่งเหรียญวางรออยู่บนหมอนกำมะหยี่',
    en: 'The judge\'s red-and-white tent. Inside there is a little table and one gold medal waiting on a velvet cushion.',
  },

  // ---- part 1: the stream ----
  'stream.in': {
    th: 'กระต่ายนำไปไกลจนหันกลับไปไม่เห็นใครแล้ว ทางวิ่งพามาถึงลำธารที่ไหลเอื่อยผ่านทุ่ง บนกิ่งไม้ริมน้ำมีกระรอกตัวหนึ่งนั่งเชียร์อยู่คนเดียว',
    en: 'The hare was so far ahead that when he looked back there was no one in sight. The course brought him to a stream idling across the meadow, where a squirrel sat cheering all on its own on a branch over the water.',
  },
  'sq.1': {
    th: 'เร็วจัง! นี่ เอาไปกินระหว่างทาง แครอทสวนฉันเอง ถอนมาเมื่อเช้า',
    en: 'So fast! Here, take this for the way. It\'s from my own garden, pulled this morning.',
  },
  'sq.hare': {
    th: 'ขอบใจเพื่อน ไว้เจอกันที่เส้นชัย ข้าจะยกเหรียญให้ดูก่อนใครเลย',
    en: 'Thanks, pal. See you at the finish. You get first look at the medal.',
  },
  'opt.keep': { th: 'เก็บไว้กินทีหลัง', en: 'Save it for later' },
  'opt.eat': { th: 'กินเลยตรงนี้', en: 'Eat it now' },
  'sq.keep': {
    th: 'กระต่ายยัดแครอทใส่กระเป๋า ใบเขียวโผล่ออกมานิดหนึ่ง กระรอกโบกมือให้จนหางฟูสั่น',
    en: 'The hare stuffed the carrot into his pocket with its green top sticking out, and the squirrel waved until its tail shook.',
  },
  'sq.eat': {
    th: 'กระต่ายกัดแครอทกร้วมๆ สามคำก็หมด หวานกว่าที่คิด เขาเลียนิ้วถุงมือแล้วโยนใบทิ้งลงน้ำ',
    en: 'The hare crunched the carrot down in three bites. It was sweeter than he expected. He licked his glove and tossed the top into the water.',
  },
  'sq.after': {
    th: 'กระรอกยังนั่งอยู่บนกิ่ง ตะโกนว่าไปเร็วๆ เดี๋ยวเต่าตามทัน แล้วก็หัวเราะกับมุกของตัวเอง',
    en: 'The squirrel was still on its branch, shouting to hurry before the tortoise caught up, and laughing at its own joke.',
  },
  'stones.look': {
    th: 'หินข้ามลำธารเรียงเป็นแถวไปถึงฝั่งโน้น คนจัดงานทาเลขไว้ทุกก้อนให้คนวิ่งนับ แต่ทาเลยไปถึงหลังกบสองตัวที่นอนงีบอยู่ในน้ำด้วย เพราะกบนอนนิ่งจนดูเหมือนหิน หลังกบเป็นสีเขียวมีจุดเขียวเข้ม ส่วนหินจริงเป็นสีเทา',
    en: 'Stepping stones run in a row to the far bank. The organisers painted a number on every one so the runners could count them, but they carried on onto the backs of two frogs napping in the water, because the frogs lay so still they looked like stones. The frogs\' backs are green with dark green spots. The real stones are grey.',
  },
  'opt.hop': { th: 'กระโดดข้ามทีละก้อน', en: 'Hop across stone by stone' },
  'opt.leap': { th: 'กระโดดทีเดียวข้ามไปเลย', en: 'Clear it in one leap' },
  'leap.1': {
    th: 'กระต่ายถอยมาตั้งหลักแล้วกระโดดสุดแรง ไปได้เกือบถึงฝั่ง แต่เท้าหลังจุ่มลงไปบนอะไรที่นิ่มและลื่น',
    en: 'The hare backed up for a run and jumped as hard as he could. He nearly made the far bank, but his back feet came down on something soft and slippery.',
  },
  'leap.frog': {
    th: 'โอ๊ย! ตาถั่วรึไง หลังฉันไม่ใช่หินนะ',
    en: 'Ow! Are you blind? My back is not a stone.',
  },
  'leap.2': {
    th: 'กระต่ายตะเกียกตะกายขึ้นฝั่ง ขาเปียกถึงเข่า แต่ก็ยังนำอยู่ไกลจนหัวเราะออก แล้ววิ่งต่อขึ้นเนินไปทั้งที่เท้ายังมีน้ำดังจ๋อมแจ๋ม',
    en: 'The hare scrambled up the bank soaked to the knees, but he was still so far ahead that he laughed, and he ran on up the hill with his feet squelching.',
  },
  'stones.done': {
    th: 'หนึ่ง สอง สี่ ห้า เจ็ด กระต่ายกระโดดข้ามไปโดยไม่โดนกบสักตัว กบตัวหนึ่งลืมตาข้างเดียวขึ้นมามอง แล้วก็หลับต่อ',
    en: 'One, two, four, five, seven. The hare hopped across without touching a single frog. One of them opened an eye to look, then went back to sleep.',
  },
  'leaves.1': {
    th: 'กองใบไม้แห้งสูงเกือบถึงเข่าริมตลิ่ง ใต้กองมีปลายไม้กระดานโผล่ออกมานิดเดียว กระต่ายไม่ได้สนใจ',
    en: 'A knee-high heap of dry leaves on the bank. The end of a plank pokes out from under it. The hare did not care.',
  },
  'oak.in': {
    th: 'บนเนินมีต้นโอ๊กใหญ่ ร่มของมันเย็นจนกระต่ายหยุดหอบได้ในทันที ใบไม้ไหวตามเพลงที่ยังลอยมาจากทุ่งข้างล่าง',
    en: 'At the top of the hill stood a great oak, and its shade was so cool that the hare stopped panting at once. The leaves swayed to the song still drifting up from the meadow below.',
  },

  // ---- part 1: the oak ----
  'oak1.view': {
    th: 'กระต่ายมองย้อนลงไป เห็นเต่าเป็นจุดเล็กๆ อยู่ที่เส้นสตาร์ท ไกลจนดูเหมือนยังไม่ได้ขยับไปไหนเลยสักก้าว',
    en: 'The hare looked back down. The tortoise was a tiny dot at the start line, so far off that it did not seem to have moved a single step.',
  },
  'oak1.tree': {
    th: 'ต้นโอ๊กมีหน้าอยู่ในเปลือก ยิ้มกว้างอย่างใจดี กิ่งล่างยื่นมาต่ำพอให้แขวนของได้',
    en: 'The oak has a face in its bark, smiling a wide kind smile. Its lowest branch hangs down just low enough to hang something on.',
  },
  'nap.1': {
    th: 'งีบสักหน่อยก็ยังทัน กระต่ายคิดอย่างนั้น เขาปลดนาฬิกาพกแขวนไว้กับกิ่งต้นโอ๊กเพื่อจะได้ได้ยินเสียงติ๊กๆ แล้วนอนลงในร่ม',
    en: 'A little nap and he would still be in time, the hare thought. He unhooked his pocket watch and hung it from the oak\'s branch so he could hear it tick, and lay down in the shade.',
  },
  'nap.hare': {
    th: 'ปลุกข้าตอนเต่ามาถึงครึ่งทางนะเจ้าต้นไม้ ไม่สิ ไม่ต้องปลุกก็ได้ ยังไงก็ไม่ทันหรอก',
    en: 'Wake me when the tortoise is halfway, tree. No, don\'t bother. He won\'t make it anyway.',
  },
  'nap.2': {
    th: 'เขาวางหมวกฟางปิดหน้า แสงแดดลอดตาข่ายฟางมาเป็นจุดๆ',
    en: 'He laid his straw hat over his face, and the sunlight came through the weave in little spots.',
  },
  'nap.3': {
    th: 'แล้วเขาก็หลับไปพร้อมเพลงที่ยังลอยมาจากทุ่ง กบเป่าวนท่อนเดิมไม่หยุด',
    en: 'And he fell asleep to the song still drifting from the meadow, the frog playing the same verse round and round.',
  },
  'come.1': {
    th: 'เพลงที่ลอยมาค่อยๆ เงียบไปทีละเครื่อง แตรของกบหยุดก่อน แล้วเสียงร้องก็บางลงจนเหลือแต่ลม',
    en: 'The song drifting up went quiet one part at a time. The frog\'s trumpet stopped first, then the singing thinned until there was only wind.',
  },
  'come.2': {
    th: 'เต่าเดินเข้ามาในร่มด้วยจังหวะเดิม ไม่เร็วขึ้นและไม่ช้าลง จนมาหยุดอยู่ข้างกระต่ายที่หลับ แล้วก็ยืนอยู่ตรงนั้น',
    en: 'The tortoise walked into the shade at the same pace as ever, no faster and no slower, until it stopped beside the sleeping hare. Then it stood there.',
  },
  'come.3': {
    th: 'ยืนนานจนเงาของต้นโอ๊กเลื่อนไปตามแดดคืบหนึ่ง แล้วอีกคืบหนึ่ง',
    en: 'It stood there long enough for the oak\'s shadow to creep a hand\'s width with the sun, and then another.',
  },

  // ---- part 2: waking ----
  'part.1': { th: 'การแข่ง', en: 'The Race' },
  'part.2': { th: 'วนกลับ', en: 'Round Again' },
  'part.3': { th: 'วงร้องเพลง', en: 'The Ring' },
  'part.4': { th: 'ไปด้วยกัน', en: 'Together' },
  'w2.1': {
    th: 'กระต่ายสะดุ้งตื่นตอนแดดเปลี่ยนเป็นสีส้มที่ซีดเกินไป เหมือนสีที่ทาไว้นานจนเก่า ทุ่งข้างล่างเงียบสนิท ไม่มีเพลง ไม่มีเสียงเชียร์',
    en: 'The hare woke with a jolt. The sunlight had turned an orange that was too pale, like paint left out too long. The meadow below was silent. No song, no cheering.',
  },
  'w2.hare': {
    th: 'กี่โมงแล้ว นาฬิกา นาฬิกาข้าอยู่ไหน เต่า เต่ามันยัง',
    en: 'What time is it? Watch, where\'s my watch? The tortoise, has it',
  },
  'w2.2': {
    th: 'นาฬิกาพกไม่อยู่บนกิ่งแล้ว หมวกฟางที่ปิดหน้าไว้หล่นไปอยู่ห่างออกไปในหญ้าเหมือนมีอะไรเขี่ยไป ต้นโอ๊กไม่ยิ้มแล้ว',
    en: 'The pocket watch was no longer on the branch. The straw hat that had been over his face lay some way off in the grass, as if something had nudged it there. The oak was not smiling any more.',
  },
  'w2.3': {
    th: 'ในหญ้ามีรอยเท้าเต่าเรียงเป็นแถวลงเนินไป รอยกลมๆ ห่างกันเท่าๆ กันทุกรอย กระต่ายลนจนหูตั้งชัน',
    en: 'In the grass a row of tortoise footprints went away down the hill, round prints, every one the same distance from the last. The hare\'s ears shot straight up.',
  },
  'oak.tree': {
    th: 'หน้าในเปลือกต้นโอ๊กยังอยู่ แต่ปากเป็นแค่เส้นตรง ที่กิ่งล่างมีริบบิ้นแข่งผูกไว้หนึ่งเส้น เมื่อเช้ายังไม่มี',
    en: 'The face is still in the bark, but its mouth is a flat line. A race ribbon is tied on the low branch. It was not there this morning.',
  },
  'hat.1': {
    th: 'กระต่ายคว้าหมวกฟางขึ้นมาปัดหญ้าแล้วกดลงบนหัวจนแน่น ฟางยังอุ่นอยู่เลย',
    en: 'The hare snatched up his straw hat, brushed off the grass and jammed it hard onto his head. The straw was still warm.',
  },
  'branch.empty': {
    th: 'กิ่งที่แขวนนาฬิกาไว้ว่างเปล่า สายโซ่ก็ไม่เหลือ มีแต่รอยถลอกตรงที่มันเคยแกว่ง',
    en: 'The branch where he hung the watch is bare. Not even the chain is left, only a rubbed patch where it used to swing.',
  },
  'tracks.1': {
    th: 'กระต่ายวิ่งตามรอยเท้านั้นลงเนินไป วิ่งเร็วกว่าตอนเช้าเสียอีก',
    en: 'The hare ran down the hill after the footprints, faster than he had run all morning.',
  },
  'loop1.1': {
    th: 'ทางลงเนินพากลับมาที่ลำธาร แต่ไม่มีกระรอก ไม่มีกบ ไม่มีใครเลย เลขที่ทาไว้บนหินจางหายไปหมด หินเหลือห้าก้อนเรียงอยู่ที่เดิมทุกก้อน',
    en: 'The way down the hill brought him back to the stream, but there was no squirrel, no frogs, no one at all. The painted numbers had faded from the stones. Five stones were left, each exactly where it had been.',
  },
  'loop1.2': {
    th: 'ริมทางมีป้ายบอกทางปักอยู่ ชี้กลับขึ้นเนิน เมื่อเช้าป้ายนี้ไม่ได้อยู่ตรงนี้',
    en: 'A signpost stood by the path, pointing back up the hill. It had not been there this morning.',
  },
  'stones.2': {
    th: 'น้ำไหลช้าลงกว่าเมื่อเช้า ช้าจนเห็นว่าแต่ละระลอกถูกวาดซ้ำทีละเส้น',
    en: 'The water runs slower than this morning, so slow you can see each ripple being drawn again, line by line.',
  },
  'stones.4': {
    th: 'หินในลำธารจมอยู่ใต้น้ำนิ่งจนเห็นแค่เงาเทาๆ',
    en: 'The stones lie under the still water, nothing but grey shapes now.',
  },
  'leaves.2': {
    th: 'กองใบไม้ยุบลงไปครึ่งหนึ่ง ใต้กองเห็นไม้กระดานยาวสีเทาเป็นแถว ปลายด้านหนึ่งยื่นข้ามน้ำไป',
    en: 'The heap of leaves has sunk by half. Under it is a row of long grey planks, one end reaching out over the water.',
  },
  'watch.1': {
    th: 'ในน้ำตื้นระหว่างหินสองก้อนแรก นาฬิกาพกของเขานอนอยู่บนกรวด กระจกร้าวเป็นใยแมงมุม สายโซ่ขาด',
    en: 'In the shallows between the first two stones his pocket watch lay on the gravel, its glass cracked like a web, its chain snapped.',
  },
  'watch.2': {
    th: 'กระต่ายล้วงขึ้นมาเช็ดกับอก นาฬิกายังเดินอยู่ แต่เข็มเดินถอยหลัง เขากำมันไว้แน่นแล้วยัดใส่กระเป๋า',
    en: 'The hare fished it out and wiped it on his chest. It was still going, but the hands were running backwards. He gripped it tight and shoved it in his pocket.',
  },
  'sign.look': {
    th: 'ป้ายชี้กลับขึ้นเนิน แต่แผนที่ในกระเป๋าบอกให้ข้ามสะพานไม้ก่อน กระต่ายยืนหอบอยู่ระหว่างสองอย่างนั้น',
    en: 'The sign points back up the hill, but the map in his pocket says to cross the wooden bridge first. The hare stood panting between the two.',
  },
  'opt.map': { th: 'ไปตามแผนที่', en: 'Follow the map' },
  'opt.sign': { th: 'ไปตามป้าย', en: 'Follow the sign' },
  'sign.follow': {
    th: 'ป้ายชี้ไปทางไหนกระต่ายก็วิ่งไปทางนั้น ข้ามหินห้าก้อนแล้วขึ้นเนินไปโดยไม่หันกลับมาดูสะพาน',
    en: 'Whichever way the sign pointed, the hare ran. He crossed the five stones and went up the hill without looking back at the bridge.',
  },
  'signs.done': {
    th: 'เส้นสตาร์ท ลำธาร สะพานไม้ เนินต้นโอ๊ก ลานเส้นชัย กระต่ายพับแผนที่แล้วกวาดใบไม้ออกจนเห็นสะพานทั้งตัว เมื่อเช้าเขากระโดดข้ามหินมาเอง ไม่ได้ข้ามสะพานเลย',
    en: 'Start line, stream, wooden bridge, oak hill, finish field. The hare folded the map and swept the leaves aside until the whole bridge showed. This morning he had hopped across the stones. He had never crossed the bridge at all.',
  },
  'signs.bridge': {
    th: 'เขาข้ามสะพานไปตามที่แผนที่บอกทุกอย่าง ไม้กระดานลั่นเอี๊ยดทีละแผ่น ทางอีกฝั่งพาขึ้นเนินไป',
    en: 'He crossed the bridge just as the map said, every plank creaking in turn, and the path on the far side led up a hill.',
  },
  'loop2.1': {
    th: 'บนเนินมีต้นโอ๊กใหญ่ต้นเดิมรออยู่ ทุกอย่างเหมือนเดิมหมด ยกเว้นว่าตอนนี้เส้นของทุกอย่างสั่น เหมือนถูกวาดใหม่ทุกครั้งที่กระต่ายกะพริบตา',
    en: 'At the top of the hill the same great oak was waiting. Everything was the same, except that now the outline of everything trembled, as if it was drawn again every time the hare blinked.',
  },
  'loop2.2': {
    th: 'ริบบิ้นที่กิ่งเพิ่มเป็นหลายเส้น',
    en: 'There were many ribbons on the branch now.',
  },
  'oak2.tree': {
    th: 'หน้าในเปลือกไม่มีปากแล้ว มีแต่ตาสองข้างที่มองมาทางกระต่ายไม่ว่าเขาจะยืนตรงไหน',
    en: 'The face in the bark has no mouth now, only two eyes that look at the hare wherever he stands.',
  },
  'ribbons.2': {
    th: 'ริบบิ้นแข่งผูกเต็มกิ่ง หลายสี เก่าใหม่ไม่เท่ากัน เส้นใหม่ยังสดอยู่ เส้นเก่าซีดจนเป็นสีเทาและเปื่อยขาดเป็นขุย นับได้มากกว่าจำนวนปีที่กระต่ายจำได้ว่ามีการแข่ง',
    en: 'Race ribbons crowd the branch, all colours, none the same age. The newest are still bright. The oldest have faded to grey and rotted into fluff. There are more of them than the years the hare can remember there being a race.',
  },
  'brim.mine': {
    th: 'ใต้ต้นมีหมวกฟางของกระต่ายตัวอื่น ผุจนเหลือแต่ปีกหมวก แถบผ้าแดงซีดจนเกือบขาว กระต่ายแตะหมวกบนหัวตัวเองแล้วก็ยังกลัวอยู่ดี',
    en: 'Under the tree lies another hare\'s straw hat, rotted down to the brim, its red band faded nearly white. The hare touched the hat on his own head and was frightened all the same.',
  },
  'brim.none': {
    th: 'ใต้ต้นมีหมวกฟางผุจนเหลือแต่ปีกหมวก แถบผ้าแดงซีดจนเกือบขาว กระต่ายนึกออกว่าหมวกตัวเองยังอยู่ที่เนินตอนตื่น แล้วก็นึกไม่ออกว่าใช่ใบนี้หรือเปล่า',
    en: 'Under the tree lies a straw hat rotted down to the brim, its red band faded nearly white. The hare remembered his own hat lying on the hill when he woke, and could not remember whether this was it.',
  },
  'off.look': {
    th: 'รอยเท้าเต่าไม่ได้ลงเนินตามทางวิ่งแล้ว มันเลี้ยวออกนอกทางไปทางพุ่มไม้หนามที่เมื่อเช้าไม่มี รอยขาดเป็นช่วงๆ ตรงที่หญ้าขึ้นทับ',
    en: 'The tortoise\'s footprints no longer go down the hill with the course. They turn off it, towards bramble bushes that were not there this morning, and they break off in places where the grass has grown over them.',
  },
  'opt.trace': { th: 'ต่อรอยเท้าให้เป็นทาง', en: 'Piece the trail together' },
  'opt.push': { th: 'มุดเข้าพุ่มไม้ไปเลย', en: 'Just push into the brambles' },
  'tracks.done': {
    th: 'รอยเท้าต่อกันเป็นทางเดียว อ้อมก้อนหิน ผ่านดอกแดนดิไลออน ข้ามกิ่งไม้หัก แล้วหายเข้าไปในพุ่มไม้ กระต่ายเดินตามไปทีละรอยโดยไม่เหยียบนอกรอยเลย',
    en: 'The prints joined into one trail, round the stone, past the dandelion, over the broken twig and into the brambles. The hare followed them one print at a time and never stepped outside them.',
  },
  'push.1': {
    th: 'กระต่ายก้มหัวมุดเข้าไปในพุ่มไม้ หนามเกี่ยวขนเป็นกระจุกๆ จนแสบไปทั้งตัว',
    en: 'The hare ducked his head and shoved into the bushes. The thorns tore out tufts of his fur until he stung all over.',
  },
  'bush.in': {
    th: 'ทางแคบลอดใต้พุ่มหนามที่โค้งมาบรรจบกันข้างบน ต้นไม้สองข้างทางมีหน้าเศร้าที่ไม่มีใครวาดปากให้ ระหว่างทางมีอะไรกระตุกที่คอของกระต่ายทีหนึ่ง เบาจนเขาไม่ได้หยุด',
    en: 'A narrow path ran under brambles that met overhead. The trees along it had sad faces that no one had given mouths. Partway in, something tugged once at the hare\'s neck, so lightly that he did not stop.',
  },
  'scarf.1': {
    th: 'ผ้าพันคอแดงของเขาติดอยู่ที่หนามยาวข้างทาง แกว่งช้าๆ ทั้งที่ไม่มีลม',
    en: 'His red neckerchief hung caught on a long thorn beside the path, swinging slowly though there was no wind.',
  },
  'scarf.2': {
    th: 'กระต่ายแกะผ้าออกจากหนามทีละนิดจนไม่ขาด แล้วผูกกลับที่คอ ผูกปมสองชั้น',
    en: 'The hare worked the cloth off the thorn a little at a time so it would not tear, and tied it back round his neck in a double knot.',
  },
  'faces.look': {
    th: 'หน้าในเปลือกไม้มองตามกระต่ายไปทุกก้าว ไม่ได้ดุ ไม่ได้ยิ้ม แค่มอง',
    en: 'The faces in the bark watch the hare at every step. Not angry, not smiling. Only watching.',
  },
  'bush.out': {
    th: 'กระต่ายเดินตามทางในพุ่มไม้ไปจนสุด แล้วก้าวออกมาที่โล่ง',
    en: 'The hare followed the path through the brambles to its end and stepped out into the open.',
  },
  'loop3.1': {
    th: 'บนเนินคือต้นโอ๊กต้นเดิม ไม่มีเพลงแล้ว มีแต่เสียงเหมือนเทปยืดที่เหลือโน้ตตัวเดียวลากยาวไม่จบ สีของทุกอย่างหายไปเกือบหมด',
    en: 'On the hill stood the same oak. There was no song now, only a sound like stretched tape, a single note dragging on without end, and almost all the colour had drained out of everything.',
  },
  'loop3.2': {
    th: 'เงาของต้นโอ๊กไม่ได้ตกไปทางตรงข้ามกับดวงอาทิตย์ มันทอดยาวเข้าหาดวงอาทิตย์ที่กำลังตก',
    en: 'The oak\'s shadow did not fall away from the sun. It stretched out long towards the setting sun.',
  },
  'loop3.hare': {
    th: 'ไม่ ไม่เอาแล้ว วิ่งตั้ง ตั้งสามรอบ ทำไม ทำไมมัน',
    en: 'No, no more. Three, three times I ran. Why does it, why',
  },
  'loop3.3': {
    th: 'กระต่ายหอบจนพูดไม่เป็นประโยค แล้วในเสียงลมก็มีเสียงฝูงสัตว์ร้องเพลงลอยมาจากหลังเนิน ช้าๆ และเป็นครั้งแรกที่ได้ยินเนื้อร้องชัดทุกคำ',
    en: 'The hare was panting too hard to finish a sentence. Then on the wind came the sound of many animals singing from behind the hill, slowly, and for the first time he could hear every word.',
  },
  'oak3.tree': {
    th: 'หน้าในเปลือกหลับตาแล้ว ริบบิ้นทุกเส้นห้อยนิ่งไม่ไหวสักเส้น',
    en: 'The face in the bark has closed its eyes. Not one of the ribbons stirs.',
  },
  'shadow.3': {
    th: 'กระต่ายยืนบนเงาของต้นโอ๊ก เงาของตัวเองก็ทอดเข้าหาดวงอาทิตย์ไปด้วย ยาวกว่าตัวจริงหลายเท่า และหูของเงาสั้นกว่าหูของเขา',
    en: 'The hare stood on the oak\'s shadow, and his own shadow stretched towards the sun as well, many times longer than he was, its ears shorter than his.',
  },
  'song.1': {
    th: 'เสียงร้องมาจากหลังเนิน ทางที่ไม่เคยมีทางลง กระต่ายเดินตามเสียงนั้นไปเพราะมันเป็นเสียงเดียวที่ยังไม่ซ้ำ',
    en: 'The singing came from behind the hill, where there had never been a way down. The hare followed it because it was the only thing that was not repeating.',
  },
  'song.hare': {
    th: 'ใคร ใครอยู่ตรงนั้น ข้า ข้ามาแล้ว',
    en: 'Who, who\'s there? I\'m, I\'m coming.',
  },
  'song.2': {
    th: 'หญ้าแหวกออกเป็นทางให้ทีละก้าว และปิดตามหลังทีละก้าว',
    en: 'The grass parted for him one step at a time, and closed behind him one step at a time.',
  },
};
