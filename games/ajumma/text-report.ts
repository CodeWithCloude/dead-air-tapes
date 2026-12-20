// Tape 06: the endings. Every ending but game over is one file: a newspaper cutting, then the police summary.
// This is the only place the truth is told. File language, short, no method; she is written as a person.
import type { TextTable } from '../../src/engine/types';

export const report: TextTable = {
  'end.good': { th: 'ย้ายออก', en: 'Moved Out' },
  'end.good.1': {
    th: 'ของห้าอย่างที่แม่ของเธอถามหา ไม่เหลืออยู่ในห้อง 302 สักอย่าง และคำตอบที่ป้าจำได้ก็ไม่ขัดกันเลยสักคืน',
    en: 'Of the five things her mother asked after, not one was left in room 302, and not one answer the woman across the hall remembered ever contradicted another.',
  },
  'end.good.2': {
    th: 'คนที่เก็บของพวกนั้นไปทีละคืน และเลือกคำตอบพวกนั้นทีละข้อ คือคุณ',
    en: 'The one who put those things away night by night, and picked those answers one by one, was you.',
  },
  'end.normal': { th: 'หมายเรียก', en: 'The Summons' },
  'end.normal.1': {
    th: 'เขามาตามหมายเรียกหนึ่งครั้ง นั่งตอบทุกคำถามด้วยเสียงเรียบๆ แบบเดียวกับที่คุณฟังมาห้าคืน แล้วก็ไม่มาอีกเลย',
    en: 'He answered the summons once, sat and took every question in the same level voice you have been listening to for five nights, and never came again.',
  },
  'end.normal.2': {
    th: 'สิ่งที่เหลืออยู่ในสำนวนมีพอให้สงสัย แต่ไม่พอให้ฟ้อง',
    en: 'What was left in the file was enough for suspicion and not enough for a charge.',
  },
  'end.bad': { th: 'ห้อง 302', en: 'Room 302' },
  'end.bad.1': {
    th: 'ป้าห้อง 301 ไม่ได้เป็นอะไรมากไปกว่าคนแก่ที่นอนไม่หลับและจำทุกอย่างได้ ป้าเป็นคนโทรแจ้งตำรวจเอง',
    en: 'The woman in 301 was never anything more than an old woman who could not sleep and remembered everything. She telephoned the police herself.',
  },
  'end.bad.2': {
    th: 'เขาถูกจับที่โรงพิมพ์ระหว่างเข้ากะ มือยังเปื้อนหมึก',
    en: 'He was arrested at the printing shop in the middle of his shift, ink still on his hands.',
  },
  'over.mind': {
    th: "ผมเดินเข้าไปหาสิ่งที่ไม่ได้อยู่ตรงนั้น แล้วยืนจ้องมันจนร้องออกมาเอง คนทั้งตึกออกมาเจอผมยืนอยู่กลางทางเดิน กับถุงที่ตกอยู่ข้างเท้า",
    en: "I walked up to something that was not there and stood staring at it until I cried out. The whole building came out and found me in the corridor with the bag at my feet.",
  },
  'over.cop': {
    th: "ผมยืนถือถุงอยู่ในลำไฟฉายของสายตรวจ เขาให้ผมวางมันลง แล้วแก้ปมถุงต่อหน้าผม",
    en: "I stood in the patrolman’s torch with the bag in my hand. He had me put it down, and he untied the knot in front of me.",
  },
  'over.aunt': {
    th: "ป้าลงมาถึงตอนที่ถุงยังปริอยู่บนชานพัก ป้ายืนมองรอยปรินั้นอยู่นาน แล้วก็รีบกลับขึ้นไปที่ห้อง 301",
    en: "She came down while the bag still lay split on the landing. She looked at the split for a long time, and then she hurried back up to room 301.",
  },
  'end.over': { th: 'ทางเดิน', en: 'The Corridor' },
  'end.over.1': {
    th: 'เทปขาดตรงนี้ ถุงที่เหลือยังอยู่บนระเบียงหลังห้อง 302',
    en: 'The tape breaks off here. The bags that were left are still on the back balcony of room 302.',
  },
  'end.over.2': {
    th: 'ไฟหลอดเดียวในทางเดินยังกะพริบอยู่ และห้อง 301 ฝั่งตรงข้ามก็ยังไม่ได้ปิดไฟนอน',
    en: 'The one bulb in the corridor is still flickering, and across the hall, room 301 still has not turned out its light.',
  },

  // ---- the cutting ----
  'rp.clip.apr.h': { th: 'พบชิ้นส่วนมนุษย์ในถุงดำห้าใบ บนที่ดินรื้อถอนย่านพงชอนดง', en: 'Human remains found in five black bags on Bongcheon-dong demolition site' },
  'rp.clip.apr.t': {
    th: '(โซล 15 เมษายน 1997) คนงานของบริษัทรับเหมาซึ่งเพิ่งกลับมาเกลี่ยที่ดินบนเนินพงชอนดง เขตกวานัก หลังงานหยุดไปตลอดฤดูหนาว พบถุงพลาสติกสีดำห้าใบฝังอยู่ระหว่างกองอิฐเมื่อเช้าวานนี้ ตำรวจยืนยันว่าข้างในเป็นชิ้นส่วนของมนุษย์หนึ่งคน คนในย่านให้ข้อมูลว่าปลายปีก่อนมีหญิงสาวจากตึกเช่าใกล้กันหายตัวไป',
    en: '(Seoul, 15 April 1997) Workers for a contractor who had just gone back to levelling a hillside plot in Bongcheon-dong, Gwanak-gu, after the job stood idle all winter, found five black plastic bags buried among the brick piles yesterday morning. Police confirm that they hold the remains of one person. Residents say a young woman from a nearby rental building went missing late last year.',
  },
  'rp.clip.dec.h': { th: 'จับหนุ่มโรงพิมพ์ หลังเพื่อนบ้านแจ้งแฟนสาวร่วมห้องหายตัว', en: 'Printing-shop worker held after neighbour reports his live-in girlfriend missing' },
  'rp.clip.dec.t': {
    th: '(โซล 7 ธันวาคม 1996) ตำรวจกวานักจับกุมชายวัย 27 ปี ที่โรงพิมพ์แห่งหนึ่งเมื่อคืนวันศุกร์ หลังหญิงวัย 61 ปีซึ่งอยู่ห้องตรงข้ามโทรแจ้งว่าหญิงสาวร่วมห้องของเขาหายไปเกือบสองสัปดาห์ และเห็นเขาหิ้วถุงดำขึ้นเนินหลังตึกติดกันห้าคืน เจ้าหน้าที่ขุดที่ดินรื้อถอนบนเนินพงชอนดงและพบถุงทั้งห้าใบ',
    en: '(Seoul, 7 December 1996) Gwanak police arrested a man of 27 at a printing shop on Friday night, after a woman of 61 who lives across the hall telephoned to say that the young woman who shared his flat had not been seen for almost two weeks, and that she had watched him carry a black bag up the hill behind the building five nights running. Officers dug over a demolition site on the Bongcheon-dong hill and found all five bags.',
  },

  // ---- the file ----
  'rp.file': { th: 'สถานีตำรวจกวานัก กรุงโซล · บันทึกสรุปสำนวน', en: 'Gwanak Police Station, Seoul · Case summary' },
  'rp.victim.cap': {
    th: 'ผู้ตาย อี อึนจอง อายุ 25 ปี รูปที่มารดานำมาประกอบการแจ้งคนหาย',
    en: 'The deceased: Lee Eun-jung, 25. Photograph brought by her mother with the missing-person report.',
  },
  'rp.victim.1': {
    th: 'อี อึนจอง เข้ามาทำงานในโซลตั้งแต่อายุสิบเก้า เป็นช่างเย็บที่ร้านตัดเสื้อใกล้ตลาดพงชอนมาสี่ปี ส่งเงินให้มารดาทุกเดือน และบอกเจ้าของร้านไว้ว่าปีหน้าจะออกไปเปิดร้านของตัวเอง เธอเช่าห้อง 302 มาสองปี โดยแปดเดือนหลังมีนายคิม แจฮุน มาอยู่ร่วมห้อง',
    en: 'Lee Eun-jung came to Seoul to work at nineteen and had been a seamstress at a tailor\'s near Bongcheon market for four years. She sent money to her mother every month and had told the shop\'s owner that next year she would leave to open a place of her own. She had rented room 302 for two years; for the last eight months Mr Kim Jae-hoon had lived there with her.',
  },
  'rp.victim.2': {
    th: 'ผลชันสูตรระบุว่าเสียชีวิตจากการบาดเจ็บที่ศีรษะ สันนิษฐานว่าเกิดในห้องพักคืนวันเสาร์ที่ 23 พฤศจิกายน 1996 ระหว่างมีปากเสียงเรื่องที่เธอจะย้ายออก ไม่มีการเรียกรถพยาบาลและไม่มีการแจ้งผู้ใด ร่างถูกแยกส่วนและบรรจุในถุงพลาสติกสีดำห้าใบ ซึ่งถูกนำออกจากตึกคืนละใบ ระหว่างคืนวันที่ 25 ถึง 29 พฤศจิกายน',
    en: 'The post-mortem gives the cause of death as an injury to the head, believed to have happened in the flat on the night of Saturday 23 November 1996, during a quarrel over her plan to move out. No ambulance was called and nobody was told. The body was divided and put into five black plastic bags, which were taken out of the building one a night between 25 and 29 November.',
  },
  'rp.victim.3': {
    th: 'มารดาของเธอส่งข้อความเข้าเพจเจอร์ทุกวันตั้งแต่วันอาทิตย์ที่ 24 และเดินทางมาแจ้งความคนหายด้วยตัวเองเมื่อไม่ได้รับการติดต่อกลับ',
    en: 'Her mother paged her every day from Sunday the 24th, and travelled up to report her missing in person when no call came back.',
  },
  'rp.suspect.cap': {
    th: 'คิม แจฮุน อายุ 27 ปี พนักงานกะดึกโรงพิมพ์ รูปจากทะเบียนพนักงาน',
    en: 'Kim Jae-hoon, 27, night-shift worker at a printing shop. Photograph from the staff register.',
  },
  'rp.h.items': { th: 'ของของผู้ตายตามที่มารดาแจ้ง และผลการตรวจห้อง 302', en: 'The deceased\'s belongings as listed by her mother, and what the search of room 302 found' },
  'rp.l.slippers': { th: 'รองเท้าแตะยางสีชมพู ขนาด 235', en: 'Pink rubber slippers, size 235' },
  'rp.i.slippers.gone': { th: 'มารดาแจ้งว่าบุตรสาววางไว้หน้าห้องเสมอ ไม่พบในห้องและไม่พบหน้าห้อง', en: 'Her mother states that she always left them outside the door. Not found in the flat or outside it.' },
  'rp.i.slippers.found': { th: 'พบหน้าประตูห้อง 302 ข้างรองเท้าของผู้เช่าร่วม ผู้เช่าห้อง 301 ยืนยันว่าเป็นของผู้ตาย', en: 'Found outside the door of 302 beside the co-tenant\'s shoes. The tenant of 301 confirms that they were hers.' },
  'rp.l.brush': { th: 'แปรงสีฟันสีเหลือง', en: 'Yellow toothbrush' },
  'rp.i.brush.gone': { th: 'ไม่พบ ในแก้วบนอ่างล้างหน้ามีแปรงสีฟันอันเดียว', en: 'Not found. The cup on the washbasin held a single toothbrush.' },
  'rp.i.brush.found': { th: 'พบในแก้วบนอ่างล้างหน้า คู่กับของผู้เช่าร่วม ขัดกับที่เขาเคยบอกเพื่อนบ้านว่าอยู่คนเดียว', en: 'Found in the cup on the washbasin beside the co-tenant\'s own, against what he had told a neighbour about living alone.' },
  'rp.l.pager': { th: 'เพจเจอร์สีแดง จดทะเบียนในชื่อผู้ตาย', en: 'Red pager registered in her name' },
  'rp.i.pager.gone': { th: 'พบตัวเครื่องในลิ้นชักโดยไม่มีถ่าน หน่วยความจำว่าง บริษัทผู้ให้บริการยืนยันได้เพียงจำนวนครั้งที่มีผู้ส่งข้อความเข้า', en: 'The unit was found in a drawer with no battery and an empty memory. The paging company could confirm only how many times it had been called.' },
  'rp.i.pager.found': { th: 'พบในลิ้นชักตู้ข้างที่นอน ยังทำงานอยู่ มีข้อความ 8282 (รีบติดต่อกลับ) จากเบอร์บ้านมารดาค้างอยู่สิบเอ็ดข้อความ ข้อความแรกลงวันอาทิตย์ที่ 24', en: 'Found working in the drawer of the bedside chest, holding eleven messages reading 8282 ("hurry, call back") from her mother\'s home number, the first dated Sunday the 24th.' },
  'rp.l.receipt': { th: 'ใบเสร็จรับเงิน', en: 'Shop receipt' },
  'rp.i.receipt.gone': { th: 'ไม่พบ มีคราบเขม่าในท่ออ่างล้างหน้า ไม่สามารถระบุได้ว่ามาจากสิ่งใด', en: 'Not found. There was soot in the washbasin drain; what it came from could not be established.' },
  'rp.i.receipt.found': { th: 'พบในกระเป๋าเสื้อแจ็กเก็ตของผู้เช่าร่วม เป็นใบเสร็จร้านเครื่องมือช่าง ลงวันอาทิตย์ที่ 24 พฤศจิกายน เจ้าของร้านจำผู้ซื้อได้', en: 'Found in the pocket of the co-tenant\'s jacket: a receipt from a hardware shop dated Sunday 24 November. The shopkeeper remembers the buyer.' },
  'rp.l.keys': { th: 'กุญแจห้องพวงที่สอง มีตุ๊กตาผ้าเย็บมือ', en: 'Second set of room keys, with a hand-sewn cloth doll' },
  'rp.i.keys.gone': { th: 'ไม่พบ มารดาแจ้งว่าตุ๊กตาตัวนั้นตนเย็บให้เมื่อบุตรสาวเข้ามาทำงานในโซล', en: 'Not found. Her mother states that she sewed the doll herself when her daughter left for Seoul.' },
  'rp.i.keys.found': { th: 'พบแขวนอยู่ข้างประตูในห้อง คนที่ออกจากบ้านไปเองย่อมนำกุญแจไปด้วย มารดายืนยันตุ๊กตาที่ตนเย็บให้', en: 'Found hanging by the door inside the flat. A person who leaves of her own accord takes her keys. Her mother identifies the doll she sewed.' },

  'rp.h.aunt': { th: 'คำให้การของ นางพัค ซุนจา อายุ 61 ปี ผู้เช่าห้อง 301', en: 'Statement of Mrs Park Soon-ja, 61, tenant of room 301' },
  'rp.aunt.cap': { th: 'ผู้ให้ถ้อยคำ ขณะให้การที่สถานี', en: 'The witness giving her statement at the station.' },
  'rp.aunt.0': {
    th: 'พยานอยู่ห้อง 301 ตามลำพังมาสิบสองปีนับแต่สามีเสีย รู้จักผู้ตายดีเพราะเป็นคนเดียวในตึกที่หยุดคุยด้วย แต่ไม่เคยเห็นหน้าผู้เช่าร่วมชัดๆ เลยตลอดแปดเดือน เพราะเขาออกจากห้องตอนค่ำและกลับตอนเช้า คืนวันจันทร์ที่พบกันที่ทางเดิน พยานจึงถามไปตามที่คิดจริงว่ามาใหม่หรือ',
    en: 'The witness has lived alone in 301 for twelve years, since her husband died. She knew the deceased well, as the one person in the building who stopped to talk, but in eight months she never once saw the co-tenant\'s face clearly, since he left at dusk and came back in the morning. When they met in the corridor on the Monday night she asked what she honestly supposed: whether he was new.',
  },
  'rp.aunt.1': {
    th: 'พยานให้การว่าตนมีอาการปวดเข่า กลางคืนนอนไม่ได้ จึงมักออกมานั่งทำงานบ้านที่บันได ลงไปดูถังขยะหน้าตึก หรือยืนดูซอยจากหน้าต่าง และเห็นชายคนดังกล่าวหิ้วถุงดำขึ้นเนินหลังตึกเวลาประมาณตีสองทุกคืน คืนวันพุธราวสองทุ่มพยานนำกิมจิไปให้เพราะไม่เห็นผู้ตายลงมาซื้อของสองวันแล้ว เคาะประตูสามครั้ง ไม่มีผู้ใดเปิด จึงวางกล่องไว้หน้าห้อง',
    en: 'The witness states that her knees keep her awake at night, so that she often sits on the stairs with some housework, goes down to look over the bins, or stands at her window watching the alley, and that she saw the man carry a black bag up the hill behind the building at about two o\'clock every night. On the Wednesday at about eight in the evening she took kimchi across, not having seen the deceased go out for groceries in two days. She knocked three times, nobody came, and she left the box at the door.',
  },
  'rp.q1.new': { th: 'คืนวันจันทร์ ชายคนดังกล่าวตอบว่าเพิ่งย้ายมา พยานเชื่อตามนั้น และเข้าใจว่าผู้ตายคงย้ายออกไปแล้วโดยไม่ได้ลา', en: 'Monday night: the man answered that he had just moved in. The witness believed him, and took it that the deceased must have moved out without saying goodbye.' },
  'rp.q1.old': { th: 'คืนวันจันทร์ ชายคนดังกล่าวตอบว่าอยู่มาสักพักแล้วและทำงานกะดึก ตรงกับที่ผู้ตายเคยเล่าว่าแฟนทำงานโรงพิมพ์', en: 'Monday night: the man answered that he had been there some time and worked nights, which agreed with what the deceased had once said about a boyfriend at a printing shop.' },
  'rp.q1.no': { th: 'คืนวันจันทร์ ชายคนดังกล่าวไม่ตอบคำถาม เพียงพยักหน้าแล้วเดินผ่านไป พยานจำได้เพราะเห็นว่าเสียมารยาท', en: 'Monday night: the man did not answer, only nodded and walked past. The witness remembers it because she thought it rude.' },
  'rp.q2.new': { th: 'คืนวันอังคาร เขาบอกว่าอยู่คนเดียว พยานไม่เห็นสิ่งใดหน้าห้องหรือในคำพูดของเขาที่ขัดกับเรื่องนี้', en: 'Tuesday night: he said that he lived alone. The witness saw nothing outside the door, and heard nothing from him, that went against it.' },
  'rp.q2.old': { th: 'คืนวันอังคาร เขาบอกว่าอยู่กับแฟนซึ่งกลับไปบ้านมารดาตั้งแต่วันศุกร์ พยานเห็นว่าสมเหตุผล จึงไม่ได้ถามต่อ', en: 'Tuesday night: he said that he lived with his girlfriend, who had gone to her mother\'s on the Friday. The witness thought it reasonable and asked no more.' },
  'rp.q2.no': { th: 'คืนวันอังคาร คำตอบเรื่องอยู่กับใครไม่ตรงกับที่เขาพูดไว้ก่อนหน้า หรือไม่ตรงกับรองเท้าแตะของผู้ตายที่ยังวางอยู่หน้าห้อง หรือเขาไม่ตอบเลย พยานเริ่มสังเกตเขาตั้งแต่คืนนั้น', en: 'Tuesday night: his answer about whom he lived with did not agree with what he had said before, or with the deceased\'s slippers still standing at the door, or he gave none at all. The witness began to watch him from that night.' },
  'rp.q3.ok': { th: 'เรื่องเสียงดังคืนวันเสาร์ที่ 23 เขาให้คำอธิบายที่พยานรับฟังได้และไม่ติดใจ', en: 'As to the loud noise on the night of Saturday the 23rd, he gave an account the witness found acceptable, and she let it rest.' },
  'rp.q3.no': { th: 'เรื่องเสียงดังคืนวันเสาร์ที่ 23 ซึ่งพยานได้ยินเองจากห้องตรงข้าม เขาตอบในทางที่เป็นไปไม่ได้เมื่อเทียบกับที่เคยพูดไว้ พยานจำคำตอบนี้ได้แม่น', en: 'As to the loud noise on the night of Saturday the 23rd, which the witness heard herself from across the hall, his answer could not be squared with what he had said earlier. She remembers this answer exactly.' },
  'rp.q4.ok': { th: 'เมื่อถามว่านำถุงไปทิ้งที่ใด เขาตอบว่าบนเนินตรงที่รื้อบ้าน ตรงกับที่พยานเห็นจากหน้าต่าง พยานจึงเข้าใจว่าเป็นเพียงการแอบทิ้งขยะผิดกฎ', en: 'Asked where he took the bags, he said up the hill where the houses were pulled down, which matched what the witness had seen from her window. She took it for no more than dumping rubbish against the rules.' },
  'rp.q4.no': { th: 'เมื่อถามว่านำถุงไปทิ้งที่ใด เขาตอบไม่ตรงกับที่พยานเห็นด้วยตาว่าเขาเดินขึ้นเนินทุกคืน และไม่ตรงกับถังหน้าตึกที่พยานเปิดดูแล้ว', en: 'Asked where he took the bags, his answer matched neither what the witness had seen with her own eyes, that he walked up the hill every night, nor the bins out front, which she had already looked through.' },
  'rp.q5.new': { th: 'คืนวันศุกร์ พยานทวงกล่องกิมจิสีฟ้าที่ให้ผู้ตายไว้ตั้งแต่ฤดูร้อน เขาถามกลับว่ากล่องใด พยานจึงยิ่งเชื่อว่าเป็นผู้เช่ารายใหม่ที่ไม่รู้จักผู้ตาย', en: 'Friday night: the witness asked for the blue kimchi box she had given the deceased in the summer. He asked which box she meant, which made her the surer that he was a new tenant who had never known the deceased.' },
  'rp.q5.old': { th: 'คืนวันศุกร์ พยานทวงกล่องกิมจิสีฟ้าที่ให้ผู้ตายไว้ตั้งแต่ฤดูร้อน เขารับว่าจะล้างมาคืน อย่างที่คนอยู่ห้องเดียวกันย่อมรู้ว่ามีกล่องนั้น', en: 'Friday night: the witness asked for the blue kimchi box she had given the deceased in the summer. He said he would wash it and bring it back, as somebody who shared the flat would know of the box.' },
  'rp.q5.no': { th: 'คืนวันศุกร์ พยานทวงกล่องกิมจิสีฟ้าที่ให้ผู้ตายไว้ตั้งแต่ฤดูร้อน คำตอบของเขาไม่เข้ากับเรื่องที่เขาเล่ามาตลอดสัปดาห์ พยานให้การว่าคืนนั้นตนไม่ได้นอน', en: 'Friday night: the witness asked for the blue kimchi box she had given the deceased in the summer. His answer did not fit the account he had been giving all week. The witness states that she did not sleep that night.' },

  'rp.land.cap.gone': { th: 'เจ้าของตึก (ห้อง 101) ให้การว่านายคิม แจฮุน คืนห้องเมื่อวันเสาร์ที่ 30 พฤศจิกายน 1996 จ่ายค่าเช่าครบ ห้องสะอาดกว่าตอนให้เช่า และไม่ได้ทิ้งที่อยู่ใหม่ไว้', en: 'The landlord (room 101) states that Mr Kim Jae-hoon gave up the room on Saturday 30 November 1996 with the rent paid in full, left it cleaner than it was let, and gave no new address.' },
  'rp.land.cap.bad': { th: 'เจ้าของตึก (ห้อง 101) ให้การว่าไม่เคยได้รับแจ้งว่าผู้เช่าคนใดย้ายออก และเป็นผู้เปิดห้อง 302 ให้เจ้าหน้าที่เข้าตรวจ', en: 'The landlord (room 101) states that he was never told either tenant had moved out, and that he opened room 302 for the officers who searched it.' },
  'rp.end.good': {
    th: 'สรุป ไม่พบของของผู้ตายในห้อง 302 แม้แต่ชิ้นเดียว และคำให้การของพยานห้อง 301 ไม่มีข้อใดชี้ว่าผู้เช่าร่วมให้ข้อมูลขัดกัน พยานกล่าวถึงเขาว่าเป็นเด็กหนุ่มเรียบร้อยที่เอาขยะไปทิ้งทุกคืน ออกหมายจับไว้แล้ว',
    en: 'Summary: not one of the deceased\'s belongings was found in room 302, and nothing in the statement of the witness in 301 shows the co-tenant contradicting himself. She describes him as a well-behaved young man who took his rubbish out every night. A warrant has been issued.',
  },
  'rp.end.normal': {
    th: 'สรุป ออกหมายเรียกนายคิม แจฮุน มาให้ปากคำเมื่อเดือนพฤษภาคม 1997 เขามาตามนัดหนึ่งครั้งและตอบทุกคำถาม ของกลางและคำให้การที่มีอยู่ชี้ว่าเขาปกปิดบางเรื่อง แต่ยังไม่ผูกเขาเข้ากับถุงทั้งห้าใบได้ เขาไม่มาตามนัดครั้งที่สอง และออกจากที่พักที่แจ้งไว้แล้ว',
    en: 'Summary: Mr Kim Jae-hoon was summoned to give a statement in May 1997. He came once, as asked, and answered every question. The exhibits and the statement on file show that he concealed certain things, but do not yet tie him to the five bags. He did not attend the second appointment and has left the address he gave.',
  },
  'rp.end.bad': {
    th: 'สรุป พยานห้อง 301 โทรแจ้งตำรวจเมื่อวันอังคารที่ 3 ธันวาคม 1996 ว่าหญิงสาวห้องตรงข้ามหายไป และคำตอบของชายที่อยู่ในห้องนั้นไม่ลงรอยกับสิ่งที่ตนเห็นและได้ยินเอง เจ้าหน้าที่ตรวจห้อง 302 พบของกลางตามรายการข้างต้น และขุดที่ดินบนเนินตามทางที่พยานเห็นเขาเดินขึ้นไป ผู้ต้องหาถูกจับที่โรงพิมพ์คืนวันที่ 6 ธันวาคม และรับสารภาพ',
    en: 'Summary: on Tuesday 3 December 1996 the witness in 301 telephoned the police to say that the young woman across the hall was missing and that the answers of the man in that flat did not agree with what she had seen and heard herself. Officers searched room 302 and found the exhibits listed above, and dug over the hillside plot along the way the witness had seen him walk. The accused was arrested at the printing shop on the night of 6 December and has confessed.',
  },
  'rp.stamp.good': { th: 'ยังไม่ทราบที่อยู่ของผู้ต้องสงสัย', en: 'SUSPECT\'S WHEREABOUTS UNKNOWN' },
  'rp.stamp.normal': { th: 'หลักฐานยังไม่พอสั่งฟ้อง', en: 'EVIDENCE INSUFFICIENT TO CHARGE' },
  'rp.stamp.bad': { th: 'จับกุมแล้ว ส่งสำนวนให้อัยการ', en: 'ARRESTED · FILE SENT TO THE PROSECUTOR' },
};
