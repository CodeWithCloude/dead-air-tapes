// Tape 06: the five nights. The narrator never lies and never says what is in the bags.
// Her lines (who.aunt) are always read over a picture of her; his answers are told, not spoken.
import type { TextTable } from '../../src/engine/types';

export const nights: TextTable = {
  // ---- night 1 ----
  'in.1': {
    th: 'ตีสองของคืนวันจันทร์ ห้อง 302 สะอาดจนได้กลิ่นน้ำยาล้างห้องน้ำไปถึงที่นอน ผมลางานมาสองคืนเพื่อทำความสะอาดใหญ่ และตอนนี้ก็ไม่เหลืออะไรให้เช็ดอีกแล้ว',
    en: 'Two in the morning on Monday night, and room 302 is clean enough that the smell of bathroom cleaner reaches the bedding. I took two nights off work for a proper clean, and now there is nothing left to wipe.',
  },
  'in.2': {
    th: 'ที่เหลืออยู่คือถุงดำห้าใบบนระเบียงหลังห้อง รถขยะจะมาตอนตีห้า แต่ผมเอามันลงไปวางที่ถังหน้าตึกไม่ได้ เพราะเขตห้ามใช้ถุงแบบนี้มาปีกว่าแล้ว ต้องเป็นถุงของเขตที่ซื้อจากร้านเท่านั้น ใครทิ้งถุงดำโดนปรับหนึ่งแสนวอน',
    en: 'What is left is five black bags on the back balcony. The rubbish truck comes at five, but I cannot put them by the bins out front, because the district banned this kind of bag more than a year ago. It has to be the district\'s own bags, bought from a shop, and a black bag means a fine of a hundred thousand won.',
  },
  'in.3': {
    th: 'เรื่องค่าปรับผมยังพอทน ที่ทนไม่ได้คือป้าห้อง 301 ป้าเป็นคนดูถังขยะของตึกนี้โดยไม่มีใครตั้งให้ ถุงไหนแปลกหน้าป้าจะแก้ปมเปิดดู แล้วเรื่องก็จะไปถึงหูเจ้าของตึกก่อนเช้า',
    en: 'The fine I could live with. What I could not is the woman in 301. She minds this building\'s bins though nobody ever asked her to. Any bag she does not recognise she unties and looks into, and the landlord hears about it before morning.',
  },
  'in.4': {
    th: 'ผมเลยต้องเอาไปทิ้งที่อื่น ที่ที่ไม่มีใครเปิดถุงดู และต้องไปตอนที่ทั้งตึกหลับ ผมถือลงบันไดแคบๆ นั่นได้ทีละใบ ห้าใบก็คือห้าคืน คืนนี้เป็นคืนแรก',
    en: 'So they have to go somewhere else, somewhere nobody opens bags, at an hour when the whole building is asleep. I can get one at a time down those narrow stairs. Five bags is five nights, and tonight is the first.',
  },
  'c1.1': {
    th: 'ผมออกมายืนที่ทางเดินแล้วหันไปล็อกประตูสองชั้น ทางเดินชั้นสามยาวแค่แปดก้าวและว่างเปล่า หลอดไฟดวงเดียวบนเพดานกะพริบเป็นจังหวะของมัน',
    en: 'I step out into the corridor and turn to lock the door twice over. The third-floor corridor is eight steps long and empty, and the one bulb on the ceiling flickers to its own beat.',
  },
  'c1.2': {
    th: 'พอหันกลับมา มีคนเตี้ยๆ คนหนึ่งเดินตัดผ่านปลายทางเดินตรงหัวบันได จากขวาไปซ้าย ผมดัดสั้น ไหล่ห่อ และไม่มีเสียงรองเท้า ไม่มีเสียงอะไรเลยสักนิด ทั้งที่พื้นหินขัดแบบนี้ ขนาดผมยืนเฉยๆ ยังมีเสียง',
    en: 'When I turn back, somebody short is walking across the far end of the corridor at the head of the stairs, right to left: cropped permed hair, rounded shoulders, and no sound of shoes, no sound of any kind, though on terrazzo like this I make a noise just standing still.',
  },
  'opt.walk': { th: 'ก้มหน้า เดินต่อ', en: 'Look down and keep walking' },
  'opt.look': { th: 'ยืนมองต่อ', en: 'Stand and keep looking' },
  'opt.go': { th: 'เดินเข้าไปหา', en: 'Walk up to it' },
  'c1.walk': {
    th: 'ผมก้มลงมองปมถุงในมือแล้วนับหนึ่งถึงห้า พอเงยขึ้นอีกที ปลายทางเดินมีแต่ราวบันไดกับหน้าต่างบานเล็ก ผมบอกตัวเองว่าเป็นเงาของหลอดไฟที่กะพริบ ซึ่งก็ฟังขึ้นดี',
    en: 'I look down at the knot of the bag in my hand and count to five. When I look up, the end of the corridor is a stair rail and a small window. I tell myself it was the shadow of a flickering bulb, which sounds reasonable enough.',
  },
  'c1.again': {
    th: 'ผมยืนมองอยู่ตรงนั้น ปลายทางเดินว่างไปครู่หนึ่ง แล้วคนคนนั้นก็เดินกลับมา จากซ้ายไปขวา ช้ากว่าเมื่อกี้มาก ช้าแบบคนที่รู้ว่ามีคนมองอยู่ และถึงกลางทางก็เริ่มหันหน้ามาทางผม',
    en: 'I stand there watching. The end of the corridor is empty a moment, and then the figure comes back, left to right, far slower than before, slow like somebody who knows she is being watched, and halfway across the head begins to turn my way.',
  },
  'mind.1': {
    th: 'ผมรู้ตัวอีกทีก็ยืนอยู่ตรงหน้ามันแล้ว ใกล้จนเห็นรูขุมขน เป็นหน้าป้าห้อง 301 หน้าที่ผมเห็นแวบๆ มาแปดเดือน แต่ไม่เคยเห็นแบบนี้ ตาดำสนิททั้งลูกและอยู่ห่างกันเกินไป ปากปิดอยู่แต่ยืดกว้างออกไปเกือบถึงหู ลูกตาสองข้างกลอกไปมาพร้อมกันเร็วๆ โดยที่หน้าไม่ขยับเลย ไม่กะพริบ ไม่หายใจ และไม่มีเสียงอะไรออกมาจากคนทั้งคน',
    en: 'The next I know I am standing in front of it, close enough to see pores. It is the face of the woman in 301, the face I have glimpsed for eight months and never once seen like this: the eyes black all through and set too far apart, the mouth shut and stretched almost to the ears, both eyes rolling quickly from side to side together while the face does not move at all, no blink, no breath, and not a sound from the whole of her.',
  },
  'mind.2': {
    th: 'ผมไม่รู้ว่ายืนจ้องอยู่อย่างนั้นนานเท่าไร ถุงหลุดจากมือไปตอนไหนก็ไม่รู้ มารู้ตัวอีกครั้งเมื่อประตูทุกห้องในตึกเปิดออกเพราะเสียงของผมเอง',
    en: 'I do not know how long I stand there staring, or when the bag leaves my hand. I come to myself when every door in the building is opening, at a noise that is my own voice.',
  },
  'c1.3': {
    th: 'ผมเดินไปได้สามก้าวก็ได้ยินเสียงพวงกุญแจ ตามด้วยเสียงกลอนประตูห้อง 301 ป้าก้าวออกมายืนในเสื้อกั๊กนวมสีม่วง ป้ามองที่ถุงก่อน แล้วค่อยเลื่อนขึ้นมามองหน้าผม',
    en: 'I get three steps before I hear a bunch of keys, then the bolt of 301. She comes out and stands there in a purple quilted vest. She looks at the bag first, and only then lets her eyes travel up to my face.',
  },
  q1: { th: 'มาใหม่เหรอ', en: 'New here, are you?' },
  'q1.new': { th: '"เพิ่งย้ายมาครับ"', en: '"I\'ve just moved in."' },
  'q1.old': { th: '"อยู่มาสักพักแล้วครับ"', en: '"I\'ve been here a while."' },
  'q1.nod': { th: 'พยักหน้า แล้วเดินผ่านไป', en: 'Nod, and walk past' },
  'q1.new.r': {
    th: 'ผมบอกว่าเพิ่งย้ายมาครับ ป้าพยักหน้าช้าๆ แบบคนกำลังจดอะไรลงในหัว แล้วบอกว่าตึกนี้เงียบดี ขอแค่ทิ้งขยะให้ถูกวัน',
    en: 'I tell her I have just moved in. She nods slowly, the way people do when they are writing something down in their heads, and says it is a quiet building, so long as the rubbish goes out on the right day.',
  },
  'q1.old.r': {
    th: 'ผมบอกว่าอยู่มาสักพักแล้วครับ ป้าเอียงคอมองแล้วว่า อ้าว แล้วทำไมป้าไม่เคยเห็นหน้า ผมเลยบอกไปว่าผมทำงานกะดึก ออกตอนค่ำกลับตอนเช้า ป้าร้องอ๋อยาวๆ',
    en: 'I tell her I have been here a while. She tips her head and says well now, then how is it she has never seen my face, so I tell her I work nights, out at dusk and back in the morning. She gives a long "ah".',
  },
  'q1.nod.r': {
    th: 'ผมพยักหน้าให้ทีหนึ่งแล้วเดินผ่านไปโดยไม่พูดอะไร ป้าไม่ได้เรียก แต่ผมรู้สึกถึงสายตาที่ตามหลังมาจนถึงหัวบันได',
    en: 'I give her one nod and walk past without a word. She does not call after me, but I can feel her eyes on my back all the way to the head of the stairs.',
  },
  'c1.after': {
    th: 'ประตูห้อง 301 ปิดลงข้างหลังผม เสียงกลอนดังสองครั้ง ผมยืนอยู่กลางทางเดินกับถุงในมือ และกับรองเท้าสองคู่ที่วางอยู่หน้าห้องของผมเอง',
    en: 'The door of 301 shuts behind me and the bolt goes twice. I stand in the middle of the corridor with the bag in my hand, and with the two pairs of shoes outside my own door.',
  },
  's1.down': {
    th: 'ผมลงบันไดทีละขั้น เปลี่ยนมือที่ชานพักชั้นสองอย่างที่คิดไว้ บันไดปูนแคบแบบนี้เสียงก้องขึ้นไปถึงชั้นสี่ ผมเลยวางเท้าทั้งฝ่าทุกก้าว',
    en: 'I take the stairs a step at a time and change hands on the second-floor landing, as I knew I would. A concrete stair this narrow carries every sound up to the fourth floor, so I put each foot down flat.',
  },
  'd1.1': {
    th: 'บนยอดเนิน บ้านทั้งแถบถูกรื้อไปแล้วเหลือแต่กองอิฐ ไม่มีไฟ ไม่มีคน ผมหย่อนถุงลงในหลุมระหว่างกองอิฐสองกอง แล้วลากแผ่นสังกะสีมาปิดทับ เอาอิฐสองก้อนวางกันลมไว้',
    en: 'At the top of the hill the whole strip of houses is down to piles of brick. No lamp, nobody. I lower the bag into the gap between two piles, drag a sheet of corrugated iron across it, and set two bricks on top against the wind.',
  },
  'd1.2': {
    th: 'มันหนักกว่าที่คิดจริงๆ แขนผมสั่นไปจนถึงปากซอย แต่ก็หมดไปหนึ่งใบแล้ว เหลืออีกสี่',
    en: 'It really was heavier than I thought. My arms shake all the way back down to the mouth of the alley. Still, that is one gone, and four to go.',
  },
  'd1.3': {
    th: 'ตอนกลับขึ้นมาถึงชั้นสามเกือบตีสี่ ใต้ประตูห้อง 301 ยังมีแสงไฟลอดออกมา ผมไขกุญแจห้องตัวเองให้เบาที่สุดเท่าที่คนคนหนึ่งจะไขได้',
    en: 'When I get back up to the third floor it is nearly four, and light still shows under the door of 301. I turn the key in my own lock as quietly as a man can turn a key.',
  },

  // ---- night 2 ----
  'w2.1': {
    th: 'คืนวันอังคาร ถุงเหลือสี่ใบ กลางวันผมนอนไม่ค่อยหลับ เพราะได้ยินเสียงรองเท้าแตะเดินไปเดินมานอกประตูทั้งบ่าย มันหยุดอยู่หน้าห้องผมสองครั้ง ครั้งละนานพอให้คนคนหนึ่งก้มลงดูอะไรบนพื้น',
    en: 'Tuesday night, four bags left. I hardly slept in the day, for the sound of rubber slippers going up and down outside the door all afternoon. Twice they stopped at my door, each time long enough for somebody to bend and look at something on the floor.',
  },
  'w2.2': {
    th: 'ในห้องน้ำ ผมเห็นแก้วพลาสติกบนขอบอ่างตอนไปล้างหน้า แล้วก็คิดขึ้นมาว่าห้องที่สะอาดขนาดนี้ยังมีของเล็กๆ ที่ผมมองข้ามไปอีกกี่อย่าง',
    en: 'In the bathroom, washing my face, I notice the plastic cup on the edge of the basin, and it occurs to me to wonder how many small things I have overlooked in a flat this clean.',
  },
  'c2.1': {
    th: 'คืนนี้ทางเดินก็ว่างเหมือนเดิม แต่หลอดไฟกะพริบถี่ขึ้นกว่าเมื่อคืน ดับนานขึ้นทีละนิดจนผมต้องรอให้มันติดก่อนจะเสียบกุญแจล็อกประตู',
    en: 'The corridor is empty again tonight, but the bulb is flickering faster than yesterday and staying dark a little longer each time, so that I have to wait for it before I can find the keyhole to lock up.',
  },
  's2.1': {
    th: 'ที่หัวบันได ผมมองลงไปก่อนจะก้าว และเห็นป้ายืนอยู่ที่ชานพักข้างล่าง ป้ายืนชิดผนัง หันหน้าเข้าหาปูน หลังหันมาทางผม ไม่ขยับเลย แขนสองข้างห้อยตรงลงมา และยาวกว่าที่ผมจำได้ ปลายนิ้วลงไปเกือบถึงเข่า ผมไม่ได้ยินเสียงประตูห้อง 301 และไม่ได้ยินเสียงใครเดินลงบันไดก่อนหน้าผม',
    en: 'At the head of the stairs I look down before I step, and she is standing on the half-landing below. She stands close up to the wall, facing the cement, her back to me, not moving at all. Her arms hang straight down, and they are longer than I remember, the fingertips almost at her knees. I did not hear the door of 301, and I heard nobody go down these stairs ahead of me.',
  },
  'opt.away': { th: 'ละสายตา', en: 'Look away' },
  'opt.down': { th: 'ลงไปทักป้า', en: 'Go down and speak to her' },
  's2.away': {
    th: 'ผมหันไปมองหลอดไฟบนเพดานแทน รอให้มันดับแล้วติดขึ้นใหม่หนึ่งรอบ พอมองลงไปอีกครั้ง ชานพักว่างเปล่า มีแต่ผนังปูนกับแถบสีเทาเข้มที่ทาไว้ตรงตีนผนัง',
    en: 'I look up at the bulb on the ceiling instead and wait for it to go out and come on once. When I look down again the landing is empty: a cement wall, and the band of darker grey painted along the foot of it.',
  },
  's2.again': {
    th: 'ผมมองต่อ ป้ายังยืนอยู่อย่างนั้น แล้วหัวของป้าก็เริ่มหมุนมาทางผมช้าๆ ทั้งที่ไหล่กับตัวยังหันเข้าผนังเหมือนเดิม',
    en: 'I go on looking. She goes on standing, and then her head begins to turn towards me, slowly, while the shoulders and the body stay facing the wall just as they were.',
  },
  's2.2': {
    th: 'แล้วผมก็ได้ยินเสียงรองเท้าแตะลากพื้นมาจากข้างหลัง เสียงจริงๆ ที่มีน้ำหนักคน ป้าเพิ่งออกมาจากห้อง ผมยังยุ่งๆ มือหนึ่งถือถุงขยะของเขตใบเล็กที่มัดปากเรียบร้อย',
    en: 'And then I hear rubber slippers dragging on the floor behind me, a real sound with a person\'s weight in it. She has only just come out of her flat, hair a little untidy, a small district rubbish bag neatly tied in one hand.',
  },
  'q2.1': { th: 'ถุงดำเขาห้ามแล้วนะ รู้ไหม ต้องใช้ถุงแบบนี้ ใบละร้อยกว่าวอนเอง', en: 'Black bags aren\'t allowed any more, you know. It has to be this kind. A hundred-odd won apiece, that\'s all.' },
  'q2.shoes': { th: 'ป้าเห็นรองเท้าแตะสีชมพูยังวางอยู่หน้าห้องนั่น', en: 'I see those pink slippers are still outside your door.' },
  'q2.2': { th: 'แล้วนี่อยู่คนเดียวเหรอ', en: 'Living on your own, then?' },
  'q2.alone': { th: '"อยู่คนเดียวครับ"', en: '"On my own, yes."' },
  'q2.alone2': { th: '"อยู่คนเดียวครับ รองเท้าคู่นั้นคนเก่าทิ้งไว้"', en: '"On my own. Those slippers were left by whoever was here before."' },
  'q2.with': { th: '"อยู่กับแฟนครับ เธอกลับไปบ้านแม่ตั้งแต่วันศุกร์"', en: '"With my girlfriend. She went to her mother\'s on Friday."' },
  'q2.pass': { th: 'ยิ้มให้ แล้วเดินลงบันไดไปเลย', en: 'Smile, and go straight down the stairs' },
  'q2.alone.r': {
    th: 'ผมบอกว่าอยู่คนเดียวครับ ป้าว่าอยู่คนเดียวก็ดี ขยะน้อย แล้วก็ยื่นถุงของเขตให้ดูอีกรอบว่าหน้าตาเป็นแบบนี้',
    en: 'I tell her I am on my own. She says that is no bad thing, less rubbish, and holds the district bag up once more to show me what one looks like.',
  },
  'q2.alone2.r': {
    th: 'ผมบอกว่าอยู่คนเดียวครับ ส่วนรองเท้าคู่นั้นคนเก่าทิ้งไว้ ผมว่าจะเอาไปทิ้งอยู่เหมือนกัน ป้ามองรองเท้า แล้วมองผม แล้วว่าของยังดีอยู่เลย เสียดาย',
    en: 'I tell her I am on my own, and the slippers were left by whoever was here before; I mean to throw them out. She looks at the slippers, then at me, and says they have wear left in them, what a waste.',
  },
  'q2.with.r': {
    th: 'ผมบอกว่าอยู่กับแฟนครับ เธอกลับไปบ้านแม่ตั้งแต่วันศุกร์ ป้าว่ามิน่าล่ะไม่เห็นลงมาซื้อกับข้าว แล้วก็ถามว่าแม่เขาสบายดีไหม ผมตอบว่าสบายดีครับ',
    en: 'I tell her I live with my girlfriend, and she went to her mother\'s on Friday. So that is why she has not been down for groceries, the woman says, and asks whether the mother is keeping well. I say she is.',
  },
  'q2.pass.r': {
    th: 'ผมยิ้มให้แบบคนรีบแล้วเดินลงบันไดไปโดยไม่ตอบ เสียงป้าตามลงมาว่าเด็กสมัยนี้ แล้วก็ขาดไปตรงนั้น',
    en: 'I give her the smile of a man in a hurry and go down the stairs without answering. Her voice follows me, "young people nowadays", and stops there.',
  },
  's2.3': {
    th: 'ชานพักที่ผมเดินผ่านลงมาเป็นชานพักธรรมดา ผมเอามือแตะผนังตรงที่เห็นป้ายืนเมื่อครู่ ปูนเย็นและแห้ง ไม่มีอะไรเลย',
    en: 'The landing I pass on the way down is an ordinary landing. I put a hand on the wall where I saw her standing a moment ago. The cement is cold and dry. There is nothing at all.',
  },
  'd2.1': {
    th: 'ที่ดินรื้อถอนคืนนี้มืดกว่าเมื่อคืนเพราะไม่มีพระจันทร์ หลุมแรกยังปิดด้วยสังกะสีอยู่เหมือนที่ผมทิ้งไว้ อิฐสองก้อนยังอยู่ที่เดิม ผมเลือกหลุมใหม่ถัดไปสองกองแล้วทำแบบเดียวกัน',
    en: 'The lot is darker than last night, with no moon. The first gap still has its sheet of iron across it just as I left it, both bricks where they were. I pick a new gap two piles along and do the same again.',
  },
  'd2.2': {
    th: 'ตอนเงยหน้าขึ้นมา ผมเห็นเหมือนมีคนยืนอยู่ที่ปากซอยข้างล่าง ตรงใต้เสาไฟ ตัวเล็กและไม่ขยับ แต่ไกลเกินกว่าจะรู้ว่าเป็นใคร ผมนั่งยองอยู่หลังกองอิฐจนขาชา พอลุกขึ้นดูอีกที ใต้เสาไฟไม่มีใคร',
    en: 'When I straighten up I seem to see someone standing at the bottom of the alley, under the lamp post, small and not moving, too far off to tell who. I crouch behind the bricks until my legs go numb. When I stand and look again there is nobody under the lamp.',
  },

  // ---- night 3 ----
  'w3.1': {
    th: 'คืนวันพุธ ถุงเหลือสามใบ ตั้งแต่หัวค่ำมีเสียงสั่นสั้นๆ ดังมาจากตู้ข้างที่นอน ดังแล้วเงียบ แล้วดังอีก ห่างกันราวสิบนาที ผมนอนฟังมันจนรำคาญ',
    en: 'Wednesday night, three bags left. Since early evening a short buzzing has been coming from the chest by the bedding, on, then off, then on again about ten minutes apart. I lie listening until it gets on my nerves.',
  },
  'w3.2': {
    th: 'ตีสองพอดี มีเสียงเคาะประตูห้องสามครั้ง ไม่ดัง ไม่รีบ เว้นจังหวะเท่ากัน ไม่มีใครเคาะประตูห้องนี้ตอนตีสองมาก่อน และก็ไม่มีใครในตึกนี้ที่ควรจะรู้ว่าผมตื่นอยู่',
    en: 'At two exactly, somebody knocks on the door three times. Not loud, not hurried, evenly spaced. Nobody has ever knocked on this door at two in the morning, and nobody in this building ought to know that I am awake.',
  },
  'p3.1': {
    th: 'ผมแนบตากับตาแมว และเห็นหน้าป้าเต็มช่อง ใกล้จนเห็นแต่ตาข้างเดียวกับสันจมูก ตานั้นโตเกินหน้าคน ตาดำบานออกจนแทบไม่เหลือตาขาว ไม่กะพริบเลย แต่มันกลอกไปซ้ายทีขวาทีอยู่ในช่องกระจก เหมือนกำลังมองหาว่าผมยืนอยู่ตรงไหนหลังประตู ผมกลั้นหายใจฟังอยู่นาน แต่ฝั่งโน้นของประตูไม่มีเสียงหายใจตอบมา',
    en: 'I put my eye to the peephole and her face fills it, so close that all I see is one eye and the bridge of a nose. The eye is too big for a face, the dark of it spread until almost no white is left, and it never blinks. But it rolls, to one side and then the other in the little glass, as though looking for where I am standing behind the door. I hold my breath a long time, listening, and no breathing answers from the other side of the door.',
  },
  'opt.stare': { th: 'มองต่อ', en: 'Keep looking' },
  'p3.away': {
    th: 'ผมถอยหน้าออกมาจากประตูแล้วมองพื้นเสื่อน้ำมันระหว่างเท้าตัวเอง นับลวดลายได้สิบสองช่องก่อนจะกล้าขยับ',
    en: 'I draw my face back from the door and look at the linoleum between my feet, and count twelve squares of the pattern before I dare move.',
  },
  'p3.2': {
    th: 'ผมปลดกลอนแล้วเปิดประตู หน้าห้องไม่มีใคร ทางเดินว่างไปจนถึงหัวบันได มีแต่กล่องพลาสติกใส่กิมจิวางอยู่บนพื้นตรงหน้าประตูพอดี ฝาปิดสนิท',
    en: 'I slide the bolt and open the door. There is nobody outside. The corridor is empty to the head of the stairs, and on the floor right in front of the door sits a plastic box of kimchi with its lid pressed shut.',
  },
  'p3.3': {
    th: 'เสียงกลอนฝั่งตรงข้ามดังขึ้น ประตูห้อง 301 แง้มออก ป้าอยู่ในชุดนอนลายดอก คลุมเสื้อไหมพรมไว้ครึ่งไหล่ ผมแบนข้างหนึ่งเพราะหมอน ตาหยีสู้แสงไฟ',
    en: 'A bolt goes on the other side, and the door of 301 opens a little way. She is in flowered pyjamas with a cardigan half over her shoulders, her hair flat on one side from the pillow, squinting against the light.',
  },
  'q3.0': { th: 'เมื่อกี้ใครเคาะ ป้าสะดุ้งตื่นเลย', en: 'Who was that knocking just now? It woke me right up.' },
  'p3.4': {
    th: 'ผมบอกว่าไม่รู้ครับ ผมก็ออกมาดูเหมือนกัน ป้ามองกล่องบนพื้นแล้วทำหน้าเหมือนเพิ่งนึกออก',
    en: 'I say I do not know, I came out to see as well. She looks at the box on the floor and makes the face of someone who has just remembered.',
  },
  'q3.1': { th: 'อ๋อ กล่องนั่นป้าเอามาวางไว้ตั้งแต่หัวค่ำ เห็นห้องเงียบมาสองวันแล้ว ไม่มีใครลงไปซื้อกับข้าวเลย', en: 'Oh, that box, I left that there early this evening. Your place has been so quiet for two days, nobody going down for groceries.' },
  'q3.2': { th: 'ว่าแต่คืนวันเสาร์น่ะ ห้องเธอเสียงอะไรตกดังตึง ป้านอนอยู่ยังสะดุ้ง', en: 'And while I think of it. Saturday night, what was it fell over in your place with such a thump? It made me jump in my bed.' },
  'q3.fell': { th: '"ตู้ล้มครับ"', en: '"A cupboard went over."' },
  'q3.out': { th: '"คืนนั้นผมไม่ได้อยู่ห้องครับ"', en: '"I wasn\'t in that night."' },
  'q3.none': { th: '"ผมไม่ได้ยินอะไรเลยครับ"', en: '"I didn\'t hear anything."' },
  'q3.fell.r': {
    th: 'ผมบอกว่าตู้ล้มครับ ตอนขยับของ ป้าว่าตึกนี้พื้นไม่เสมอ ของล้มกันทุกห้อง แล้วถามว่าไม่มีใครเจ็บใช่ไหม ผมตอบว่าไม่มีครับ',
    en: 'I tell her a cupboard went over while I was shifting things. She says the floors in this building are none of them level, things go over in every flat, and asks whether anyone was hurt. I say no.',
  },
  'q3.out.r': {
    th: 'ผมบอกว่าคืนนั้นผมไม่ได้อยู่ห้องครับ ป้าขมวดคิ้วนิดหนึ่งแล้วว่า งั้นเหรอ แต่ป้าได้ยินชัดเลยนะ',
    en: 'I tell her I was not in that night. She frowns a little and says is that so, because she heard it plain as anything.',
  },
  'q3.none.r': {
    th: 'ผมบอกว่าไม่ได้ยินอะไรเลยครับ ป้าว่าดังขนาดนั้นไม่ได้ยินได้ยังไง ห้องป้าอยู่ตรงข้ามยังได้ยิน แล้วก็ส่ายหัว',
    en: 'I tell her I heard nothing at all. She says how could anybody not hear a thing that loud, when she heard it from across the hall, and shakes her head.',
  },
  'p3.5': {
    th: 'ป้าบอกให้เอากิมจิเข้าตู้เย็นก่อนมันจะเปรี้ยว แล้วปิดประตูไป ผมยกกล่องเข้ามาวางบนตู้เย็น ล็อกประตู และยืนพิงมันอยู่พักใหญ่ ตาแมวอยู่ตรงท้ายทอยผมพอดี',
    en: 'She tells me to get the kimchi into the fridge before it turns, and shuts her door. I carry the box in and set it on top of the fridge, lock up, and stand a good while with my back against the door. The peephole is right at the nape of my neck.',
  },
  'c3.1': {
    th: 'ผมออกมาอีกครั้งพร้อมถุง ทางเดินเป็นทางเดินธรรมดา ประตูห้อง 301 ปิดสนิทและไฟใต้ประตูดับแล้ว คืนนี้ป้าคงหลับจริงๆ',
    en: 'I come out again with the bag. The corridor is an ordinary corridor. The door of 301 is shut and the light under it is out. Tonight, it seems, she really has gone to sleep.',
  },
  's3.down': {
    th: 'ผมลงบันไดโดยไม่มีใครถามอะไรเป็นคืนแรก ซึ่งควรจะทำให้โล่ง แต่ผมกลับเหลียวมองขึ้นไปทุกชานพัก',
    en: 'For the first night I go down the stairs without anybody asking me anything, which ought to be a relief, and instead I find myself looking back up at every landing.',
  },
  'd3.1': {
    th: 'ถุงใบที่สามลงหลุมที่สาม ผมเริ่มทำได้เร็วขึ้นโดยไม่ต้องคิด ลากสังกะสี วางอิฐ ปัดมือ เหลืออีกสองใบ',
    en: 'The third bag into the third gap. I am getting quicker at it, without having to think: drag the iron, set the bricks, dust my hands. Two left.',
  },
  'd3.2': {
    th: 'ตอนเดินกลับลงเนิน ผมมองเห็นตึกของเราจากข้างบน ชั้นสามมีไฟเปิดอยู่สองห้อง ห้อง 301 กับห้องของผมเอง ผมจำได้ว่าปิดไฟแล้ว ผมจำได้แน่ๆ ว่าเอื้อมมือไปกดสวิตช์ก่อนออกมา',
    en: 'Coming back down the hill I can see our building from above. Two flats on the third floor are lit: 301, and mine. I remember turning the light off. I remember quite clearly reaching for the switch before I left.',
  },

  // ---- night 4 ----
  'w4.1': {
    th: 'คืนวันพฤหัส ถุงเหลือสองใบ ไฟในห้องผมปิดอยู่ตอนกลับมาถึงเมื่อเช้า สวิตช์ก็อยู่ที่เดิม ผมเลยไม่รู้ว่าจากบนเนินผมเห็นอะไร',
    en: 'Thursday night, two bags left. The light in my flat was off when I got back this morning, the switch where it always is, so I do not know what it was I saw from the hill.',
  },
  'w4.2': {
    th: 'ทั้งวันผมคิดเรื่องป้ามากกว่าคิดเรื่องถุง ป้ารู้ได้ยังไงว่าผมออกไปกี่โมง ทำไมไฟห้องนั้นเปิดอยู่ทุกครั้งที่ผมกลับมา คนอายุหกสิบเอ็ดไม่นอนเลยหรือ แล้วคนที่ปวดเข่าขนาดเดินลากเท้า ทำไมถึงไปยืนอยู่ในที่ที่ผมเพิ่งเดินผ่านมาได้ทุกที',
    en: 'All day I think about her more than I think about the bags. How does she know what time I go out? Why is that light on every time I come back? Does a woman of sixty-one not sleep at all? And how does somebody whose knees make her drag her feet keep standing in places I have only just walked through?',
  },
  'c4.1': {
    th: 'ทางเดินว่าง ผมล็อกประตูแล้วเดินผ่านหน้าต่างบานเล็กที่ปลายทางเดิน ปกติมันมองออกไปเห็นแต่ผนังมืดๆ ของตึกฝั่งตรงข้าม',
    en: 'The corridor is empty. I lock up and walk past the small window at the end. As a rule it shows nothing but the dark wall of the building opposite.',
  },
  'c4.2': {
    th: 'คืนนี้ตึกฝั่งนั้นมีหน้าต่างเปิดไฟอยู่สี่บาน และทุกบานมีคนยืนอยู่ ทรงผมเป็นของป้า แต่ตัวสูงเกินไป หัวชนขอบบนของหน้าต่าง แขนห้อยยาวลงมาเลยเข่า และเอียงคอไปข้างเดียวกันทั้งสี่บาน หันมาทางหน้าต่างบานที่ผมยืนอยู่',
    en: 'Tonight four windows over there are lit, and somebody stands in every one. The hair is hers, but they are too tall, heads touching the tops of the frames, arms hanging past the knees, every neck bent to the same side, all four turned towards the window I am standing at.',
  },
  'c4.walk': {
    th: 'ผมดึงสายตากลับมาที่พื้น แล้วเดินผ่านหน้าต่างไปโดยไม่หันไปอีก ป้ามีคนเดียว และห้องของป้าอยู่ข้างหลังผม ไม่ได้อยู่ตึกฝั่งโน้น',
    en: 'I pull my eyes back to the floor and walk on past the window without turning again. There is one of her, and her flat is behind me, not in the building over there.',
  },
  'c4.again': {
    th: 'ผมยืนมองอยู่ ไฟในหน้าต่างบานบนซ้ายดับลง แล้วก็บานบนขวา แล้วก็บานล่างซ้าย เหลือบานเดียวที่ยังสว่าง และคนในบานนั้นก็ค่อยๆ ยกมือขึ้นข้างหนึ่ง',
    en: 'I stand and look. The light in the top left window goes out, then the top right, then the bottom left. One is still lit, and the figure in it slowly raises a hand.',
  },
  'opt.wave': { th: 'ยกมือตอบ', en: 'Raise a hand back' },
  's4.1': {
    th: 'ยังไม่ทันลงบันไดผมก็ได้ยินเสียงมีดขูดอะไรแกรกๆ มาจากข้างล่าง ป้านั่งอยู่บนบันไดขั้นที่สามนับจากข้างบน มีกะละมังกระเทียมวางบนตัก มีดปอกผลไม้อยู่ในมือ เปลือกกระเทียมกองอยู่บนหนังสือพิมพ์ข้างตัว ป้านั่งกินที่บันไดไปครึ่งขั้น และผมต้องเดินผ่านพร้อมถุง',
    en: 'Before I reach the stairs I hear a knife scraping at something below. She is sitting on the third step from the top with a basin of garlic on her lap and a paring knife in her hand, the skins heaped on a newspaper beside her. She takes up half the width of the stair, and I have to get past her with the bag.',
  },
  'q4.1': { th: 'เข่ามันปวด นอนไม่ได้ เลยมานั่งทำอะไรไปเรื่อย อยู่ในห้องมันอุดอู้', en: 'It\'s my knees. Can\'t sleep for them, so I sit out here and get on with something. It\'s stuffy indoors.' },
  'q4.2': { th: 'ว่าแต่ถุงเมื่อวานน่ะ เอาไปทิ้งที่ไหนล่ะ ป้าดูในถังหน้าตึกไม่เห็นมี', en: 'That bag yesterday, though. Where did you take it? I looked in the bins out front and it wasn\'t there.' },
  'q4.hill': { th: '"เอาขึ้นไปบนเนินครับ ตรงที่เขารื้อบ้าน"', en: '"Up the hill, to where they pulled the houses down."' },
  'q4.work': { th: '"เอาไปทิ้งที่ทำงานครับ"', en: '"I took it to work."' },
  'q4.bin': { th: '"เปลี่ยนเป็นถุงของเขตแล้วทิ้งถังหน้าตึกครับ"', en: '"I changed it for a district bag and used the bins out front."' },
  'q4.hill.r': {
    th: 'ผมบอกว่าเอาขึ้นไปบนเนินครับ ตรงที่เขารื้อบ้าน มันมีกองขยะก่อสร้างอยู่แล้ว ป้าหัวเราะในคอแล้วว่า ป้าก็ว่าอยู่ เห็นเดินขึ้นไปทางนั้น ขึ้นเนินตอนตีสอง ขยันนะเรา',
    en: 'I tell her up the hill, to where they pulled the houses down, there being builders\' rubbish up there already. She laughs in her throat and says she thought as much, she saw me heading that way. Up a hill at two in the morning. Hard-working, aren\'t we.',
  },
  'q4.work.r': {
    th: 'ผมบอกว่าเอาไปทิ้งที่ทำงานครับ ที่นั่นมีถังใหญ่ ป้าหยุดมือที่ปอกกระเทียมไปครู่หนึ่ง แล้วก็ปอกต่อโดยไม่ได้ว่าอะไร',
    en: 'I tell her I took it to work, where there is a big skip. Her hands stop on the garlic for a moment, and then go on peeling, and she says nothing to it.',
  },
  'q4.bin.r': {
    th: 'ผมบอกว่าเปลี่ยนเป็นถุงของเขตแล้วทิ้งถังหน้าตึกครับ ป้าว่าเหรอ แล้วก้มหน้าปอกกระเทียมต่อ มีดขูดเปลือกดังกว่าเมื่อกี้นิดหนึ่ง',
    en: 'I tell her I changed it for a district bag and used the bins out front. "Did you," she says, and bends to her garlic again. The knife scrapes a little louder than before.',
  },
  's4.2': {
    th: 'ผมเบี่ยงตัวผ่านป้าลงไปโดยยกถุงไว้ฝั่งราวบันได พอถึงชานพักชั้นสอง ไฟทั้งตึกก็ดับพรึบ ไฟบันได ไฟใต้ประตูทุกห้อง ดับหมดพร้อมกัน ข้างบนมีเสียงป้าบ่นว่าฟิวส์อีกแล้ว',
    en: 'I edge down past her with the bag held to the rail side. As I reach the second-floor landing every light in the building goes out at once: the stairs, the line under every door, all together. Above me she grumbles that it is the fuses again.',
  },
  's4.3': {
    th: 'ผมคลำราวบันไดลงไปถึงชั้นล่าง แล้วก็ได้ยินเสียงมอเตอร์ไซค์มาจอดหน้าตึกพอดี ลำไฟฉายสอดผ่านซี่ประตูเหล็กเข้ามาแล้วกวาดขึ้นบันได เสียงผู้ชายถามเข้ามาว่าใครอยู่ตรงนั้นครับ ลำไฟกำลังไล่ขึ้นมาทางที่ผมยืนถือถุงอยู่',
    en: 'I feel my way down the rail to the ground floor, and just then a motorbike pulls up outside. A torch beam slides in through the bars of the gate and sweeps up the stairs. A man\'s voice calls in to ask who is there. The beam is climbing towards where I stand holding the bag.',
  },
  'opt.hide': { th: 'ถอยเข้าหลังเสา วางถุงลง', en: 'Step behind the pillar and set the bag down' },
  'opt.freeze': { th: 'ยืนนิ่งๆ', en: 'Stand perfectly still' },
  's4.hide': {
    th: 'ผมถอยเข้าหลังเสาปูนตรงตีนบันไดแล้ววางถุงลงกับพื้น ลำไฟกวาดผ่านตรงที่ผมยืนเมื่อครู่ไปนิดเดียว แล้วไปหยุดที่ตู้จดหมาย',
    en: 'I step back behind the concrete pillar at the foot of the stairs and lower the bag to the floor. The beam passes a hand\'s width from where I was standing and comes to rest on the letterboxes.',
  },
  'seen.cop.1': {
    th: 'ลำไฟมาหยุดที่หน้าอกผม แล้วเลื่อนลงไปที่มือ แล้วก็ลงไปที่ถุง มันค้างอยู่ตรงนั้นนานกว่าตรงอื่น เสียงข้างนอกเปลี่ยนไปเป็นเสียงคนที่กำลังทำงาน เขาบอกให้ผมวางของลงแล้วเดินออกมาที่ประตู',
    en: 'The beam stops on my chest, moves down to my hand, and down again to the bag. It stays there longer than anywhere else. The voice outside changes to the voice of a man at his work. He tells me to put the thing down and come to the gate.',
  },
  'seen.cop.2': {
    th: 'ผมจำได้ว่าคิดเรื่องค่าปรับหนึ่งแสนวอนอยู่ตอนที่เขาก้มลงแก้ปมถุง',
    en: 'I remember that I was thinking about the fine of a hundred thousand won at the moment he bent to untie the knot.',
  },
  's4.4': {
    th: 'เขายังไม่ไป มอเตอร์ไซค์ยังติดเครื่องอยู่ และไฟฉายก็ยังส่องเข้ามาเป็นพักๆ ตึกมืดทั้งหลังตอนตีสองเป็นเรื่องที่สายตรวจต้องดูให้รู้เรื่อง ตู้ฟิวส์อยู่บนผนังห่างจากเสาไปสามก้าว',
    en: 'He does not leave. The motorbike is still running and the torch still looks in every so often. A whole building gone dark at two in the morning is the kind of thing a patrolman has to get to the bottom of. The fuse box is on the wall three steps from the pillar.',
  },
  'fuse.done': {
    th: 'ไฟบันไดติดขึ้นมาทีละชั้น ผมได้ยินเสียงตู้เย็นของห้อง 101 กลับมาคราง แล้วผมก็เดินออกไปที่ประตูเหล็กมือเปล่า แบบคนที่ลงมาดูฟิวส์',
    en: 'The stair lights come on a floor at a time, and I hear the fridge in 101 start to hum again. Then I walk out to the gate with empty hands, like a man who came down to see to the fuses.',
  },
  'cop.1': { th: 'ไฟดับเหรอครับ ผมขี่ผ่านมาเห็นมืดทั้งตึก นึกว่ามีเรื่องอะไร', en: 'Power cut, was it? I was riding past and the whole place was dark. I thought something was up.' },
  'cop.r': {
    th: 'ผมบอกว่าฟิวส์ตัดครับ ตึกนี้เป็นบ่อย ผมเลยลงมาสับให้',
    en: 'I tell him the fuses tripped, it happens a lot in this building, and I came down to throw them.',
  },
  'cop.2': { th: 'ครับ ดึกแล้ว ขึ้นไปนอนเถอะครับ ช่วงนี้มีคนแอบเอาขยะมาทิ้งแถวนี้ ถ้าเห็นใครแปลกๆ ก็แจ้งป้อมได้นะครับ', en: 'Right. It\'s late, you get back to bed. We\'ve had people dumping rubbish round here lately. If you see anyone odd, let the police box know.' },
  'cop.gone': {
    th: 'เขาแตะหมวกแล้วขี่ลงเนินไป ผมยืนฟังจนเสียงเครื่องหายไปทางถนนใหญ่ แล้วค่อยเดินกลับไปที่เสา ถุงยังอยู่ตรงที่ผมวางไว้',
    en: 'He touches his cap and rides off down the hill. I stand listening until the engine is lost towards the main road, then walk back to the pillar. The bag is where I put it.',
  },
  'd4.1': {
    th: 'ถุงใบที่สี่ลงหลุมที่สี่ คืนนี้ที่ดินไม่เหมือนเดิม มีรถตักสีเหลืองมาจอดอยู่คันหนึ่ง กับรั้วลวดเตี้ยๆ ที่เพิ่งมาขึง ป้ายบนรั้วบอกว่าจะเริ่มเกลี่ยที่วันจันทร์หน้า',
    en: 'The fourth bag into the fourth gap. The lot is not as it was tonight: a yellow excavator has been parked here, and a low wire fence newly strung. The board on the fence says levelling begins next Monday.',
  },
  'd4.2': {
    th: 'ผมยืนอ่านป้ายนั้นสองรอบ วันจันทร์หน้า เหลืออีกใบเดียว',
    en: 'I stand and read the board twice. Next Monday. One more to go.',
  },

  // ---- night 5 ----
  'w5.1': {
    th: 'คืนวันศุกร์ ถุงใบสุดท้าย ผมนั่งรอตีสองอยู่บนพื้นโดยไม่ได้เปิดไฟ ห้องเงียบแบบที่มันเงียบมาทั้งอาทิตย์ และหลังประตูก็ยังมีพวงกุญแจแขวนอยู่สองพวงเหมือนทุกคืน',
    en: 'Friday night, the last bag. I sit on the floor waiting for two o\'clock without putting a light on. The flat is quiet the way it has been quiet all week, and by the door two bunches of keys still hang, as they have every night.',
  },
  'r5.1': {
    th: 'ผมหิ้วถุงกลับเข้ามาจากระเบียง แล้วก็หยุด ป้านั่งอยู่บนพื้นห้อง ตรงข้างโต๊ะเตี้ย หันหลังให้ผม แบบคนที่รอใครสักคนกลับบ้าน แต่คอของป้ายืดสูงขึ้นไปเหมือนก้านของอะไรสักอย่าง หัวพับเอียงไปข้างหนึ่ง และแขนสองข้างเหยียดออกไปไกลเกินตัว จนฝ่ามือกับนิ้วยาวๆ วางราบอยู่บนเสื่อน้ำมัน ประตูห้องยังลงกลอนอยู่จากข้างใน และผมไม่ได้ยินเสียงอะไรเลย แม้แต่เสียงผ้าเสียดกัน',
    en: 'I carry the bag in from the balcony, and stop. She is sitting on the floor of the room beside the low table with her back to me, like somebody waiting for a person to come home. But her neck goes up like the stalk of something, the head folded over to one side, and both arms reach out much too far from her body, palms and long fingers flat on the linoleum. The door is still bolted from the inside, and I can hear nothing at all, not even cloth moving on cloth.',
  },
  'opt.leave': { th: 'เดินไปที่ประตู ไม่หันไปมอง', en: 'Walk to the door without turning to look' },
  'opt.around': { th: 'เดินอ้อมไปดูหน้า', en: 'Walk round to see her face' },
  'r5.leave': {
    th: 'ผมมองแต่กลอนประตู เดินชิดผนังฝั่งครัวไปจนถึงมัน ปลดกลอน ออกมา แล้วปิดประตูตามหลังโดยไม่หันกลับไปสักครั้ง ทางเดินข้างนอกเป็นทางเดินธรรมดา ไฟไม่กะพริบ ทุกอย่างเงียบแบบตึกที่คนหลับกันหมดแล้ว',
    en: 'I look at nothing but the bolt of the door, keep to the kitchen wall until I reach it, draw the bolt, step out, and shut the door behind me without turning round once. The corridor outside is an ordinary corridor. The light does not flicker. Everything is quiet the way a building is when everyone in it is asleep.',
  },
  'c5.1': {
    th: 'แล้วเสียงพวงกุญแจก็ดังขึ้น ประตูห้อง 301 เปิดออกเหมือนป้ายืนรออยู่หลังบานนั้นมาตลอด ป้ามองที่ถุง แล้วมองหน้าผม นานกว่าทุกคืน นานจนผมได้ยินเสียงตัวเองกลืนน้ำลาย',
    en: 'Then comes the sound of a bunch of keys. The door of 301 opens as if she had been standing behind it all this time. She looks at the bag, and then at my face, longer than on any other night, long enough for me to hear myself swallow.',
  },
  q5: { th: 'กล่องกิมจิน่ะ กินหมดแล้วฝากคืนด้วยนะ ใบนั้นป้าให้ไว้ตั้งแต่หน้าร้อน', en: 'That kimchi box. When you\'ve finished it, let me have it back, will you? I gave that one out in the summer.' },
  'q5.wash': { th: '"เดี๋ยวล้างแล้วเอามาคืนครับ"', en: '"I\'ll wash it and bring it round."' },
  'q5.which': { th: '"กล่องไหนครับ"', en: '"Which box is that?"' },
  'q5.mute': { th: 'ไม่ตอบ', en: 'Say nothing' },
  'q5.wash.r': {
    th: 'ผมบอกว่าเดี๋ยวล้างแล้วเอามาคืนครับ ทั้งที่ผมไม่รู้จักกล่องใบที่ป้าพูดถึงเลย กล่องที่ผมมีคือใบที่ป้าวางไว้เมื่อคืนวันพุธ ป้าพยักหน้าแล้วว่า ไม่ต้องรีบหรอก',
    en: 'I tell her I will wash it and bring it round, though I have no idea what box she means. The only box I have is the one she left on Wednesday night. She nods and says there is no hurry.',
  },
  'q5.which.r': {
    th: 'ผมถามว่ากล่องไหนครับ ผมมีแต่ใบที่ป้าวางไว้เมื่อคืนวันพุธ ป้ามองผมอยู่ครู่หนึ่งแล้วว่า ใบสีฟ้าน่ะ ฝาสีขาว ช่างเถอะ เดี๋ยวป้าถามเอาเอง',
    en: 'I ask which box that would be; the only one I have is the one she left on Wednesday night. She looks at me a moment and says the blue one, with the white lid. Never mind. She will ask about it herself.',
  },
  'q5.mute.r': {
    th: 'ผมไม่ได้ตอบ ผมยืนถือถุงอยู่อย่างนั้นจนป้าเป็นฝ่ายถอนสายตาก่อน ป้าพูดเบาๆ ว่าเหนื่อยสินะ แล้วก็ปิดประตู',
    en: 'I do not answer. I stand holding the bag until she is the one to look away. She says quietly that I must be tired, and shuts her door.',
  },
  'c5.2': {
    th: 'กล่องที่ให้ไว้ตั้งแต่หน้าร้อน ผมทวนประโยคนั้นอยู่ในหัวระหว่างเดินไปที่บันได ตั้งแต่หน้าร้อน ป้าไม่เคยให้อะไรผมเลยสักอย่างก่อนคืนวันพุธ',
    en: 'A box she gave out in the summer. I turn the sentence over as I walk to the stairs. In the summer. She never gave me anything at all before Wednesday night.',
  },
  's5.1': {
    th: 'ใบนี้หนักเกินจะถือมือเดียวจริงๆ ผมต้องพักทุกสิบขั้น พอถึงชานพักชั้นสองก็รู้สึกว่าน้ำหนักในมือเลื่อนลงต่ำผิดปกติ ผมวางมันลงแล้วเอามือลูบดู ก้นถุงเริ่มปริเป็นรอยยาวราวหนึ่งคืบ',
    en: 'This one truly is too heavy for one hand, and I have to rest every ten steps. On the second-floor landing I feel the weight in my grip slide lower than it should. I set it down and run a hand underneath. The bottom has begun to split, a tear about a hand\'s span long.',
  },
  's5.2': {
    th: 'ผมคุกเข่าลงข้างถุงแล้วล้วงเอาถุงสำรองกับเทปออกมา ตอนนั้นเองก็ได้ยินเสียงประตูเปิดอยู่ข้างบน ตามด้วยเสียงรองเท้าแตะลากพื้นลงบันไดมาทีละขั้น',
    en: 'I kneel beside it and get the spare bag and the tape out of my jacket. That is when I hear a door open above, and then rubber slippers dragging down the stairs a step at a time.',
  },
  'opt.stop': { th: 'หยุดมือ ลุกขึ้นยืนบังถุง', en: 'Stop, stand up, and block the bag' },
  'opt.hurry': { th: 'รีบซ้อนถุงให้เสร็จ', en: 'Hurry to get the new bag over it' },
  's5.3': {
    th: 'ผมยัดเทปกลับเข้ากระเป๋าแล้วลุกขึ้นยืนหันหลังชนมุมชานพัก ให้ถุงอยู่หลังน่องพอดี ป้าเดินลงมาถึง มือหนึ่งเกาะราวบันได อีกมือกำเหรียญ',
    en: 'I shove the tape back into my pocket and stand with my back in the corner of the landing, the bag just behind my calves. She comes down level with me, one hand on the rail, the other closed on some coins.',
  },
  's5.aunt': { th: 'อ้าว ยังไม่ไปอีกเหรอ ป้าจะลงไปร้านลุงหน่อย ยาแก้ปวดหมด', en: 'Oh, still here? I\'m only going down to the old man\'s shop. I\'m out of painkillers.' },
  's5.4': {
    th: 'ผมบอกว่าพักเหนื่อยครับ ป้าว่าบันไดตึกนี้มันชันจริง แล้วก็เดินลงไปต่อโดยไม่ได้มองต่ำกว่าหน้าผม ผมรอจนได้ยินเสียงประตูเหล็กปิด ถึงได้คุกเข่าลงอีกครั้ง',
    en: 'I say I am getting my breath. She says the stairs in this building are steep and no mistake, and goes on down without once looking lower than my face. I wait until I hear the steel gate shut before I kneel again.',
  },
  'seen.aunt.1': {
    th: 'ผมก้มหน้าก้มตาดึงถุงใบใหม่ขึ้นมาครอบ เสียงรองเท้าแตะหยุดอยู่เหนือหัวผมสองขั้น ผมเงยขึ้นไป ป้ายืนเกาะราวบันไดอยู่ตรงนั้น และไม่ได้มองหน้าผม ป้ามองลงมาที่พื้นชานพัก ตรงรอยปริ',
    en: 'I keep my head down, hauling the new bag up over the old. The slippers stop two steps above my head. I look up. She is standing there with a hand on the rail, and she is not looking at my face. She is looking down at the floor of the landing, at the split.',
  },
  'seen.aunt.2': {
    th: 'มือของป้าค่อยๆ ยกขึ้นมาปิดปาก ผมอยากจะพูดอะไรสักอย่างเรื่องค่าปรับ แต่ป้าหันหลังขึ้นบันไดกลับไปแล้ว เร็วกว่าที่คนปวดเข่าควรจะเดินได้ และคราวนี้ผมได้ยินเสียงทุกก้าว',
    en: 'Her hand comes slowly up to cover her mouth. I want to say something about the fine, but she has already turned and is going back up the stairs, faster than a woman with bad knees should be able to, and this time I hear every step.',
  },
  'd5.1': {
    th: 'ตีสี่ รถตักยังจอดอยู่ที่เดิม ผมหย่อนถุงใบที่ห้าลงในหลุมสุดท้าย หยิบกระดาษกับของที่อยู่ในกระเป๋าทั้งหมดตามลงไปด้วย แล้วลากสังกะสีมาปิด',
    en: 'Four in the morning. The excavator is parked where it was. I lower the fifth bag into the last gap, send the paper and whatever else is in my pockets down after it, and drag the iron across.',
  },
  'd5.2': {
    th: 'ผมยืนอยู่ตรงนั้นนานกว่าทุกคืน',
    en: 'I stand there longer than on any other night.',
  },
};
