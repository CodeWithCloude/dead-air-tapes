// Tape 06: the box, the rooms, the things in them and the puzzles. Thai is written first; English is the same line.
import type { TextTable } from '../../src/engine/types';

export const rooms: TextTable = {
  title: { th: 'ป้า', en: 'Ajumma' },
  tagline: { th: 'ตีสอง ถุงดำหนึ่งใบ กับป้าห้องตรงข้ามที่เหมือนไม่เคยหลับ', en: 'Two in the morning, one black bag, and the woman across the hall who never seems to sleep.' },
  synopsis: {
    th: 'โซล ปลายปี 1996 เขตห้ามทิ้งขยะด้วยถุงดำมาได้ปีกว่าแล้ว แต่ผมยังมีถุงดำอยู่ห้าใบบนระเบียงหลังห้อง ผมถือลงบันไดได้ทีละใบ เลยต้องแอบเอาขึ้นไปทิ้งบนเนินคืนละใบจนกว่าจะหมด โดยไม่ให้ป้าห้อง 301 รู้ ซึ่งคงจะง่ายกว่านี้มาก ถ้าป้าเป็นคนที่หลับเป็นเวลาเหมือนคนอื่นเขา',
    en: 'Seoul, late 1996. The district banned black rubbish bags more than a year ago, and I still have five of them on the back balcony. I can carry one down the stairs at a time, so it has to be one a night, up the hill, without the woman in 301 finding out, which would be a good deal simpler if she kept the hours other people keep.',
  },
  notes: {
    th: 'ถูกเฝ้ามองและถูกซักถาม มีภาพคนยืนนิ่งจ้องกล้อง มีตัวเลือกที่จับเวลา มีการพูดถึงความตายและความรุนแรง ไม่มีภาพเลือดหรือศพ',
    en: 'Being watched and questioned, a figure standing still and staring at the camera, timed choices, talk of a death and of violence. No blood and no body is shown.',
  },
  retry: { th: 'เริ่มคืนนี้ใหม่', en: 'This night again' },
  'who.aunt': { th: 'ป้า', en: 'Ajumma' },
  'who.cop': { th: 'สายตรวจ', en: 'Patrolman' },
  'night.1': { th: 'คืนวันจันทร์', en: 'Monday night' },
  'night.2': { th: 'คืนวันอังคาร', en: 'Tuesday night' },
  'night.3': { th: 'คืนวันพุธ', en: 'Wednesday night' },
  'night.4': { th: 'คืนวันพฤหัส', en: 'Thursday night' },
  'night.5': { th: 'คืนวันศุกร์', en: 'Friday night' },

  'scene.room': { th: 'ห้อง 302', en: 'Room 302' },
  'scene.bath': { th: 'ห้องน้ำ', en: 'Bathroom' },
  'scene.balcony': { th: 'ระเบียงหลังห้อง', en: 'Back balcony' },
  'scene.corridor': { th: 'ทางเดินชั้นสาม', en: 'Third-floor corridor' },
  'scene.front': { th: 'โถงชั้นล่าง', en: 'Ground-floor entrance' },
  'scene.alley': { th: 'ซอยขึ้นเนิน', en: 'The alley uphill' },
  'scene.lot': { th: 'ที่ดินรื้อถอน', en: 'The demolition lot' },

  // ---- room 302 ----
  'hs.door': { th: 'ประตูห้อง', en: 'Front door' },
  'hs.jacket': { th: 'เสื้อแจ็กเก็ต', en: 'Jacket' },
  'hs.keys': { th: 'ที่แขวนกุญแจ', en: 'Key hooks' },
  'hs.kitchen': { th: 'ครัว', en: 'Kitchenette' },
  'hs.table': { th: 'โต๊ะเตี้ย', en: 'Low table' },
  'hs.bedding': { th: 'ที่นอน', en: 'Bedding' },
  'hs.drawer': { th: 'ตู้ข้างที่นอน', en: 'Bedside chest' },
  'door.nobag': {
    th: 'ผมจับลูกบิดแล้วก็ปล่อย เพราะออกไปมือเปล่าตอนตีสองก็ไม่ได้อะไรขึ้นมา ถุงของคืนนี้ยังวางอยู่ที่ระเบียง ผมควรไปหยิบมันมาก่อน',
    en: 'I take hold of the knob and let go again, because going out empty-handed at two in the morning gets nothing done. Tonight\'s bag is still on the balcony, and I ought to fetch it first.',
  },
  'jacket.look': {
    th: 'แจ็กเก็ตตัวที่ผมใส่ไปทำงานทุกคืน แขวนไว้หลังประตูเพราะห้องนี้ไม่มีตู้เสื้อผ้า มันยังมีกลิ่นหมึกจากโรงพิมพ์ติดอยู่ที่ปลายแขน ซักกี่ครั้งก็ไม่ออก',
    en: 'The jacket I wear to work every night, hung on the back of the door because this room has no wardrobe. The cuffs still smell of ink from the printing shop, and no amount of washing gets it out.',
  },
  'rc.1': {
    th: 'ตอนขยับเสื้อ ผมได้ยินเสียงกระดาษในกระเป๋าข้างซ้าย ล้วงออกมาเป็นใบเสร็จแผ่นเล็กๆ ที่ยับจนเป็นก้อน หมึกก๊อบปี้เลอะจนอ่านไม่ออกแล้วว่าซื้ออะไร ผมจำได้แค่ว่าร้านนั้นเปิดวันอาทิตย์',
    en: 'When I move the jacket I hear paper in the left pocket, and what comes out is a small receipt crumpled into a ball. The carbon ink has smeared until nobody could read what was bought. All I remember is that the shop was open on a Sunday.',
  },
  'rc.burn': { th: 'จุดไฟเผาในอ่างล้างหน้า', en: 'Burn it in the washbasin' },
  'rc.back': { th: 'ยัดกลับเข้ากระเป๋า', en: 'Push it back into the pocket' },
  'rc.burn.1': {
    th: 'ผมเอามันไปวางในอ่างล้างหน้าแล้วจุดไฟแช็ก กระดาษบางแบบนั้นไหม้หมดก่อนผมจะนับถึงสิบ ผมเปิดน้ำไล่ขี้เถ้าลงท่อ แล้วเช็ดอ่างอีกรอบจนไม่เหลือคราบดำ',
    en: 'I lay it in the washbasin and flick the lighter. Paper that thin is gone before I can count to ten. I run the tap until the ash is down the drain, then wipe the basin once more until no black is left.',
  },
  'rc.back.1': {
    th: 'ผมยัดมันกลับเข้าไปที่เดิม กระดาษแผ่นเท่านี้คงไม่มีใครมาล้วงดู และผมก็ไม่อยากจุดไฟในห้องตอนตีสอง',
    en: 'I push it back where it was. Nobody is going to go through a pocket for a scrap this size, and I would rather not light a fire in the flat at two in the morning.',
  },
  'jacket.done': { th: 'กระเป๋าเสื้อว่างแล้วทั้งสองข้าง ผมล้วงดูอีกทีให้แน่ใจ', en: 'Both pockets are empty now. I put a hand in again to be sure.' },
  'keys.look': {
    th: 'ที่แขวนกุญแจข้างประตูมีอยู่สองพวง พวงของผมมีแต่ห่วงเหล็กกับลูกกุญแจ ส่วนอีกพวงมีตุ๊กตาผ้าตัวเล็กห้อยอยู่ ผมหยิบแต่พวงของผมทุกคืน',
    en: 'Two bunches hang on the hooks by the door. Mine is a steel ring and keys, nothing else. The other has a small cloth doll on it. I only ever take mine.',
  },
  'ky.1': {
    th: 'คืนนี้ผมยืนมองพวงที่มีตุ๊กตานานกว่าทุกคืน ตุ๊กตาเย็บมือ ตาเป็นด้ายสีดำสองจุด มีกระดิ่งเม็ดเล็กที่ดังทุกครั้งที่ประตูปิดแรง มันแขวนอยู่ตรงนี้ข้างพวงของผมมาตั้งแต่ผมจำได้',
    en: 'Tonight I stand looking at the bunch with the doll longer than on any other night. It is hand sewn, with two stitches of black thread for eyes, and a tiny bell that rings whenever the door shuts hard. It has hung there beside mine for as long as I can remember.',
  },
  'ky.take': { th: 'ใส่กระเป๋า เอาไปทิ้งพร้อมถุง', en: 'Pocket it, to go with the bag' },
  'ky.leave': { th: 'ปล่อยไว้ที่เดิม', en: 'Leave it where it is' },
  'ky.take.1': {
    th: 'ผมปลดมันลงจากตะขอแล้วกำไว้ในมือจนกระดิ่งเงียบ ก่อนจะหย่อนลงกระเป๋ากางเกง ตะขอตัวนั้นว่างเป็นครั้งแรก และผนังตรงนั้นก็ดูกว้างขึ้นมาอย่างประหลาด',
    en: 'I lift it off the hook and close my hand round it until the bell is quiet, then drop it in my trouser pocket. That hook is empty for the first time, and the wall there looks oddly wider.',
  },
  'ky.leave.1': { th: 'ผมปล่อยมันแขวนไว้อย่างนั้น กุญแจสองพวงในห้องหนึ่งห้องก็ไม่ใช่เรื่องแปลกอะไร', en: 'I leave it hanging. Two bunches of keys in one flat is nothing strange.' },
  'keys.gone': { th: 'เหลือแต่พวงของผมพวงเดียว กับตะขอว่างอีกสี่ตัว', en: 'Only my own bunch is left, and four empty hooks.' },
  'kitchen.look': {
    th: 'ครัวมีเตาแก๊สหัวเดียว หม้อหุงข้าว กับตู้เย็นเตี้ยๆ ที่ผมไม่ได้เปิดมาหลายวันแล้ว เพราะผมไม่ค่อยหิว อ่างล้างจานแห้งสนิทและคว่ำจานไว้ใบเดียว',
    en: 'A single gas ring, a rice cooker, and a low fridge I have not opened in days, since I am not hungry much. The sink is bone dry, with one plate turned over to drain.',
  },
  'kitchen.box': {
    th: 'กล่องกิมจิของป้าวางอยู่บนตู้เย็น ผมยังไม่ได้เปิดฝา กลิ่นมันออกมาเองนิดหน่อย และเป็นกลิ่นเดียวในห้องนี้ที่ไม่ใช่กลิ่นน้ำยาล้างห้องน้ำ',
    en: 'Her box of kimchi sits on top of the fridge. I have not taken the lid off. A little of the smell gets out on its own, the one smell in this flat that is not bathroom cleaner.',
  },
  'table.look': {
    th: 'โต๊ะเตี้ยสีแดงที่ใช้กินข้าว ตอนนี้ไม่มีอะไรวางอยู่เลย ผมเช็ดมันไปเมื่อวานซืน แล้วก็เช็ดอีกเมื่อวาน',
    en: 'The low red table for meals, with nothing on it at all now. I wiped it the day before yesterday, and again yesterday.',
  },
  'bedding.look': {
    th: 'ผ้านวมกับฟูกพับเก็บไว้ชิดผนังอย่างที่ควรทำทุกเช้า ช่วงนี้ผมนอนบนพื้นเสื่อน้ำมันเฉยๆ มากกว่า เพราะกางออกแล้วมันกว้างเกินไปสำหรับคนเดียว',
    en: 'The quilt and mattress are folded against the wall the way they should be every morning. These days I mostly lie on the bare linoleum, since unfolded it is too wide for one.',
  },
  'drawer.look': {
    th: 'ตู้ไม้ใบเล็กข้างที่นอน มีลิ้นชักเดียว ผมไม่ค่อยได้เปิดเพราะของข้างในไม่ใช่ของที่ผมใช้',
    en: 'A small wooden chest by the bedding, with one drawer. I seldom open it, as what is inside is nothing I use.',
  },
  'pg.1': {
    th: 'เสียงสั่นมาจากในนี้ ผมดึงลิ้นชักออก ข้างในมีเพจเจอร์สีแดงวางอยู่ข้างผ้าเช็ดหน้าที่พับไว้ มันสั่นจนเลื่อนไปชนขอบไม้ทีละนิด แล้วก็หยุด แล้วก็สั่นอีก',
    en: 'The buzzing comes from in here. I pull the drawer out, and a red pager lies beside a folded handkerchief. It shakes itself a little way towards the wooden edge, stops, and shakes again.',
  },
  'pg.read': { th: 'ดูหน้าจอ', en: 'Look at the screen' },
  'pg.kill': { th: 'ถอดถ่านออก', en: 'Take the battery out' },
  'pg.leave': { th: 'ปิดลิ้นชัก', en: 'Shut the drawer' },
  'pg.read.1': {
    th: 'หน้าจอเล็กๆ ขึ้นเลข 8282 ค้างอยู่ กดเลื่อนลงไปก็เป็น 8282 อีก และอีก ผมนับได้สิบเอ็ดครั้ง ทั้งหมดมาจากเบอร์เดียวกัน ส่วนข้อความเก่าสุดที่ยังไม่ถูกลบเป็นเลขสามตัว 486 ซึ่งผมเป็นคนส่งเองเมื่อนานมาแล้ว',
    en: 'The little screen shows 8282. I scroll down and it is 8282 again, and again; I count eleven, all from the same number. The oldest message not yet wiped is three digits, 486, and I sent that one myself a long time ago.',
  },
  'pg.kill.1': {
    th: 'ผมแงะฝาหลังแล้วเขี่ยถ่านออกมา เสียงสั่นขาดไปกลางคัน ห้องเงียบลงจนได้ยินเสียงตู้เย็น ผมวางเครื่องกลับลงข้างผ้าเช็ดหน้า แล้วเอาถ่านใส่กระเป๋าไว้',
    en: 'I prise the back off and flick the battery out. The buzz stops in the middle, and the room goes quiet enough to hear the fridge. I lay the thing back beside the handkerchief and keep the battery in my pocket.',
  },
  'pg.leave.1': { th: 'ผมดันลิ้นชักกลับเข้าไป ไม้หนาขนาดนี้ก็ยังกั้นเสียงสั่นไม่ค่อยอยู่', en: 'I push the drawer back in. Wood this thick still does not do much against the buzzing.' },
  'drawer.dead': { th: 'เพจเจอร์นอนนิ่งอยู่ข้างผ้าเช็ดหน้า หน้าจอเป็นสีเทาเปล่าๆ', en: 'The pager lies still beside the handkerchief, its screen a blank grey.' },

  // ---- bathroom ----
  'hs.cup': { th: 'แก้วแปรงสีฟัน', en: 'Toothbrush cup' },
  'hs.mirror': { th: 'กระจก', en: 'Mirror' },
  'hs.sink': { th: 'อ่างล้างหน้า', en: 'Washbasin' },
  'hs.basin': { th: 'กะละมัง', en: 'Plastic basin' },
  'cup.look': { th: 'แก้วพลาสติกขุ่นๆ บนขอบอ่าง ผมแปรงฟันก่อนไปทำงานทุกค่ำ', en: 'A cloudy plastic cup on the edge of the basin. I brush my teeth every evening before work.' },
  'br.1': {
    th: 'ในแก้วมีแปรงสีฟันสองอัน สีเขียวกับสีเหลือง พิงกันคนละฝั่งของปากแก้ว อันสีเหลืองขนบานออกจนแทบไม่เป็นรูปแปรงแล้ว',
    en: 'Two toothbrushes in the cup, a green and a yellow, leaning on opposite sides of the rim. The yellow one has bristles splayed almost out of the shape of a brush.',
  },
  'br.take': { th: 'ทิ้งอันสีเหลืองลงถัง', en: 'Throw the yellow one out' },
  'br.leave': { th: 'ปล่อยไว้', en: 'Leave it' },
  'br.take.1': {
    th: 'อันนี้ขนบานแล้ว ผมหยิบมันออกมาห่อกระดาษชำระสองทบ แล้วหย่อนลงถุงขยะใบเล็กที่จะเอาไปทิ้งถังหน้าตึกตามกฎ แก้วใบนั้นโล่งขึ้นเยอะ',
    en: 'The bristles on this one are done for. I take it out, wrap it in two folds of tissue and drop it into the small bag that goes in the bin out front, by the rules. The cup looks a good deal emptier.',
  },
  'br.leave.1': { th: 'ผมปล่อยมันไว้อย่างนั้น แปรงสองอันในแก้วใบเดียวก็ไม่ได้กินที่อะไร', en: 'I leave it as it is. Two brushes in one cup take up no room to speak of.' },
  'cup.one': { th: 'เหลือแปรงสีเขียวของผมอันเดียว ยืนเอียงอยู่ในแก้ว', en: 'Only my green one is left, leaning in the cup.' },
  'mirror.look': {
    th: 'กระจกบานนี้แขวนเอียงมาตั้งแต่ก่อนผมย้ายเข้า จากตรงที่ผมยืนมันสะท้อนให้เห็นแต่กระเบื้องผนังฝั่งตรงข้าม ซึ่งก็ดีแล้ว เพราะช่วงนี้ผมนอนน้อยจนไม่อยากเห็นหน้าตัวเอง',
    en: 'This mirror has hung crooked since before I moved in. From where I stand it shows only the tiles of the wall opposite, which suits me; I have slept so little lately that I would rather not see my face.',
  },
  'sink.look': {
    th: 'อ่างล้างหน้าเป็นของที่สะอาดที่สุดในห้องนี้ ผมขัดมันไปสามรอบ ทั้งตัวอ่าง ขอบ และท่อข้างใต้ กลิ่นน้ำยายังไม่จางเลยทั้งที่เปิดหน้าต่างไว้ทั้งวัน',
    en: 'The washbasin is the cleanest thing in the flat. I have scrubbed it three times: the bowl, the rim, the pipe underneath. The smell of the cleaner has not faded, though the window stood open all day.',
  },
  'basin.look': { th: 'กะละมังแดงกับขันน้ำ ผมล้างแล้วคว่ำตากไว้ แต่มันก็ยังมีน้ำขังก้นอยู่นิดหนึ่งทุกที', en: 'The red basin and its scoop. I washed them and turned them over to dry, yet there is always a little water left standing in the bottom.' },

  // ---- balcony ----
  'hs.bags': { th: 'ถุงดำ', en: 'Black bags' },
  'hs.jars': { th: 'ไหกิมจิ', en: 'Kimchi jars' },
  'hs.rack': { th: 'ราวตากผ้า', en: 'Laundry rack' },
  'hs.bwindow': { th: 'หน้าต่างระเบียง', en: 'Balcony windows' },
  'bag.take.1': {
    th: 'ผมเลือกใบที่อยู่ใกล้ประตูที่สุด จับตรงปมแล้วยกขึ้น มันหนักกว่าที่คิดไว้ หนักแบบที่ต้องเปลี่ยนมือกลางบันไดแน่ๆ อากาศบนระเบียงเย็นจนถุงเย็นเฉียบติดมือ',
    en: 'I pick the one nearest the door, take it by the knot and lift. It is heavier than I thought, the kind of heavy that will have me changing hands halfway down the stairs. The air out here is so cold the plastic is icy to hold.',
  },
  'bag.take.2': {
    th: 'เหลือสี่ใบ ผมยกใบถัดมา น้ำหนักพอๆ กับเมื่อคืน แต่คืนนี้ไหล่ผมรู้ล่วงหน้าแล้วว่าจะเจออะไร',
    en: 'Four left. I lift the next one, about the weight of last night\'s, only tonight my shoulder knows what is coming.',
  },
  'bag.take.3': {
    th: 'เหลือสามใบ ใบนี้เล็กกว่าสองใบแรกแต่กลับถือยากกว่า เพราะน้ำหนักมันไปกองอยู่ข้างเดียว ผมต้องหิ้วด้วยสองมือ',
    en: 'Three left. This one is smaller than the first two and harder to carry, since the weight all sits to one side. I have to use both hands.',
  },
  'bag.take.4': {
    th: 'เหลือสองใบ ผมหยิบใบที่เบากว่าก่อน เก็บใบสุดท้ายไว้คืนพรุ่งนี้ เข่าผมเริ่มเจ็บจากการขึ้นเนินมาสามคืนติด',
    en: 'Two left. I take the lighter one and keep the last for tomorrow. My knees have begun to ache from three nights of that hill.',
  },
  'bag.take.5': {
    th: 'ใบสุดท้ายเป็นใบที่หนักที่สุด ผมรู้มาตั้งแต่วันที่มัดปากถุง ถึงได้เก็บมันไว้ท้ายสุด ระเบียงที่ไม่มีถุงเหลือดูกว้างกว่าที่ผมจำได้ และมีแต่ไหกับราวตากผ้าเหมือนระเบียงห้องอื่น',
    en: 'The last one is the heaviest. I have known that since the day I tied it, which is why it was left till the end. Without the bags the balcony looks wider than I remembered, only jars and a laundry rack, like anybody\'s.',
  },
  'bags.rest': {
    th: 'ที่เหลือรอได้ ผมถือลงบันไดได้คืนละใบเท่านั้น และอากาศเดือนพฤศจิกายนก็เย็นพอจะเก็บมันไว้ตรงนี้ได้อีกหลายวัน',
    en: 'The rest can wait. One a night is all I can carry down those stairs, and November is cold enough to keep them out here for days yet.',
  },
  'jars.look': {
    th: 'ไหสามใบ มีกิมจิอยู่ในใบใหญ่ใบเดียว อีกสองใบว่าง ผมไม่ได้เป็นคนหมัก และก็ไม่รู้ว่าต้องเปิดฝาให้มันหายใจบ่อยแค่ไหน',
    en: 'Three jars, kimchi in the big one only; the other two are empty. I was not the one who made it, and I have no idea how often the lid should come off to let it breathe.',
  },
  'rack.look': { th: 'ผ้าขนหนูสองผืนที่ตากไว้ตั้งแต่วันอาทิตย์ แข็งเพราะอากาศ ผมยังไม่ได้เก็บ', en: 'Two towels hung out since Sunday, stiff with the cold. I have not taken them in.' },
  'bwindow.look': {
    th: 'ข้างนอกมืดจนกระจกกลายเป็นกระจกเงา เห็นแต่ราวตากผ้ากับเงาตัวคนเลือนๆ ที่เป็นผมเอง ข้างล่างนั่นเป็นหลังคาบ้านชั้นเดียวไล่ลงไปตามเนิน',
    en: 'It is dark enough outside to turn the glass into a mirror: the laundry rack, and the faint shape of somebody who is me. Below are the roofs of the one-storey houses stepping down the hill.',
  },

  // ---- corridor ----
  'hs.slippers': { th: 'รองเท้าหน้าห้อง', en: 'Shoes by the door' },
  'hs.mydoor': { th: 'ประตูห้อง 302', en: 'Door of 302' },
  'hs.door301': { th: 'ประตูห้อง 301', en: 'Door of 301' },
  'hs.cwindow': { th: 'หน้าต่างปลายทางเดิน', en: 'Window at the end' },
  'hs.bulb': { th: 'หลอดไฟ', en: 'Light bulb' },
  'hs.stairs': { th: 'บันได', en: 'Stairs' },
  'sl.1': {
    th: 'หน้าประตูห้องมีรองเท้าหนังสีดำของผมคู่หนึ่ง ข้างๆ กันเป็นรองเท้าแตะยางสีชมพูคู่เล็ก วางชิดกันเรียบร้อยเหมือนมีคนจัด ใครขึ้นบันไดมาชั้นนี้ก็ต้องเห็นมันก่อนอย่างอื่น',
    en: 'By the door stand my black leather shoes, and next to them a small pair of pink rubber slippers, set neatly together as though someone arranged them. Anybody coming up to this floor sees them before anything else.',
  },
  'sl.take': { th: 'เก็บเข้าตู้รองเท้าในห้อง', en: 'Put them in the shoe cupboard inside' },
  'sl.leave': { th: 'ปล่อยไว้', en: 'Leave them' },
  'sl.take.1': {
    th: 'ผมวางถุงพิงผนัง ไขประตูกลับเข้าไปแค่ครึ่งตัว แล้วสอดรองเท้าแตะคู่นั้นเข้าไปในตู้รองเท้าชั้นล่างสุดหลังกล่องเปล่า หน้าห้องเหลือรองเท้าคู่เดียวเหมือนห้องของคนที่อยู่คนเดียว',
    en: 'I prop the bag against the wall, unlock the door just far enough to lean in, and slide the slippers onto the bottom shelf of the shoe cupboard behind an empty box. One pair is left outside, like the door of a man who lives alone.',
  },
  'sl.leave.1': { th: 'ผมปล่อยมันไว้ตรงนั้น รองเท้าแตะคู่เดียวไม่ได้ผิดกฎของเขตข้อไหน', en: 'I leave them there. A pair of slippers breaks none of the district\'s rules.' },
  'mydoor.look': {
    th: 'ผมล็อกแล้วสองชั้น และไม่มีเหตุให้กลับเข้าไปจนกว่าถุงใบนี้จะไปถึงที่ของมัน',
    en: 'I have locked it twice over, and there is no reason to go back in until this bag is where it is going.',
  },
  'door301.look': {
    th: 'ห้อง 301 อยู่ตรงข้ามกันพอดี ห่างกันแค่สี่ก้าว ป้าที่อยู่ห้องนี้รู้ว่าใครทิ้งอะไรลงถังหน้าตึกวันไหน เพราะป้าเปิดถุงดูทุกใบ ใต้ประตูมีแสงไฟลอดออกมาเป็นเส้น',
    en: 'Room 301 is straight across, four steps away. The woman who lives there knows who put what in the bins out front on which day, because she opens every bag. A line of light shows under her door.',
  },
  'door301.late': {
    th: 'ไฟใต้ประตูห้อง 301 ยังเปิดอยู่ คนอายุขนาดนั้นควรหลับไปตั้งแต่สี่ทุ่ม ผมคิดเรื่องนี้บ่อยกว่าที่ควรจะคิด',
    en: 'The light under the door of 301 is still on. Somebody that age should have been asleep since ten. I think about that more than I ought to.',
  },
  'cwindow.look': {
    th: 'หน้าต่างบานเล็กที่ปลายทางเดิน มองออกไปเห็นผนังตึกฝั่งตรงข้ามที่อยู่ห่างกันแค่ซอยกั้น ตึกนั้นดับไฟหมดทุกห้อง',
    en: 'The small window at the end of the corridor looks onto the wall of the building opposite, one alley away. Every room over there is dark.',
  },
  'cwindow.4': {
    th: 'ผมมองออกไปอีกครั้งจากหางตา ตึกฝั่งนั้นดับไฟหมดทุกห้องเหมือนทุกคืน ไม่มีหน้าต่างบานไหนสว่าง และไม่มีใครยืนอยู่',
    en: 'I look again from the corner of my eye. The building over there is dark in every room, as on every night. No window is lit and nobody stands in one.',
  },
  'bulb.look': {
    th: 'หลอดไส้ดวงเดียวของทั้งชั้น มันกะพริบเป็นจังหวะ ติดนาน ดับสั้น ผมเคยบอกเจ้าของตึกไปแล้วครั้งหนึ่ง',
    en: 'The one bulb for the whole floor. It flickers in a rhythm, long on, short off. I told the landlord about it once.',
  },
  'bulb.5': { th: 'คืนนี้หลอดไฟไม่กะพริบเลยสักครั้ง ผมไม่รู้ว่าใครมาเปลี่ยน หรือว่ามันไม่เคยกะพริบมาตั้งแต่แรก', en: 'Tonight the bulb does not flicker once. I do not know who changed it, or whether it ever flickered at all.' },

  // ---- ground floor ----
  'hs.gate': { th: 'ประตูเหล็ก', en: 'Steel gate' },
  'hs.plaque': { th: 'แผ่นหินเหนือประตู', en: 'Stone above the gate' },
  'hs.mail': { th: 'ตู้จดหมาย', en: 'Letterboxes' },
  'hs.fuse': { th: 'ตู้ฟิวส์', en: 'Fuse box' },
  'hs.notices': { th: 'ประกาศของเจ้าของตึก', en: 'The landlord\'s notices' },
  'hs.pillar': { th: 'เสาข้างบันได', en: 'Pillar by the stairs' },
  'gate.locked': {
    th: 'ประตูเหล็กล็อกหลังเที่ยงคืน กล่องล็อกเป็นแบบหมุนเลขสี่หลัก ซึ่งเจ้าของตึกเพิ่งเปลี่ยนเลขเมื่ออาทิตย์ก่อน ผมกลับจากงานตอนเช้าทุกวันเลยไม่เคยต้องใช้ และไม่รู้เลขใหม่',
    en: 'The steel gate is locked after midnight. The lock box takes four digits, and the landlord changed them last week. I come home from work in the morning every day, so I have never needed it and do not know the new number.',
  },
  'gate.mail': {
    th: 'ผมกำลังจะหมุนเลข แล้วก็เห็นตู้จดหมายห้อง 302 จากหางตา ฝามันปิดไม่ลงเพราะมีใบแจ้งอะไรสักอย่างโผล่ออกมาครึ่งแผ่น ใครเดินผ่านก็หยิบไปอ่านได้ และคนแรกที่จะเดินผ่านตอนเช้าก็คือป้า ผมต้องเอามันออกมาก่อน',
    en: 'I am about to turn the dials when I catch the letterbox of 302 from the corner of my eye. Its flap will not shut for a notice of some kind sticking half out. Anyone walking past could take it and read it, and the first to walk past in the morning will be her. That has to come out first.',
  },
  'gate.dark': {
    th: 'ข้างนอกประตูเหล็กมีมอเตอร์ไซค์จอดติดเครื่องอยู่ และคนที่ขี่มายังส่องไฟฉายเข้ามาเป็นระยะ ตราบใดที่ในตึกยังมืดแบบนี้ เขาจะไม่ไปไหน ผมต้องทำให้ไฟติดก่อน',
    en: 'A motorbike stands outside the gate with its engine running, and the man who rode it keeps sweeping his torch in. As long as the building stays dark like this he is not going anywhere. I have to get the lights back first.',
  },
  'gate.out': {
    th: 'ผมหมุนเลขแล้วดันประตูเหล็กออกช้าๆ ให้บานพับร้องเบาที่สุดเท่าที่ทำได้ อากาศข้างนอกเย็นกว่าในตึกอีกชั้นหนึ่ง',
    en: 'I turn the dials and ease the gate open slowly, so the hinges complain as little as they can. The air outside is a layer colder than the stairwell.',
  },
  'plaque.look': {
    th: 'เหนือประตูมีแผ่นหินแกรนิตฝังอยู่ในผนังอิฐ สลักปีที่ตึกสร้างเสร็จไว้ว่า 1983 ผมเดินลอดมันทุกวันมาแปดเดือนโดยไม่เคยเงยหน้าอ่าน',
    en: 'A granite slab is set in the brick above the gate, cut with the year the building was finished: 1983. I have walked under it every day for eight months without once looking up to read it.',
  },
  'notice.1': {
    th: 'ประกาศของเจ้าของตึกติดทับกันหลายชั้น แผ่นบนสุดเขียนด้วยปากกาเมจิกว่า เปลี่ยนเลขประตูแล้ว เลขใหม่คือปีที่ตึกหลังนี้สร้างเสร็จ ใครไม่รู้ให้เงยหน้าดู คนแก่ห้อง 101 คงคิดว่าเขียนแบบนี้แล้วขโมยจะอ่านไม่ออก',
    en: 'The landlord\'s notices are taped one over another. The top sheet, in marker pen, says the gate number has changed, the new one is the year this building was finished, and whoever does not know it should look up. The old man in 101 must think a thief cannot read that.',
  },
  'notice.look': {
    th: 'แผ่นที่อยู่ใต้ลงไปเป็นประกาศเรื่องถุงขยะ ให้ใช้ถุงของเขตเท่านั้น ห้ามถุงดำ ใครฝ่าฝืนปรับหนึ่งแสนวอน และมีลายมือใครสักคนเขียนต่อท้ายด้วยดินสอว่า จะเปิดดูทุกถุง',
    en: 'The sheet beneath is about rubbish bags: district bags only, no black bags, a fine of a hundred thousand won for anyone who breaks it. Somebody has added underneath in pencil: every bag will be opened.',
  },
  'mail.look': {
    th: 'ตู้จดหมายหกช่อง ของห้อง 302 อยู่แถวล่างช่องกลาง ผมไม่เคยเปิดมันเอง จดหมายที่มาถึงห้องนี้ไม่ค่อยเป็นของผม',
    en: 'Six letterboxes; 302 is the middle one of the bottom row. I have never opened it myself. Letters that come to this flat are seldom for me.',
  },
  'mail.see': {
    th: 'ฝาตู้ล็อกด้วยแม่กุญแจหมุนเลขสามหลักตัวเล็กๆ ซึ่งผมไม่เคยรู้เลข ใต้ฝามีสติกเกอร์รูปหัวใจติดอยู่ เขียนด้วยปากกาว่า 4 กับ 8 แล้วตัวสุดท้ายลอกไปครึ่งหนึ่ง เหลือแต่เส้นโค้งข้างบนที่เป็นได้ทั้ง 6 และ 8',
    en: 'The flap is held by a little three-digit combination padlock whose number I never knew. Under the flap is a heart-shaped sticker with a 4 and an 8 written in pen, and a last figure half peeled away, only a top curve left that could be a 6 or an 8.',
  },
  'mail.empty': {
    th: 'ช่องของห้อง 302 ว่างแล้ว ฝาปิดสนิทเหมือนช่องอื่นๆ',
    en: 'The box for 302 is empty now, its flap shut flat like the others.',
  },
  'fuse.look': {
    th: 'ตู้ฟิวส์ของทั้งตึก ฝาเหล็กมีรอยนิ้วมือของเจ้าของตึกอยู่เต็ม เพราะฟิวส์ที่นี่ตัดทุกครั้งที่มีใครเสียบเตาไฟฟ้าพร้อมกันสองห้อง',
    en: 'The fuse box for the whole building. Its steel door is covered in the landlord\'s fingerprints, since the fuses here trip whenever two flats plug in an electric heater at once.',
  },
  'fuse.see': {
    th: 'ผมคลำหาฝาตู้ในความมืดแล้วเปิดออก ไฟฉายจากข้างนอกกวาดผ่านมาพอให้เห็นว่ามีสวิตช์ตัวใหญ่หนึ่งตัวกับตัวเล็กเรียงกันห้าตัว และมีกระดาษแผ่นหนึ่งติดอยู่หลังฝา เป็นลายมือเจ้าของตึกเขียนลำดับการสับไว้ บางบรรทัดซีดจนเหลือแค่ครึ่งคำ',
    en: 'I feel for the door in the dark and open it. The torch from outside sweeps past just long enough to show one big switch and five small ones in a row, and a sheet taped inside the door in the landlord\'s hand, giving the order to throw them. Some lines have faded to half a word.',
  },
  'pillar.look': { th: 'เสาปูนสี่เหลี่ยมตรงตีนบันได กว้างพอจะบังคนได้ครึ่งตัว หรือบังถุงได้ทั้งใบ', en: 'A square concrete pillar at the foot of the stairs, wide enough to hide half a person, or the whole of a bag.' },
  'pillar.4': { th: 'ถุงยังอยู่หลังเสา ตรงที่ไฟฉายส่องไม่ถึง ผมจะกลับมาหยิบเมื่อเขาไปแล้ว', en: 'The bag is still behind the pillar, where the torch does not reach. I will come back for it once he has gone.' },

  // ---- alley ----
  'hs.shop': { th: 'ร้านขายของชำ', en: 'Corner grocery' },
  'hs.bench': { th: 'แคร่หน้าร้าน', en: 'Bench outside the shop' },
  'hs.side': { th: 'ซอยอ้อม', en: 'Side alley' },
  'hs.bluegate': { th: 'บ้านประตูสีฟ้า', en: 'House with the blue gate' },
  'hs.up': { th: 'ทางขึ้นเนิน', en: 'The way uphill' },
  'shop.look': {
    th: 'ร้านชำของลุงที่เปิดถึงเช้า อยู่บนซอยตรงพอดี ไฟจากประตูร้านสาดออกมาถึงกลางซอย ใครเดินผ่านหน้าร้านพร้อมถุงดำ ลุงเห็นแน่ และลุงกับป้าห้อง 301 ซื้อเต้าหู้ร้านเดียวกัน',
    en: 'The old man\'s grocery that stays open till morning, right on the straight alley. Light from its doorway reaches the middle of the lane. Anybody walking past with a black bag is seen for certain, and he and the woman in 301 buy their tofu at the same stall.',
  },
  'bench.look': {
    th: 'บนแคร่หน้าร้านมีขวดโซจูสีเขียวสองขวดกับแก้วที่ยังไม่คว่ำ คนที่นั่งกินคงแค่ลุกไปเข้าห้องน้ำ เดี๋ยวก็กลับมา',
    en: 'Two green soju bottles on the bench outside the shop, and glasses not yet turned over. Whoever was drinking has only gone to the toilet and will be back.',
  },
  'side.look': {
    th: 'ซอยอ้อมทางซ้ายเป็นบันไดหินขึ้นไประหว่างกำแพง มันไปออกหลังร้านชำได้ และเลยขึ้นไปบรรจบกับซอยตรงเหนือร้านอีกที ถัดจากบ้านประตูสีฟ้าขึ้นไปมีช่องแคบข้างโรงเก็บถ่านที่ทะลุไปหลังร้านได้โดยไม่ต้องผ่านหน้าบ้านหลังนั้น',
    en: 'The side alley on the left is stone steps climbing between walls. It comes out behind the grocery and joins the straight alley again above the shop. Just before the house with the blue gate there is a narrow gap beside a coal shed that cuts through to the back of the shop without passing that house.',
  },
  'bluegate.look': {
    th: 'บ้านประตูเหล็กสีฟ้าเลี้ยงหมาไว้ตัวหนึ่ง ผมไม่เคยเห็นตัว เคยได้ยินแต่เสียง มันเห่าทุกคนที่เดินผ่านหน้าประตู และพอมันเห่า หมาทั้งซอยก็เห่าตาม',
    en: 'The house with the blue steel gate keeps a dog. I have never seen it, only heard it. It barks at everyone who passes the gate, and once it starts every dog on the hill joins in.',
  },
  'up.1': {
    th: 'ผมเดินขึ้นซอยตรงไปตามความเคยชิน โดยไม่ได้คิดเรื่องร้านชำเลย จนเดินเข้าไปอยู่ในแสงไฟหน้าร้านแล้วถึงรู้ตัว ผู้ชายสองคนบนแคร่หยุดคุยกัน และมองตามถุงในมือผมไปจนสุดโค้ง คืนพรุ่งนี้ผมต้องหาทางอื่น',
    en: 'I walk up the straight alley out of habit, not giving the grocery a thought until I am already in the light from its door. The two men on the bench stop talking and watch the bag in my hand all the way to the bend. Tomorrow night I need another way.',
  },
  'up.blocked': {
    th: 'เมื่อคืนคนหน้าร้านชำมองตามถุงผมไปจนลับตา ขึ้นซอยตรงไปก็ต้องผ่านหน้าร้านอีก อ้อมซ้ายไปก็ต้องผ่านบ้านที่มีหมา ผมยืนถือถุงอยู่ปากซอยแล้วไล่ทางในหัว ว่าจะต่อช่วงไหนกับช่วงไหนถึงจะไม่ผ่านทั้งสองที่',
    en: 'Last night the men outside the grocery watched my bag out of sight. Straight up means passing the shop again. Round to the left means passing the house with the dog. I stand at the bottom with the bag and go over the lanes in my head, which stretch to join to which so that I pass neither.',
  },
  'up.go': {
    th: 'ผมเดินทางเดิมที่คิดไว้ ขึ้นซอยตรงถึงเสาไฟ เลี้ยวเข้าบันไดหิน มุดช่องข้างโรงเก็บถ่าน แล้วไปโผล่เหนือร้านชำ ไม่มีหมาตัวไหนเห่า',
    en: 'I take the way I worked out: straight up as far as the lamp post, onto the stone steps, through the gap by the coal shed, and out above the grocery. No dog barks.',
  },

  // ---- the lot ----
  'hs.pit4': { th: 'หลุมระหว่างกองอิฐ', en: 'Gap between the brick piles' },
  'hs.pit': { th: 'หลุมระหว่างกองอิฐ', en: 'Gap between the brick piles' },
  'hs.piles': { th: 'กองไม้กองอิฐ', en: 'Piles of timber and brick' },
  'hs.city': { th: 'ไฟในเมือง', en: 'City lights' },
  'hs.digger': { th: 'รถตัก', en: 'Excavator' },
  'piles.look': {
    th: 'บ้านทั้งแถบนี้ถูกทุบไปเมื่อเดือนก่อน เหลือแต่อิฐหักกับไม้คานกองสูงท่วมหัว เขาว่าจะสร้างอพาร์ตเมนต์สิบห้าชั้น คนที่เคยอยู่ตรงนี้ย้ายไปไหนกันหมดผมไม่รู้',
    en: 'Every house on this strip was knocked down last month. What is left is broken brick and roof timber piled over head height. They say fifteen storeys of apartments are going up. Where the people who lived here went, I do not know.',
  },
  'city.look': {
    th: 'จากบนนี้มองลงไปเห็นไฟของโซลเป็นจุดๆ ไกลออกไปจนสุดตา คนตั้งสิบล้านคนกำลังนอนหลับ และไม่มีใครสักคนที่รู้ว่าผมยืนอยู่ตรงนี้',
    en: 'From up here the lights of Seoul are dots as far as I can see. Ten million people are asleep, and not one of them knows I am standing here.',
  },
  'digger.look': {
    th: 'รถตักสีเหลืองจอดดับเครื่องอยู่ริมที่ดิน ป้ายที่รั้วลวดบอกว่าจะเริ่มเกลี่ยที่วันจันทร์หน้า ซึ่งแปลว่าหลังจากวันจันทร์ ทุกอย่างตรงนี้จะอยู่ใต้ดินถมกับปูนเทพื้น',
    en: 'A yellow excavator stands switched off at the edge of the lot. The board on the wire fence says levelling begins next Monday, which means that after Monday everything here will lie under fill and a poured floor.',
  },

  // ---- items (the tray lists what has been put away) ----
  'item.slippers': { th: 'รองเท้าแตะสีชมพู', en: 'Pink slippers' },
  'item.slippers.d': { th: 'อยู่ในตู้รองเท้าชั้นล่างสุด หลังกล่องเปล่า', en: 'On the bottom shelf of the shoe cupboard, behind an empty box.' },
  'item.brush': { th: 'แปรงสีฟันสีเหลือง', en: 'Yellow toothbrush' },
  'item.brush.d': { th: 'ห่อกระดาษชำระ ทิ้งไปกับขยะของเขตแล้ว', en: 'Wrapped in tissue and gone out with the district rubbish.' },
  'item.pager': { th: 'ถ่านเพจเจอร์', en: 'Pager battery' },
  'item.pager.d': { th: 'เครื่องสีแดงในลิ้นชักไม่สั่นอีกแล้ว', en: 'The red thing in the drawer does not buzz any more.' },
  'item.receipt': { th: 'ใบเสร็จยับ', en: 'Crumpled receipt' },
  'item.receipt.d': { th: 'เป็นขี้เถ้าไปกับน้ำในท่ออ่างล้างหน้า', en: 'Ash, gone down the washbasin drain.' },
  'item.keys': { th: 'กุญแจพวงที่มีตุ๊กตา', en: 'Keys with the doll' },
  'item.keys.d': { th: 'อยู่ในกระเป๋ากางเกง กระดิ่งถูกกำไว้ไม่ให้ดัง', en: 'In my trouser pocket, the bell held quiet in my fist.' },

  // ---- puzzles ----
  'gate.name': { th: 'กล่องล็อกประตูเหล็ก', en: 'Gate lock box' },
  'gate.prompt': { th: 'เลขสี่หลัก เจ้าของตึกเขียนไว้ว่าเป็นปีที่ตึกหลังนี้สร้างเสร็จ', en: 'Four digits. The landlord wrote that it is the year this building was finished.' },
  'gate.done': {
    th: 'กล่องล็อกดังแกร๊กแล้วสลักก็หลุด ผมยืนฟังอยู่ครู่หนึ่งว่ามีประตูห้องไหนเปิดตามเสียงนั้นหรือเปล่า ไม่มี',
    en: 'The box clicks and the bolt drops. I stand a moment listening for any door that might open at the sound. None does.',
  },
  'route.name': { th: 'ทางขึ้นเนิน', en: 'The way up the hill' },
  'route.prompt': { th: 'ผมนึกแผนผังซอยขึ้นมาในหัว ตึกของเราอยู่ล่างสุด ที่ดินรื้อถอนอยู่บนสุด ร้านชำคือบ้านที่มีแสงสีเหลือง บ้านประตูสีฟ้าคือบ้านที่มีหมา เรียงทางเดินจากล่างขึ้นบน โดยไม่ผ่านหน้าร้านและไม่ผ่านหน้าประตูสีฟ้า', en: 'I picture the alleys as a map. Our building is at the bottom and the demolition lot at the top. The grocery is the house with the yellow light; the house with the blue gate is the one with the dog. Put the stretches in order from bottom to top, passing neither the front of the shop nor the blue gate.' },
  'route.c1': { th: 'ขึ้นซอยตรงไปจนถึงเสาไฟต้นแรก ก่อนถึงแสงไฟหน้าร้าน', en: 'Straight up as far as the first lamp post, short of the light from the shop' },
  'route.c2': { th: 'เลี้ยวซ้ายเข้าซอยอ้อม ขึ้นบันไดหิน', en: 'Left into the side alley, up the stone steps' },
  'route.c3': { th: 'ก่อนถึงบ้านประตูสีฟ้า มุดเข้าช่องข้างโรงเก็บถ่าน', en: 'Before the house with the blue gate, through the gap beside the coal shed' },
  'route.c4': { th: 'ออกหลังร้านชำ แล้วกลับเข้าซอยตรงตรงช่วงเหนือร้าน', en: 'Out behind the grocery, and back onto the straight alley above the shop' },
  'route.c5': { th: 'เดินขึ้นไปจนสุดเนิน ถึงที่ดินที่เขารื้อบ้าน', en: 'On up to the top of the hill and the lot where the houses came down' },
  'route.done': {
    th: 'ผมเดินตามนั้นทีละช่วง ถุงกระแทกน่องทุกก้าวที่ขึ้นบันไดหิน ช่องข้างโรงเก็บถ่านแคบจนต้องเอียงตัว แต่ไม่มีหมาเห่าและไม่มีใครหน้าร้านหันมา',
    en: 'I walk it a stretch at a time, the bag knocking my calf on every stone step. The gap by the coal shed is narrow enough that I have to turn sideways, but no dog barks and nobody outside the shop turns round.',
  },
  'mail.name': { th: 'แม่กุญแจตู้จดหมาย 302', en: 'Padlock of letterbox 302' },
  'mail.prompt': { th: 'เลขสามหลัก สติกเกอร์ใต้ฝาเหลือให้อ่านแค่ 4 กับ 8 และเส้นโค้งของตัวสุดท้าย', en: 'Three digits. The sticker under the flap still shows a 4 and an 8, and the top curve of the last figure.' },
  'mail.near': { th: 'ไม่ใช่ ตัวสุดท้ายคงไม่ใช่ 8', en: 'No. The last figure cannot be an 8.' },
  'mail.done': {
    th: 'แม่กุญแจหลุด ข้างในมีใบแจ้งค่าเพจเจอร์ค้างชำระหนึ่งใบกับซองจดหมายลายมือผู้หญิงแก่อีกหนึ่งซอง ชื่อบนซองไม่ใช่ชื่อผม ผมพับทั้งสองอย่างใส่กระเป๋าเสื้อด้านใน แล้วกดฝาตู้ลงจนสนิท',
    en: 'The padlock drops open. Inside is a reminder for an unpaid pager bill, and an envelope addressed in an old woman\'s hand. The name on it is not mine. I fold both into my inside pocket and press the flap down until it sits flat.',
  },
  'fuse.name': { th: 'ตู้ฟิวส์', en: 'Fuse box' },
  'fuse.prompt': { th: 'กระดาษหลังฝาเขียนว่า ตัดตัวใหญ่ก่อนเสมอ แล้วเปิดห้องจากชั้นล่างขึ้นชั้นบน บรรทัดสุดท้ายซีดจนอ่านได้แค่ว่า …ได ไว้ทีหลังสุด แล้วค่อยดันตัวใหญ่ขึ้น', en: 'The sheet inside the door says: always cut the big one first, then switch the flats on from the lowest floor to the highest. The last line has faded to "…airs last of all, then push the big one up".' },
  'fuse.c1': { th: 'ดันสวิตช์ตัวใหญ่ลงจนสุด', en: 'Push the big switch all the way down' },
  'fuse.c2': { th: 'สวิตช์ของชั้นหนึ่ง', en: 'The switch for the first floor' },
  'fuse.c3': { th: 'สวิตช์ของชั้นสอง', en: 'The switch for the second floor' },
  'fuse.c4': { th: 'สวิตช์ของชั้นสาม', en: 'The switch for the third floor' },
  'fuse.c5': { th: 'สวิตช์ของชั้นสี่', en: 'The switch for the fourth floor' },
  'fuse.c6': { th: 'สวิตช์ไฟบันได แล้วดันตัวใหญ่กลับขึ้น', en: 'The switch for the stair lights, then the big one back up' },
  'tie.name': { th: 'ถุงใบสุดท้าย', en: 'The last bag' },
  'tie.prompt': { th: 'ก้นถุงเริ่มปริ ผมมีถุงสำรองอีกใบกับเทปผ้าหนึ่งม้วนในกระเป๋าเสื้อ ต้องทำให้มันไม่ปริอีกจนกว่าจะถึงยอดเนิน', en: 'The bottom of the bag has begun to split. I have one spare bag and a roll of cloth tape in my jacket. It must not split again before the top of the hill.' },
  'tie.c1': { th: 'พันเทปปิดรอยปริที่ก้นถุงก่อน', en: 'Tape over the split in the bottom first' },
  'tie.c2': { th: 'สวมถุงใบใหม่ครอบจากก้นขึ้นมา', en: 'Draw the new bag up over it from the bottom' },
  'tie.c3': { th: 'ไล่ลมออกให้ถุงสองชั้นแนบกัน', en: 'Press the air out so the two layers lie close' },
  'tie.c4': { th: 'รวบปากถุงสองใบเข้าด้วยกันแล้วมัดปม', en: 'Gather both mouths together and knot them' },
  'tie.c5': { th: 'พันเทปทับปมอีกรอบ', en: 'Wind tape once more over the knot' },
  'tie.done': {
    th: 'ผมลองยกดู มันหนักเท่าเดิมแต่ไม่มีอะไรขยับข้างในอีก ผมเก็บเศษเทปใส่กระเป๋า ลูบพื้นชานพักดูด้วยฝ่ามือว่าแห้งดี แล้วหิ้วมันลงไปชั้นล่างด้วยสองมือ',
    en: 'I try the weight. It is as heavy as before, but nothing shifts inside it now. I pocket the scraps of tape, run a palm over the landing floor to be sure it is dry, and carry the thing down to the ground floor in both hands.',
  },
  'tie.back': { th: 'ถุงยังวางอยู่ที่ชานพักชั้นสอง ก้นปริค้างอยู่อย่างนั้น ผมทิ้งมันไว้แบบนี้ไม่ได้', en: 'The bag is still on the second-floor landing with its bottom split as it was. I cannot leave it like this.' },
};
