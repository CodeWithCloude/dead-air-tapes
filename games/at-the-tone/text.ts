// Every line of "At the Tone" in both languages, Thai written first. Story and wording come
// from the StoryFlow board `at-the-tone`. Keys are stable ids: saves and "already read" use them.
// Nobody and no town is named. The voice on the line and the co-worker in the building are the
// same thing, so they never speak over each other. No line in here may say so out loud.
// He only knows what went through a telephone, and he never gives a wrong hint.
import type { TextTable } from '../../src/engine/types';

export const text: TextTable = {
  title: { en: 'At the Tone', th: 'เมื่อสิ้นเสียงสัญญาณ' },
  tagline: { en: 'The night one o\'clock comes twice, and the time lady stays on the line.', th: 'คืนที่ตีหนึ่งมีสองรอบ กับผู้หญิงบอกเวลาที่ไม่ยอมวางสาย' },
  synopsis: {
    en: 'A small American town, October 1986. You work nights at the telephone exchange, and tonight the whole country puts its clocks back for the winter. At two they go back to one, so the hour after one will happen twice. There is not much to the job. You walk the rooms, pick up when somebody rings, and sit over coffee with the man you have worked beside for six years. But people have been writing in since January to say that the woman who tells the time has started making conversation, and that she gets better at it every month.',
    th: 'เมืองเล็กๆ ในอเมริกา เดือนตุลาคม ปี 1986 คุณเป็นช่างกะดึกอยู่ที่ชุมสายโทรศัพท์ และคืนนี้เป็นคืนที่ทั้งประเทศปรับเวลาเข้าหน้าหนาว พอถึงตีสองต้องหมุนนาฬิกากลับไปเป็นตีหนึ่งใหม่ ชั่วโมงตีหนึ่งเลยมีอยู่สองรอบ งานไม่ได้มีอะไรมาก แค่เดินดูห้องให้ครบ รับโทรศัพท์ถ้ามีคนโทรมา แล้วก็นั่งกินกาแฟกับพี่ที่ทำงานด้วยกันมาหกปี แต่ตั้งแต่ต้นปีมีคนเขียนมาร้องเรียนเรื่อยๆ ว่าผู้หญิงในสายบอกเวลาเริ่มชวนคุย แล้วก็คุยเก่งขึ้นทุกเดือน',
  },
  notes: {
    en: 'Something that imitates people, loss of a spouse, a missing person, loneliness. No blood and no jump scares.',
    th: 'สิ่งที่เลียนแบบคน การสูญเสียคู่ชีวิต คนหายสาบสูญ ความโดดเดี่ยว ไม่มีเลือดและไม่มีฉากตกใจ',
  },

  'hour.1': { en: 'One o\'clock', th: 'ตีหนึ่ง' },
  'hour.2': { en: 'One o\'clock again', th: 'ตีหนึ่งอีกที' },

  // One man, three pictures: the player picks the sprite by speaker id.
  'who.him': { en: 'Him', th: 'พี่เขา' },
  'who.himCup': { en: 'Him', th: 'พี่เขา' },
  'who.himSide': { en: 'Him', th: 'พี่เขา' },
  'who.line': { en: 'The line', th: 'เสียงในสาย' },
  'who.uncle': { en: 'The old man', th: 'ลุง' },
  'who.caller': { en: 'The caller', th: 'ปลายสาย' },
  'who.out': { en: 'Behind the glass', th: 'คนหลังกระจก' },

  'scene.break': { en: 'the break room', th: 'ห้องพัก' },
  'scene.hall': { en: 'the front hall', th: 'โถงหน้า' },
  'scene.switch': { en: 'the switch room', th: 'ห้องสวิตช์' },
  'scene.clock': { en: 'the time machine room', th: 'ห้องเครื่องบอกเวลา' },
  'scene.board': { en: 'the old operator room', th: 'ห้องต่อสายเก่า' },
  'scene.booth': { en: 'the recording booth', th: 'ห้องอัดเสียง' },

  // ---- things carried ----
  'item.handset': { en: 'Test handset', th: 'หูช่าง' },
  'item.handset.d': { en: 'A phone with clips where the cord should end. You bite onto a pair of wires with it and listen to whether the line is any good.', th: 'หูโทรศัพท์แบบพกที่ปลายสายเป็นตัวคีบ เอาไปคีบกับสายคู่ไหนก็ฟังได้ว่าสายนั้นดีหรือเปล่า' },
  'item.card': { en: 'Time card, 1967', th: 'บัตรตอกปี 67' },
  'item.card.d': { en: 'It lay behind the rack for nineteen years. Clocked in at 22:47, and nothing at all in the column for going home.', th: 'หล่นอยู่หลังราวมาสิบเก้าปี ตอกเข้างานไว้ตอน 22:47 ส่วนช่องออกงานไม่มีอะไรเลย' },
  'item.photo': { en: 'Staff photograph', th: 'รูปพนักงาน' },
  'item.photo.d1': { en: 'She is in the front row with a microphone in her lap, looking into the camera like everybody else.', th: 'เธอนั่งอยู่แถวหน้าและถือไมค์ไว้บนตัก มองกล้องเหมือนคนอื่นๆ ในรูป' },
  'item.photo.d2': { en: 'She is in the front row with a microphone in her lap, looking past the camera, towards the break room.', th: 'เธอนั่งอยู่แถวหน้าและถือไมค์ไว้บนตัก มองเลยกล้องไปทางห้องพัก' },
  'item.log': { en: 'Duty book', th: 'สมุดเวร' },
  'item.log.d': { en: 'On the last page she wrote that there was one sentence left, and that she would go in and do it in the second one o\'clock, when nobody would ring. In the morning her coat and bag were still there, and nobody ever found her.', th: 'หน้าสุดท้ายเธอเขียนไว้ว่าเหลืออีกประโยคเดียวก็จะครบ เดี๋ยวจะเข้าไปอัดตอนตีหนึ่งรอบสอง เพราะเวลานั้นคงไม่มีใครโทรมากวน เช้าวันนั้นเสื้อกับกระเป๋าของเธอยังอยู่ แต่ไม่มีใครเจอตัวเธออีก' },
  'item.calls': { en: 'Tape of the calls', th: 'เทปสายลูกค้า' },
  'item.calls.d': { en: 'Four calls in the order they came. Play them through without stopping and you can hear it learning to talk.', th: 'สี่สายเรียงตามวันที่โทรเข้ามา ถ้าฟังต่อกันรวดเดียวจะได้ยินว่ามันพูดคล่องขึ้นเรื่อยๆ' },
  'item.reel': { en: 'Her reel', th: 'ม้วนของเธอ' },
  'item.reel.d': { en: 'What she recorded that night. The minute that goes missing on the line is on here and nowhere else.', th: 'ม้วนที่เธออัดไว้ในคืนนั้น นาทีที่หายไปจากสายมีอยู่ในนี้ที่เดียว' },
  'item.key': { en: 'Front door key', th: 'กุญแจประตูหน้า' },
  'item.key.d': { en: 'For the frosted glass door in the hall. Its hook was empty an hour ago.', th: 'ไขประตูกระจกฝ้าที่โถงหน้า เมื่อชั่วโมงก่อนตะขอของมันยังว่างอยู่' },

  // ---- 1. clocking on ----
  'in.1': {
    en: 'I came on at one that night, the same as every night, and when I opened the break room door he was already sitting there waiting for me. He slid a cup of coffee across before I had my coat off. The milk was in it, because after six years you know how a man takes his coffee.',
    th: 'คืนนั้นผมมาเข้ากะตอนตีหนึ่งเหมือนทุกคืน พอเปิดประตูห้องพักเข้าไปก็เจอพี่เขานั่งรออยู่ก่อนแล้ว แกเลื่อนแก้วกาแฟมาให้โดยที่ผมยังไม่ทันถอดเสื้อ ใส่นมมาเรียบร้อย เพราะทำงานด้วยกันมาหกปีจนรู้ว่าใครกินยังไง',
  },
  'in.2': { en: 'Sit down a minute first. You must be frozen.', th: 'มาๆ นั่งก่อน ข้างนอกหนาวแย่เลยสิ' },
  'in.3': {
    en: 'The supervisor had taped a note to the cupboard, and it was meant for me, saying not to forget to put the clock back at two. I forgot last year, and half the town turned up to church an hour early. He has not let me live it down since.',
    th: 'บนตู้มีกระดาษที่หัวหน้าเขียนแปะไว้ให้ผมโดยเฉพาะ ว่าตีสองอย่าลืมหมุนนาฬิกากลับ ปีที่แล้วผมลืม คนครึ่งเมืองเลยไปโบสถ์เร็วไปหนึ่งชั่วโมง พี่เขายังเอามาล้อจนถึงวันนี้',
  },
  'in.3b': {
    en: "Every year, end of October, the whole country puts its clocks back an hour. It gets light so late in the winter, see. Saves folk getting up for work in the pitch dark.",
    th: "ปลายตุลาทีไรเขาก็ให้ทั้งประเทศหมุนนาฬิกากลับชั่วโมงหนึ่ง หน้าหนาวมันสว่างช้า จะได้ไม่ต้องลุกมาทำงานกันมืดๆ",
  },
  'in.3c': {
    en: "So it gets to two, and back it goes to one o'clock again. Everybody home in bed gets an hour for nothing, and you and me get to sit through one o'clock twice.",
    th: "พอตีสองปุ๊บก็ถอยไปเป็นตีหนึ่งใหม่ คนที่นอนอยู่บ้านก็ได้กำไรไปชั่วโมงหนึ่ง มีแต่เราสองคนนี่แหละที่ต้องมานั่งเฝ้าตีหนึ่งกันสองรอบ",
  },
  'in.4': { en: 'The minister\'s been on the phone already, you know. Wants to hear from you what time he should unlock the church.', th: 'บาทหลวงโทรมาถามแล้วนะ ว่าปีนี้จะให้เปิดโบสถ์กี่โมงดี ให้เอ็งเป็นคนบอก' },
  'in.5': {
    en: 'Before I start I am supposed to pick up the phone and check the time line, so I did, and it was the woman it always is.',
    th: 'ก่อนเริ่มงานผมต้องยกหูเช็กสายบอกเวลาตามหน้าที่ ก็ได้ยินผู้หญิงเสียงเดิมที่ได้ยินอยู่ทุกคืน',
  },
  'line.100': { en: 'At the tone, the time will be one o\'clock exactly.', th: 'เมื่อสิ้นเสียงสัญญาณ จะเป็นเวลาหนึ่งนาฬิกาตรง' },
  'in.6': {
    en: 'Most nights the line drops by itself once she has finished. That night I stood there with the receiver to my ear for quite a while and it still had not dropped, as if there was somebody at the other end holding on as well.',
    th: 'ปกติพอเธอพูดจบสายก็จะตัดไปเอง แต่คืนนี้ผมถือหูค้างอยู่พักใหญ่มันก็ยังไม่ตัด เหมือนปลายทางยังมีคนถือสายอยู่เหมือนกัน',
  },
  'in.7': { en: 'I should have just hung up, but the quiet went on so long that I could not help wanting to say something into it.', th: 'ผมควรจะวางหูไปเฉยๆ แต่พอสายมันเงียบนานเข้าก็อดไม่ได้ที่จะพูดอะไรสักอย่าง' },
  'in.hello': { en: '"Hello?"', th: '"ฮัลโหล?"' },
  'in.thanks': { en: '"Thank you."', th: '"ขอบคุณครับ"' },
  'in.none': { en: 'Say nothing and hang up', th: 'ไม่พูดอะไร แล้ววางหู' },
  'in.hello.1': {
    en: 'I felt a bit of a fool as soon as it was out, since I know better than anyone that the other end is a cabinet full of tape. Nobody answered, and after a while the line dropped, quite gently.',
    th: 'พูดออกไปแล้วก็รู้สึกบ้าๆ อยู่เหมือนกัน เพราะผมรู้ดีกว่าใครว่าปลายทางเป็นแค่ตู้เทป ไม่มีใครตอบอะไรกลับมา แล้วสักพักสายก็ตัดไปเองเบาๆ',
  },
  'in.thanks.1': {
    en: 'My mother brought me up to thank anybody who told me something, so I thanked a cabinet full of tape, and the line dropped right after, as though that was what it had been waiting for.',
    th: 'แม่สอนมาตั้งแต่เด็กว่าใครบอกอะไรก็ต้องขอบคุณเขา ผมเลยขอบคุณตู้เทปไปตามความเคยชิน แล้วสายก็ตัดไปทันที เหมือนรอคำนี้อยู่พอดี',
  },
  'in.none.1': {
    en: 'I listened a little longer and all I could hear was my own breathing coming back down the wire, so I put the receiver down without having said a word.',
    th: 'ผมถือหูฟังอยู่อีกสักพัก ได้ยินแต่เสียงหายใจของตัวเองย้อนกลับมาในสาย แล้วก็วางลงไปโดยไม่ได้พูดอะไรสักคำ',
  },
  'in.8': { en: 'Go and have your walk round, then. Come back and sit down when your feet hurt. I\'ll be right here.', th: 'เช็กเสร็จแล้วก็ไปเดินดูให้ครบซะ เมื่อยเมื่อไหร่ค่อยกลับมานั่ง พี่อยู่ตรงนี้แหละ' },

  // ---- the break room ----
  'hs.him': { en: 'him', th: 'พี่เขา' },
  'hs.cups': { en: 'the coffee', th: 'กาแฟ' },
  'cups.h1': {
    en: 'I was most of the way down my coffee by now, but his was still full to the top. He says he likes to let it go cold first.',
    th: 'กาแฟของผมหมดไปค่อนแก้วแล้ว ส่วนของพี่เขายังเต็มอยู่เหมือนตอนที่ชงมา แกบอกว่าชอบทิ้งไว้ให้เย็นก่อนแล้วค่อยกิน',
  },
  'cups.h2': {
    en: 'My cup was full, and I could remember finishing it. His was as full as it had been all night, and the milk on top had set into a skin that stayed where it was when I tipped the cup.',
    th: 'แก้วของผมเต็ม ทั้งที่จำได้ว่าดื่มหมดไปแล้ว ส่วนแก้วของพี่เขาก็เต็มอยู่เท่าเดิมมาทั้งคืน นมข้างบนจับเป็นแผ่น พอผมลองเอียงแก้วดูมันก็ไม่ขยับตาม',
  },
  'hs.hooks': { en: 'the coat hooks', th: 'ที่แขวนเสื้อ' },
  'hooks.h1': {
    en: 'Mine was the only coat on the hooks. I supposed he had not worn one, or else had left it in the car.',
    th: 'บนที่แขวนมีเสื้อกันหนาวของผมอยู่ตัวเดียว พี่เขาคงไม่ได้ใส่เสื้อหนามา หรือไม่ก็ทิ้งไว้ในรถ',
  },
  'hooks.h2': {
    en: 'The hooks were empty, because my coat was on him. He had turned the cuffs back twice, which is how I do it, since the sleeves are too long for me.',
    th: 'ที่แขวนว่างหมดแล้วเพราะเสื้อของผมไปอยู่บนตัวพี่เขา แกพับแขนเสื้อขึ้นมาสองทบแบบเดียวกับที่ผมชอบพับ ทั้งที่ผมพับก็เพราะแขนมันยาวเกินไปสำหรับผม',
  },
  'hs.locker': { en: 'my locker', th: 'ล็อกเกอร์ของผม' },
  'locker.find': {
    en: 'My test handset was hanging in the locker with its clips wound round it, and I took it along in case I needed to listen in on something in the switch room.',
    th: 'ในล็อกเกอร์มีหูช่างของผมแขวนอยู่กับสายคีบ ผมหยิบติดมือมาด้วยเผื่อต้องไปเสียบฟังสายในห้องสวิตช์',
  },
  'locker.after': {
    en: 'All I had left in there was a broken umbrella and my other shoes. The locker beside it is his, and the padlock was on.',
    th: 'ในล็อกเกอร์เหลือแต่ร่มหักๆ กับรองเท้าอีกคู่ ตู้ข้างๆ เป็นของพี่เขา คล้องแม่กุญแจไว้ตามปกติ',
  },
  'hs.trash': { en: 'the wastebasket', th: 'ถังขยะ' },
  'trash.find': {
    en: 'Somebody had torn up a big photograph and dropped it in the wastebasket. It looked like a group picture, so I fished the bits out onto the table, and there were six of them.',
    th: 'ในถังขยะมีรูปถ่ายใบใหญ่ถูกฉีกทิ้งไว้ ดูจากเศษแล้วน่าจะเป็นรูปหมู่ ผมเลยเก็บขึ้นมาวางบนโต๊ะ นับได้หกชิ้นพอดี',
  },
  'trash.h1': {
    en: 'The wastebasket was empty now. I had another look at the picture, at her in the front row facing the camera with all the others.',
    th: 'ในถังไม่มีอะไรแล้ว ผมหยิบรูปที่ต่อไว้ขึ้นมาดูอีกที เธอนั่งอยู่แถวหน้า มองกล้องเหมือนคนอื่นๆ ทุกคนในรูป',
  },
  'trash.h2': {
    en: 'I took the picture out again. Everybody in it was still looking at the camera except her, and she was looking at something past my shoulder, so I turned round to see what it was and found myself facing the chair where he always sits.',
    th: 'ผมหยิบรูปขึ้นมาดูอีกที ทุกคนยังมองกล้องอยู่เหมือนเดิม มีแต่เธอที่มองเลยไหล่ผมไปข้างหลัง พอผมหันไปดูว่ามีอะไรก็เจอเก้าอี้ตัวที่พี่เขานั่งประจำ',
  },
  'photo.1': {
    en: 'Once it was whole I could see it was the staff of the exchange, taken a long time ago. The woman in the middle of the front row had a microphone in her lap, and she was smiling as if whoever held the camera had just made her laugh.',
    th: 'พอต่อครบก็เห็นว่าเป็นรูปพนักงานของชุมสายเมื่อนานมากแล้ว ผู้หญิงที่นั่งอยู่กลางแถวหน้าถือไมค์ไว้บนตัก ยิ้มเหมือนคนถ่ายเพิ่งพูดอะไรให้ขำ',
  },
  'photo.2': {
    en: 'I ran tape along the back and put it in my pocket. He never asked to see it, and for some reason I did not offer.',
    th: 'ผมติดเทปกาวไว้ด้านหลังแล้วเก็บใส่กระเป๋า พี่เขาไม่ได้ขอดู ผมเองก็ไม่รู้เหมือนกันว่าทำไมถึงไม่ได้ยื่นให้',
  },
  'hs.keybox': { en: 'the key cabinet', th: 'ตู้กุญแจ' },
  'keybox.h1': {
    en: 'Every key in the building was on its hook except the one for the front door. I asked him about it, and he said he had not seen it either.',
    th: 'กุญแจในตู้อยู่ครบทุกดอก ขาดไปดอกเดียวคือกุญแจประตูหน้า ผมถามพี่เขาแล้ว แกก็บอกว่าไม่เห็นเหมือนกัน',
  },
  'keybox.find': {
    en: 'The front door key was back on its hook, and I was sure that hook had been empty an hour ago. When I took it down it was warm, the way a key is when it has just come out of somebody\'s pocket.',
    th: 'กุญแจประตูหน้ากลับมาแขวนอยู่ที่เดิม ทั้งที่ชั่วโมงก่อนตะขอนั้นยังว่างอยู่แน่ๆ พอหยิบลงมาก็รู้สึกว่ามันอุ่น เหมือนเพิ่งออกมาจากกระเป๋าของใครสักคน',
  },
  'keybox.after': { en: 'The front door hook was empty again, only this time I was the one who had emptied it.', th: 'ตะขอของประตูหน้าว่างอีกแล้ว แต่คราวนี้เป็นเพราะผมหยิบมาเอง' },
  'hs.phonebook': { en: 'the phone book', th: 'สมุดเบอร์' },
  'phonebook.look': {
    en: 'The old number book lives beside the phone. Somebody spilled coffee in it so long ago that the pages have dried into one lump, and the one with the exchange\'s own numbers cannot be read at all.',
    th: 'สมุดเบอร์เล่มเก่าวางอยู่ข้างโทรศัพท์ มีคนทำกาแฟหกใส่ไว้นานจนกระดาษแห้งติดกันเป็นก้อน หน้าที่จดเบอร์ของชุมสายเองอ่านไม่ออกเลยสักตัว',
  },
  'hs.wall': { en: 'the wall clock', th: 'นาฬิกาบนผนัง' },
  'wall.h1': {
    en: 'The hands had hardly moved since I came in. It is always like that in here, you sit down with him and the night stops being in any hurry.',
    th: 'เข็มนาฬิกาแทบไม่ขยับจากตอนที่ผมเดินเข้ามา ในห้องนี้เป็นแบบนี้ทุกที พอได้นั่งคุยกับพี่เขาแล้วคืนมันก็ไม่รีบไปไหน',
  },
  'wall.h2': {
    en: 'The second hand was going round, and I could hear it even over the relays. In six years I had never once noticed that this clock made a sound.',
    th: 'เข็มวินาทีเดินอยู่ ผมได้ยินเสียงมันชัดกว่าเสียงรีเลย์เสียอีก ทั้งที่ตลอดหกปีมานี้ผมไม่เคยรู้เลยว่านาฬิกาเรือนนี้มีเสียง',
  },
  'hs.phone': { en: 'the telephone', th: 'โทรศัพท์' },
  'phone.h1': {
    en: 'I tried the time line again and she was getting on with it as usual. He asked me if everything was all right, and it so happened that she went quiet just then and did not start again until he had finished.',
    th: 'ผมยกหูฟังสายบอกเวลาอีกรอบ เธอก็บอกของเธอไปตามปกติ พอดีพี่เขาถามขึ้นมาว่าเรียบร้อยดีไหม ในสายก็เงียบลงตอนนั้นพอดี แล้วเพิ่งจะพูดต่อตอนที่แกถามจบ',
  },
  'phone.h2': {
    en: 'Somebody was breathing on the line. I listened for as long as I could stand, which was not long, and put it down.',
    th: 'ในสายมีเสียงคนหายใจอยู่ ผมฟังเท่าที่พอจะทนได้ ซึ่งก็ไม่นานเท่าไหร่ แล้วก็วาง',
  },

  // ---- sitting with him, first hour ----
  'him.open': { en: 'What is it? Something I can help with?', th: 'ว่าไง มีอะไรให้พี่ช่วยไหม' },
  'ask.cabinet': { en: 'Ask about the lock on the time machine', th: 'ถามเรื่องรหัสตู้เครื่องบอกเวลา' },
  'ask.calls': { en: 'Ask about the four recorded calls', th: 'ถามเรื่องสี่สายในเครื่องอัด' },
  'ask.photo': { en: 'Ask about the torn photograph', th: 'ถามเรื่องรูปในถังขยะ' },
  'ask.booth': { en: 'Ask about the recording booth', th: 'ถามเรื่องประตูห้องอัดเสียง' },
  'ask.drawer': { en: 'Ask which minute is missing', th: 'ถามว่าในสายขาดนาทีไหนไป' },
  'ask.time': { en: 'Ask him what time it is', th: 'ถามแกว่ากี่โมงแล้ว' },
  'ask.chat': { en: 'Talk about old times', th: 'ชวนคุยเรื่องเก่าๆ' },
  'ask.none': { en: '"It\'s nothing."', th: '"ไม่มีอะไรครับ"' },
  'hint.cabinet.1': { en: 'The time line\'s number, you mean? They used to have that up where you\'d see it the moment you walked in. Back when they wanted folks to call.', th: 'เบอร์สายบอกเวลาน่ะเหรอ เมื่อก่อนมีติดไว้ให้คนเดินเข้ามาเห็นเลยนะ สมัยที่ยังอยากให้คนโทรกันเยอะๆ' },
  'hint.cabinet.2': { en: 'That was all he said, and he went back to blowing on his coffee as if he was giving me time to work out the rest.', th: 'แกพูดแค่นั้นแล้วก็ก้มลงเป่ากาแฟต่อ เหมือนจะรอให้ผมนึกส่วนที่เหลือออกเอง' },
  'hint.photo.1': { en: 'No idea who tore it. It was in there when I came. It\'s all there, though, so it\'d go back together if you were patient with it.', th: 'ไม่รู้ใครฉีกเหมือนกัน มาถึงก็เห็นอยู่ในนั้นแล้ว แต่ยังอยู่ครบทุกชิ้นนะ ใจเย็นๆ ก็คงต่อกลับได้' },
  'hint.photo.2': { en: 'He did not look towards the wastebasket while he was saying it, or at any time after.', th: 'ตอนที่พูดแกไม่ได้หันไปมองทางถังขยะเลย พูดจบแล้วก็ยังไม่มอง' },
  'chat.1a': { en: 'Remember when your sister got married, and the cake went to the wrong house, and you had to go and ask for it back in the middle of somebody\'s wake?', th: 'จำตอนน้องสาวเอ็งแต่งงานได้ไหม ที่ร้านเอาเค้กไปส่งผิดบ้าน แล้วเอ็งต้องไปขอคืนกลางงานศพเขาน่ะ' },
  'chat.1b': {
    en: 'I laughed so hard I nearly spilled my coffee. I remembered ringing in to swap shifts that day and telling him all about it while I was still out of breath, and here he was, years later, and he even knew it had been lemon.',
    th: 'ผมหัวเราะจนกาแฟเกือบหก จำได้ว่าวันนั้นโทรมาขอแลกกะแล้วเล่าให้แกฟังทั้งที่ยังหอบอยู่ ผ่านมาตั้งหลายปีแกยังจำได้แม้กระทั่งว่าเป็นเค้กมะนาว',
  },
  'chat.2a': { en: 'Or the night the snow closed the road and you rang round three places begging for a pizza. You sounded so sad about it that the last fellow walked it over.', th: 'แล้วคืนที่หิมะปิดถนนนั่นอีก เอ็งโทรอ้อนวอนขอสั่งพิซซ่าตั้งสามร้าน เสียงอ่อยเสียจนร้านสุดท้ายเขายอมเดินมาส่งให้' },
  'chat.2b': {
    en: 'I had never told anybody about that, because I was a little ashamed of it. I supposed he must have been in the next room that night and heard me.',
    th: 'เรื่องนี้ผมไม่เคยเล่าให้ใครฟังเพราะมันน่าอายอยู่หน่อยๆ แต่คืนนั้นแกคงอยู่ห้องข้างๆ แล้วได้ยินผมคุยโทรศัพท์เข้าพอดีละมั้ง',
  },
  'chat.3a': { en: 'There was that time you rang home at three in the morning and nobody picked up, and you stayed on and let it ring.', th: 'มีอยู่คืนหนึ่งเอ็งโทรกลับบ้านตอนตีสาม ไม่มีใครรับ แต่เอ็งก็ถือสายปล่อยให้มันดังอยู่อย่างนั้นตั้งนาน' },
  'chat.3b': { en: 'It was the week my father went into the hospital. I did not know what to say, so I nodded. I had thought I was alone in the building that night.', th: 'ตอนนั้นเป็นช่วงที่พ่อเพิ่งเข้าโรงพยาบาล ผมไม่รู้จะตอบอะไรก็เลยได้แต่พยักหน้า คืนนั้นผมนึกว่าทั้งตึกมีผมอยู่คนเดียวเสียอีก' },
  'chat.3c': { en: 'Next time nobody answers, you talk to me. I\'m here all night anyway.', th: 'วันหลังถ้าโทรไปแล้วไม่มีใครรับ ก็มาคุยกับพี่สิ พี่อยู่ตรงนี้ทั้งคืนอยู่แล้ว' },
  'chat.4': {
    en: 'We went on like that for a good while, about the weather and the supervisor and nothing much, and when I looked up at the clock it might have been a minute since I sat down.',
    th: 'เราคุยกันเรื่อยเปื่อยไปอีกพักใหญ่ เรื่องดินฟ้าอากาศบ้าง เรื่องหัวหน้าบ้าง แต่พอผมเงยหน้าดูนาฬิกาก็เหมือนเพิ่งนั่งลงไปได้นาทีเดียว',
  },
  'sit.quiet': {
    en: 'So I leaned back and listened to the relays clicking on the other side of the wall, and he sat there with me and let me be. You never have to find something to say with him, and I think that is how I have lasted six years on nights.',
    th: 'ผมเอนหลังฟังเสียงรีเลย์คลิกอยู่อีกฝั่งของผนัง พี่เขาก็นั่งอยู่ด้วยเงียบๆ อยู่กับแกแล้วไม่ต้องคอยหาเรื่องมาพูด ผมคิดว่าที่อยู่กะดึกมาได้ตั้งหกปีก็เพราะแบบนี้แหละ',
  },
  'card.1': { en: 'I told him his card was still blank for tonight, and asked whether he had forgotten to clock in.', th: 'ผมบอกพี่เขาว่าบัตรของแกคืนนี้ยังว่างอยู่เลย แล้วก็ถามว่าลืมตอกเข้ามาหรือเปล่า' },
  'card.2': { en: 'Is it? Well, that\'s what happens when you get old.', th: 'อ้าว จริงเหรอ แก่แล้วก็ลืมแบบนี้แหละ' },
  'card.3': {
    en: 'He laughed and said he would see to it later, but he did not get up, and I let it go because I forget to clock in often enough myself.',
    th: 'แกหัวเราะแล้วบอกว่าเดี๋ยวค่อยเดินไปตอก แต่ก็ไม่ได้ลุก ผมเลยไม่ได้ว่าอะไรต่อ เพราะผมเองก็ลืมตอกอยู่บ่อยๆ',
  },

  // ---- 3. a sit-down, and the telephone ----
  'sit.1': {
    en: 'When my feet had had enough I went back and sat down in the break room, and he got onto the time last winter when I rang in to say I could not make it because the car would not start.',
    th: 'พอเดินจนเมื่อยผมก็กลับมานั่งที่ห้องพัก พี่เขาเล่าเรื่องเมื่อหน้าหนาวปีก่อน ที่ผมโทรมาลางานเพราะรถสตาร์ตไม่ติด',
  },
  'sit.2': { en: 'Twice on the gas and let go, twice on the gas and let go, you said, and just when it caught it died on you. And then what you called that car! I\'ve got every word of it, if you want to hear.', th: 'เอ็งบอกว่าเหยียบคันเร่งสองทีแล้วปล่อย สองทีแล้วปล่อย พอมันทำท่าจะติดก็ดับไปอีก แล้วเอ็งก็ด่ารถซะยาวเลย พี่ยังจำได้ทุกคำนะ ให้ทวนให้ฟังไหม' },
  'sit.3': {
    en: 'And he did give me every word, until I was laughing at it myself. What I like about that room is that once you are in it there is nowhere you have to be. If I did not know what to do next I could ask him, and he would tell me to try looking over here or over there, and not once did he make me feel slow.',
    th: 'แล้วแกก็ทวนให้ฟังจริงๆ จนผมหัวเราะออกมาทั้งที่เป็นเรื่องของตัวเอง ผมชอบห้องนี้ตรงที่นั่งแล้วไม่ต้องรีบไปไหน ไม่รู้จะทำอะไรต่อก็ถามแกได้ แกจะบอกให้ลองไปดูตรงนั้นตรงนี้โดยไม่เคยทำให้รู้สึกว่าโง่',
  },
  'sit.4': {
    en: 'We were still talking when the phone rang. He held up both hands to show me they were dirty, and nodded for me to get it.',
    th: 'คุยกันอยู่ดีๆ โทรศัพท์ก็ดังขึ้น พี่เขาชูมือสองข้างให้ดูว่าเปื้อน แล้วพยักหน้าให้ผมเป็นคนรับ',
  },
  'un.1': {
    en: 'It was the old man who has called to ask the time every night since his wife died. This time he did not ask, and he went all round the houses before he could bring himself to say what he wanted.',
    th: 'คนที่โทรมาคือลุงที่โทรถามเวลาทุกคืนตั้งแต่เมียเสีย แต่คืนนี้ลุงไม่ได้ถามเวลา อ้อมไปอ้อมมาอยู่นานกว่าจะยอมพูดว่าโทรมาเรื่องอะไร',
  },
  'un.2': { en: 'I\'m sorry, son, I know it\'s late. There\'s something I wanted to ask you, and it\'s... well, the lady who gives the time. Is she from around here?', th: 'ขอโทษทีนะพ่อหนุ่ม ลุงรู้ว่าดึกแล้ว ลุงแค่อยากถามอะไรหน่อย คือ... ผู้หญิงที่บอกเวลาน่ะ เขาเป็นคนแถวนี้หรือเปล่า' },
  'un.3': { en: 'Only last night she called me by a name, and there was never anybody but my wife who called me that.', th: 'คือเมื่อคืนเขาเรียกลุงด้วยชื่อเล่น แล้วชื่อนั้นทั้งชีวิตลุงก็มีแต่เมียคนเดียวที่เรียก' },
  'un.4': {
    en: 'He did not sound frightened. If anything he sounded like a man hoping I would tell him it was true, and he stayed there on the line waiting for me to say something.',
    th: 'ลุงไม่ได้ทำเสียงกลัวเลย ฟังแล้วเหมือนอยากให้ผมบอกว่าเป็นเรื่องจริงเสียมากกว่า แล้วก็ยังถือสายรอให้ผมพูดอะไรสักอย่าง',
  },
  'un.warn': { en: '"Maybe don\'t call that number for a while, sir."', th: '"ช่วงนี้ลุงอย่าเพิ่งโทรไปเบอร์นั้นนะครับ"' },
  'un.chance': { en: '"It\'s probably just a coincidence."', th: '"บังเอิญมั้งครับ"' },
  'un.warn.1': { en: 'Oh. No, all right. I can leave it alone tonight, if you think so.', th: 'อ้อ... ได้สิ ถ้าพ่อหนุ่มว่าอย่างนั้น คืนนี้ลุงไม่โทรแล้วก็ได้' },
  'un.warn.2': { en: 'He promised the way people do when they already know they are going to break it. I said good night and waited for him to hang up first.', th: 'ลุงรับปากแบบคนที่รู้อยู่แล้วว่าเดี๋ยวก็คงโทรอีก ผมบอกราตรีสวัสดิ์ แล้วรอจนลุงเป็นฝ่ายวางไปก่อน' },
  'un.chance.1': { en: 'Yes. Yes, I expect that\'s it. It isn\'t such an unusual name.', th: 'อืม คงอย่างนั้นแหละ ชื่อมันก็ไม่ได้แปลกอะไรหรอก' },
  'un.chance.2': { en: 'He gave a little laugh and thanked me, and I could hear he was sorry I had said it.', th: 'ลุงหัวเราะแหะๆ แล้วก็ขอบใจผม แต่ฟังออกว่าเสียดายอยู่หน่อยๆ ที่ผมตอบไปแบบนั้น' },
  'un.5': { en: 'How\'s the old fellow doing?', th: 'ลุงเป็นยังไงบ้าง' },
  'un.6': {
    en: 'I was halfway through telling him when it came to me that I had not said who was on the phone. But who else was it going to be at that hour, so I went on and told him the rest.',
    th: 'ผมเล่าไปได้ครึ่งเรื่องถึงนึกขึ้นได้ว่ายังไม่ได้บอกแกเลยว่าใครโทรมา แต่ดึกป่านนี้ก็คงไม่มีใครอื่นแล้ว ผมเลยเล่าต่อไปจนจบ',
  },

  // ---- the front hall ----
  'hs.door': { en: 'the front door', th: 'ประตูหน้า' },
  'door.h1': {
    en: 'The frosted glass door is kept locked at night and I come in round the back. You need the key from the break room to open it, from inside as well as out.',
    th: 'ประตูกระจกฝ้าบานนี้ล็อกไว้ตลอดกะดึก ผมเองก็เข้ามาทางประตูหลัง ถ้าจะเปิดต้องใช้กุญแจจากห้องพัก ไม่ว่าจะเปิดจากข้างในหรือข้างนอก',
  },
  'door.h2': {
    en: 'There was nothing behind the frosted glass but the lights in the parking lot, blurred into balls, and still I stood and looked at it for longer than I needed to.',
    th: 'หลังกระจกฝ้ามีแต่แสงไฟลานจอดรถเบลอเป็นดวงๆ ไม่มีใครอยู่ตรงนั้น แต่ผมก็ยังยืนมองอยู่นานกว่าที่จำเป็น',
  },
  'door.booth': {
    en: 'I had the key now, but nobody to open it for. The one place in the building I had still not been inside was the recording booth, at the far end of the old operator room.',
    th: 'ตอนนี้ผมมีกุญแจแล้ว แต่ก็ไม่รู้จะเปิดให้ใคร ทั้งตึกเหลืออยู่ที่เดียวที่ผมยังไม่เคยเข้าไปดูข้างใน คือห้องอัดเสียงที่อยู่ลึกสุดของห้องต่อสายเก่า',
  },
  'door.script': {
    en: 'I kept thinking of the script on the desk in the booth, which I had walked away from without reading.',
    th: 'ผมยังนึกถึงบทที่วางอยู่บนโต๊ะในห้องอัดเสียง เดินออกมาทั้งที่ยังไม่ได้ก้มลงไปอ่านมันดีๆ เลย',
  },
  'hs.lot': { en: 'the parking lot', th: 'ลานจอดรถ' },
  'lot.h1': {
    en: 'Mine was the only car out there, with the dew starting to settle on the windshield. I did wonder how he had got to work, and then I thought that somebody must have dropped him off.',
    th: 'มองออกไปเห็นลานจอดที่มีรถผมอยู่คันเดียว น้ำค้างเริ่มเกาะกระจกหน้าแล้ว ผมสงสัยขึ้นมาแวบหนึ่งว่าแล้วพี่เขามายังไง ก่อนจะคิดว่าคงมีคนขับมาส่งมั้ง',
  },
  'lot.h2': {
    en: 'Still only mine. I counted twice, which is a stupid thing to do with one car, and tried to think whether I had ever seen anybody drop him off.',
    th: 'ยังมีรถผมอยู่คันเดียวเหมือนเดิม ผมนับซ้ำอีกรอบทั้งที่มันก็มีอยู่คันเดียว แล้วพยายามนึกว่าหกปีมานี้เคยเห็นใครขับรถมาส่งพี่เขาบ้างไหม',
  },
  'hs.letters': { en: 'the complaints', th: 'ใบร้องเรียน' },
  'letters.1': {
    en: 'The complaints had been piling up on the counter since New Year without anybody touching them, so I picked some up to pass the time. A good many were about the same thing. They had called to ask the time, and the woman had started talking to them.',
    th: 'ใบร้องเรียนกองอยู่บนเคาน์เตอร์ตั้งแต่ต้นปีโดยไม่มีใครแตะ ผมเลยหยิบมาอ่านฆ่าเวลา หลายใบเขียนมาเรื่องเดียวกันหมด คือโทรไปถามเวลาแล้วผู้หญิงในสายชวนคุย',
  },
  'letters.h2': { en: 'I went back to the complaints, and this time I paid attention to the dates.', th: 'ผมกลับมาหยิบใบร้องเรียนขึ้นมาอ่านอีกรอบ คราวนี้ตั้งใจดูวันที่ด้วย' },
  'letters.2': {
    en: 'The one from January 9 only grumbles that she gave him the time and cut him off before he could find a pencil. By April 2 there is somebody writing that she said everything he said straight back to him, like children do when they are teasing.',
    th: 'ใบวันที่ 9 มกราคมบ่นแค่ว่าเธอบอกเวลาเสร็จก็ตัดสายใส่ ทั้งที่เขายังหาปากกาไม่เจอ พอถึงใบวันที่ 2 เมษายนก็มีคนเขียนมาว่าเขาพูดอะไรเธอก็พูดตามหมดทุกคำ เหมือนเด็กๆ ล้อกัน',
  },
  'letters.3': {
    en: 'July 17 is a lady who was asked whether she had eaten yet, and ended up chatting for ten minutes. The newest came in at the start of this month, and it is very short. It says that this time a man picked up.',
    th: 'ใบวันที่ 17 กรกฎาคมเป็นของคุณป้าคนหนึ่ง เล่าว่าโดนถามกลับมาว่ากินข้าวหรือยัง เลยเผลอคุยไปตั้งสิบนาที ส่วนใบล่าสุดส่งมาเมื่อต้นเดือนนี้เอง เขียนไว้สั้นๆ ว่าคราวนี้คนที่รับสายเป็นผู้ชาย',
  },
  'hs.rack': { en: 'the time card rack', th: 'ราวบัตรตอก' },
  'rack.1': { en: 'An old card had slipped down behind the rack and stuck there. It was from 1967, and the paper had gone nearly brown.', th: 'หลังราวบัตรตอกมีบัตรเก่าหล่นค้างอยู่ใบหนึ่ง เป็นของปี 67 กระดาษเหลืองจนแทบจะเป็นสีน้ำตาลแล้ว' },
  'rack.2': {
    en: 'Whoever it belonged to had clocked in at 22:47, and the space for clocking out was empty. I turned it over in case it was on the back, but there was nothing there either.',
    th: 'คนในบัตรตอกเข้างานไว้ตอน 22:47 แต่ไม่ได้ตอกออก ผมพลิกดูด้านหลังเผื่อจะไปตอกผิดด้าน ก็ไม่มีอะไรเหมือนกัน',
  },
  'rack.3': { en: 'It was only as I straightened up with it that I saw his card for tonight was still blank as well.', th: 'ตอนเก็บขึ้นมาผมถึงเห็นว่าบัตรของพี่เขาคืนนี้ก็ยังว่างอยู่' },
  'rack.h1': { en: 'Mine was stamped one o\'clock on the dot, and his, in the slot beside it, still had nothing on it for tonight.', th: 'บัตรของผมตอกไว้ตอนตีหนึ่งพอดี ส่วนใบของพี่เขาที่เสียบอยู่ข้างๆ คืนนี้ยังว่างอยู่' },
  'rack.h2': {
    en: 'I pulled his card out and went back through the month. He had been on time every single night, and the only blank on the whole card was tonight.',
    th: 'ผมดึงบัตรของพี่เขาออกมาไล่ดูทั้งเดือน แกตอกเข้างานตรงเวลาทุกคืนไม่เคยขาด ทั้งใบมีว่างอยู่ช่องเดียวคือของคืนนี้',
  },
  'hs.poster': { en: 'the poster', th: 'โปสเตอร์' },
  'poster.look': {
    en: 'It is an advertisement for the time line, faded nearly to nothing, with a smiling woman holding a telephone. It says to call at any hour because there is always somebody here, and under that, in big figures, 555-0143.',
    th: 'โปสเตอร์โฆษณาสายบอกเวลา สีซีดไปมากแล้ว เป็นรูปผู้หญิงยิ้มถือหูโทรศัพท์ เขียนไว้ว่าโทรมาได้ทุกเวลาเพราะเรามีคนอยู่เสมอ ข้างล่างเป็นเบอร์ตัวโตๆ ว่า 555-0143',
  },
  'hs.cphone': { en: 'the counter phone', th: 'โทรศัพท์บนเคาน์เตอร์' },
  'cphone.h1': { en: 'This one is for customers in the daytime. I have never known it to ring at night.', th: 'เครื่องนี้มีไว้ให้ลูกค้าใช้ตอนกลางวัน กลางคืนผมไม่เคยได้ยินมันดังเลยสักครั้ง' },
  'cphone.h2': {
    en: 'I picked it up and there was no dial tone, but as I was putting it back I heard a cup being set down on a table, in the receiver, the same sound his makes in the break room.',
    th: 'ผมยกขึ้นมาฟังก็ไม่มีสัญญาณอะไร แต่ตอนกำลังจะวางกลับได้ยินเสียงแก้ววางลงบนโต๊ะดังมาจากในหู เป็นเสียงเดียวกับแก้วของพี่เขาที่ห้องพัก',
  },

  // ---- the switch room ----
  'hs.racks': { en: 'the relay racks', th: 'ตู้รีเลย์' },
  'racks.h1': {
    en: 'The racks stand in rows well over my head, and every click is somebody in town calling somebody else. In the daytime it is one long rattle, but at that hour you can pick them out one by one, like the first drops when it starts to rain.',
    th: 'ตู้รีเลย์เรียงเป็นแถวสูงท่วมหัว คลิกทีหนึ่งก็คือมีคนในเมืองโทรหากันสายหนึ่ง ตอนกลางวันมันดังรัวจนแยกไม่ออก แต่ดึกๆ แบบนี้จะได้ยินทีละครั้ง เหมือนตอนฝนเพิ่งเริ่มลงเม็ด',
  },
  'racks.h2': {
    en: 'I could hear him talking in the break room. I did not know who to, but when I had stood there a while I began to notice that the relays in front of me were clicking along with him, word for word, and when he stopped they stopped.',
    th: 'ได้ยินเสียงพี่เขาคุยแว่วมาจากห้องพัก ผมไม่รู้ว่าแกคุยกับใคร แต่พอยืนฟังไปสักพักก็เริ่มจับได้ว่ารีเลย์ตรงหน้าผมคลิกตามแกทุกคำ พอแกหยุดมันก็หยุดด้วย',
  },
  'racks.late.1': { en: 'The whole row had gone quiet, and it stayed quiet until he opened his mouth behind me.', th: 'ตู้รีเลย์เงียบไปทั้งแถว แล้วก็เงียบอยู่อย่างนั้นจนพี่เขาพูดขึ้นมาข้างหลังผม' },
  'racks.late.2': { en: 'You all right? You look tired.', th: 'เป็นอะไรหรือเปล่า หน้าดูเหนื่อยๆ นะ' },
  'racks.late.3': { en: 'It clicked once for every word of that, and then it was quiet again.', th: 'มันคลิกตามทุกคำที่แกถาม ไม่ขาดไม่เกิน แล้วก็เงียบลงไปอีก' },
  'hs.jack': { en: 'the test jack', th: 'ช่องเสียบฟังสาย' },
  'jack.none': {
    en: 'There is a jack at the head of the row for listening in on a line, but my handset was still in the locker in the break room.',
    th: 'ตรงหัวแถวมีช่องไว้ให้เสียบหูช่างเข้าไปฟังสาย แต่หูช่างของผมยังแขวนอยู่ในล็อกเกอร์ที่ห้องพัก',
  },
  'jack.1': {
    en: 'I plugged in to the time line. Nobody was calling it, but she was talking all the same, running through the minutes one after another as if she was practising.',
    th: 'ผมเสียบหูช่างเข้ากับสายบอกเวลา ตอนนั้นไม่มีใครโทรเข้ามาเลย แต่เธอก็ยังพูดของเธออยู่ ไล่บอกไปทีละนาทีเหมือนคนซ้อมท่องอะไรอยู่คนเดียว',
  },
  'jack.2': { en: 'One forty-nine... One-fifty... One fifty-two... One fifty-three...', th: 'หนึ่งนาฬิกาสี่สิบเก้านาที... หนึ่งนาฬิกาห้าสิบนาที... หนึ่งนาฬิกาห้าสิบสองนาที... หนึ่งนาฬิกาห้าสิบสามนาที...' },
  'jack.h1': {
    en: 'I thought I had misheard, so I waited for her to come round again, and she skipped it in the same place. The tape must have stretched. I made a note to tell the day man.',
    th: 'ผมนึกว่าตัวเองฟังผิด เลยรอจนเธอวนกลับมาอีกรอบ ก็ยังข้ามไปตรงเดิม เทปคงจะยืด ผมเลยจดไว้ว่าต้องบอกช่างกะเช้า',
  },
  'jack.h2': {
    en: 'She skipped the same one she always does, and I had my pencil out to write it down when she stopped in the middle of the next.',
    th: 'เธอข้ามนาทีเดิมไปเหมือนทุกรอบ ผมกำลังจะหยิบปากกามาจด แต่พอขึ้นนาทีต่อไปได้ครึ่งเดียวเธอก็หยุด',
  },
  'jack.h2b': { en: 'Are you still there?', th: 'ยังฟังอยู่หรือเปล่า' },
  'hs.ladder': { en: 'the ladder', th: 'บันได' },
  'ladder.h1': {
    en: 'Two summers ago the power went out and the two of us sat on this ladder and shared a sandwich in the dark, and he told me that when he was a boy he had wanted to drive trains. I have always remembered it, because he hardly ever talks about himself.',
    th: 'เมื่อสองปีก่อนไฟดับทั้งตึก ผมกับพี่เขาเลยมานั่งแบ่งแซนด์วิชกันกินมืดๆ อยู่บนบันไดตัวนี้ แกเล่าว่าตอนเด็กๆ อยากเป็นคนขับรถไฟ ผมจำได้มาตลอดเพราะแกไม่ค่อยเล่าเรื่องตัวเองให้ฟัง',
  },
  'ladder.h2': {
    en: 'I looked at the ladder and thought about the trains again. The phones were dead that night, so nobody in the world could know about that except him and me.',
    th: 'ผมมองบันไดแล้วก็นึกถึงเรื่องรถไฟขึ้นมาอีก คืนนั้นโทรศัพท์ใช้ไม่ได้ทั้งตึก เรื่องนั้นเลยไม่มีใครในโลกรู้นอกจากแกกับผม',
  },
  'hs.lamps': { en: 'the trouble lamps', th: 'แผงไฟเตือน' },
  'lamps.h1': { en: 'Not one of the trouble lamps was lit, which means nothing in the building is broken, and I signed the sheet to say so.', th: 'ไฟเตือนดับอยู่ทุกดวง แปลว่าคืนนี้ไม่มีอะไรเสีย ผมก็เซ็นชื่อลงในใบตรวจไปตามนั้น' },
  'lamps.h2': {
    en: 'One lamp was on, the one for the inside line to the break room. It comes on when that phone is in use, and it had not been in use when I left, because I had seen the receiver lying in its cradle.',
    th: 'มีไฟติดอยู่ดวงเดียว เป็นไฟสายในของห้องพัก ซึ่งจะติดก็ต่อเมื่อมีคนใช้โทรศัพท์เครื่องนั้นอยู่ แต่ตอนผมเดินออกมา หูโทรศัพท์ก็ยังวางอยู่บนแป้นดีๆ',
  },

  // ---- the time machine room ----
  'hs.cabinet': { en: 'the time machine', th: 'ตู้เครื่องบอกเวลา' },
  'cabinet.locked': {
    en: 'The time machine lives in a steel cabinet with a four-figure lock. I only have to open it a few times a year, which is just seldom enough to forget the number every time.',
    th: 'เครื่องบอกเวลาอยู่ในตู้เหล็กที่ล็อกรหัสสี่หลักไว้ ผมต้องเปิดแค่ปีละไม่กี่หน ก็เลยลืมเลขทุกครั้งที่จะใช้',
  },
  'cabinet.open': {
    en: 'The door came open with a breath of old machine oil. Her tape is on the reels at the top, and at the bottom there is a recorder for customer calls that I have never seen anybody listen to.',
    th: 'ประตูตู้ดีดออกมาพร้อมกลิ่นน้ำมันเครื่องเก่าๆ ข้างบนเป็นล้อเทปเสียงของเธอ ส่วนข้างล่างมีเครื่องอัดสายลูกค้าที่ผมไม่เคยเห็นใครเปิดฟัง',
  },
  'cabinet.h1': {
    en: 'The reels were going round as they should. The recorder underneath is not mine to look after, and as long as the top half is turning I can put a tick on the sheet and leave it alone.',
    th: 'ล้อเทปหมุนอยู่ตามที่ควรจะเป็น ส่วนเครื่องอัดข้างล่างไม่ใช่งานของผม ตราบใดที่ข้างบนยังหมุนอยู่ ผมก็ติ๊กในใบตรวจแล้วปล่อยมันไว้อย่างนั้นได้',
  },
  'cabinet.h2': {
    en: 'The reels had stopped. I picked up the phone to be sure, and she was still telling the time. So I looked at the recorder underneath instead, and there were four calls on it, with no dates on any of them.',
    th: 'ล้อเทปหยุดหมุนไปแล้ว ผมยกหูขึ้นฟังให้แน่ใจก็ยังได้ยินเธอบอกเวลาอยู่ ผมเลยหันมาดูเครื่องอัดข้างล่างแทน ในนั้นมีอยู่สี่สาย แต่ไม่ได้จดวันที่ไว้สักสาย',
  },
  'cabinet.after': { en: 'The reels were still not moving, and the recorder was empty now that I had taken the tape out.', th: 'ล้อเทปยังหยุดนิ่งอยู่อย่างเดิม ส่วนเครื่องอัดข้างล่างก็ว่างแล้ว เพราะผมถอดม้วนออกมา' },
  'calls.1': {
    en: 'I put them in order by the dates on the complaints and let them run. On the first she gives the time and is gone. On the second she says whatever the customer says, like a child learning to talk, and by the third she is asking if they have eaten yet as easily as anybody would.',
    th: 'ผมเรียงตามวันที่บนใบร้องเรียนแล้วเปิดฟังต่อกันรวดเดียว สายแรกเธอบอกเวลาแล้วตัดไปเฉยๆ สายที่สองเธอพูดตามลูกค้าเหมือนเด็กหัดพูด พอถึงสายที่สามเธอก็ถามว่ากินข้าวหรือยังได้คล่องเหมือนคนทั่วไปแล้ว',
  },
  'calls.2': { en: 'On the last one it is a man who picks up. The caller was him, saying that the car had died on him and he would not be in tonight.', th: 'สายสุดท้ายคนที่รับเป็นผู้ชาย ส่วนคนที่โทรมาคือพี่เขา โทรมาบอกว่ารถเสีย คืนนี้คงเข้าไม่ได้' },
  'calls.3': { en: 'That\'s all right. Don\'t you worry about it, I can manage on my own.', th: 'ไม่เป็นไรครับพี่ ไม่ต้องห่วงนะ เดี๋ยวทางนี้ผมดูให้เอง' },
  'calls.4': {
    en: 'The voice was mine. The machine had put it down as nine o\'clock this evening, and at nine o\'clock this evening I was at home in bed, and had never taken any such call.',
    th: 'เสียงนั้นเป็นเสียงผมเอง เครื่องลงเวลาไว้ว่าสามทุ่มของคืนนี้ ซึ่งตอนสามทุ่มผมยังนอนอยู่ที่บ้าน และไม่เคยรับสายนี้เลย',
  },
  'calls.5': {
    en: "I wound it back and listened to the woman again. What the company puts out on that line is a tape somebody recorded in 1967. It ought to be able to give the time and nothing else, and it had no business asking anyone whether they had eaten.",
    th: "ผมกรอเทปกลับไปฟังเสียงผู้หญิงอีกรอบ เสียงที่บริษัทใช้อยู่เป็นเทปที่อัดไว้ตั้งแต่ปี 67 มันควรจะบอกได้แค่เวลา ไม่น่าจะถามใครได้ว่ากินข้าวหรือยัง",
  },
  'calls.6': {
    en: "I do not think the woman who made that tape has been on the line for a long time. Something had taken her voice to use and learned to talk from the people who rang in, one after another, until by now it could do mine as well.",
    th: "ผู้หญิงที่อัดเสียงไว้คงไม่ได้อยู่ในสายนี้มาตั้งนานแล้ว มีอะไรสักอย่างเอาเสียงของเธอไปใช้ แล้วก็หัดพูดจากคนที่โทรเข้ามาทีละคน จนตอนนี้มันพูดเป็นเสียงผมได้ด้วย",
  },
  'hs.scribble': { en: 'writing on the cabinet', th: 'รอยปากกาข้างตู้' },
  'scribble.look': {
    en: 'One of the men before me has written on the side of the cabinet that it is just the last four figures of the time line\'s number, so that people would stop asking him. He did not think to write down the number.',
    th: 'ช่างรุ่นก่อนเอาปากกาเขียนไว้ข้างตู้ว่าใช้เลขท้ายของเบอร์สายบอกเวลานี่แหละ จะได้ไม่ต้องคอยถามกัน แต่ไม่ได้เขียนไว้ว่าเบอร์สายบอกเวลาคือเบอร์อะไร',
  },
  'hs.bigclock': { en: 'the master clock', th: 'นาฬิกาเรือนใหญ่' },
  'bigclock.early': {
    en: 'This is the one I have to put back at two, and there was plenty of time yet. I could see to the other rooms, and go and sit with him for a bit, and still be back here for it.',
    th: 'นาฬิกาเรือนนี้แหละที่ผมต้องหมุนกลับตอนตีสอง แต่ยังเหลือเวลาอีกเยอะ เดินดูห้องอื่นแล้วกลับไปนั่งพักกับพี่เขาก่อนสักหน่อยก็ยังทัน',
  },
  'bigclock.ask': { en: 'If there was nothing else I wanted to do first, I might as well stay here until it was time to put the clock back.', th: 'ถ้าไม่มีอะไรต้องไปทำที่ห้องอื่นอีก ผมจะรออยู่ตรงนี้จนถึงเวลาหมุนนาฬิกาเลยก็ได้' },
  'bigclock.stay': { en: 'Wait here and put the clock back', th: 'รออยู่ตรงนี้ แล้วหมุนนาฬิกากลับ' },
  'bigclock.go': { en: 'Not yet, walk round once more', th: 'ยังก่อน ขอเดินอีกรอบ' },
  'bigclock.left': { en: 'I left it to run. I would not forget it this year, not with him there to remind me.', th: 'ผมปล่อยให้มันเดินต่อไปก่อน ปีนี้ไม่ลืมแน่ เพราะยังมีพี่เขาคอยเตือนอยู่ทั้งคน' },
  'bigclock.h2': {
    en: 'I had put those hands back myself. They were going round again as though nobody had told them they had already done this hour once.',
    th: 'ผมเป็นคนหมุนเข็มพวกนี้กลับมาเองกับมือ แล้วมันก็เดินของมันไปอีกรอบ เหมือนไม่มีใครบอกว่าชั่วโมงนี้มันเดินผ่านมาแล้วครั้งหนึ่ง',
  },
  'hs.testphone': { en: 'the test phone', th: 'โทรศัพท์ทดสอบ' },
  'testphone.h1': { en: 'The test phone is wired straight to the time line. I listened to her for a while, and she agreed with the clock on the wall to the second.', th: 'โทรศัพท์เครื่องนี้ต่อตรงเข้ากับสายบอกเวลา ผมยกฟังอยู่พักหนึ่ง เธอบอกตรงกับนาฬิกาบนผนังทุกวินาที' },
  'testphone.h2a': { en: 'I picked up the test phone, and it was not the time that she told me.', th: 'ผมยกหูโทรศัพท์ทดสอบขึ้นมา แต่สิ่งที่เธอพูดคราวนี้ไม่ใช่เวลา' },
  'testphone.h2b': { en: 'Have you... eaten yet... son? Your coffee... will be getting... cold.', th: 'กินข้าว... หรือยัง... พ่อหนุ่ม เดี๋ยวกาแฟ... จะเย็น... หมดนะครับ' },
  'testphone.h2c': {
    en: 'If you listened you could tell the words had come from different people. Some of them were hers and some were the old man\'s, and there was one that I was quite sure was me.',
    th: 'ฟังดีๆ แล้วแต่ละคำมาจากคนละเสียงกัน บางคำเป็นของเธอ บางคำเป็นของลุง แล้วก็มีอยู่คำหนึ่งที่ผมแน่ใจว่าเป็นเสียงของผมเอง',
  },

  // ---- 5. putting the clock back ----
  'turn.1': {
    en: 'When it was nearly two I was in there with the clock, and he had come along after me and was standing at my back, I suppose in case I forgot again. I opened the glass and wound the hands round to one.',
    th: 'พอใกล้ตีสองผมก็ไปยืนอยู่หน้านาฬิกา พี่เขาเดินตามมาดูอยู่ข้างหลัง คงกลัวผมลืมอีก ผมเปิดฝากระจกแล้วหมุนเข็มย้อนกลับไปที่ตีหนึ่ง',
  },
  'turn.2': {
    en: 'The relays had been going all night, and then all through the building they stopped, and it lasted long enough for me to turn and look at him before they took up again where they had left off.',
    th: 'แล้วเสียงรีเลย์ที่ดังอยู่ทั้งคืนก็หยุดไปทั้งตึก นานพอที่ผมจะหันไปมองหน้าแก ก่อนที่มันจะกลับมาดังตามเดิม',
  },
  'turn.3': { en: 'I picked up the phone to check the line.', th: 'ผมยกหูขึ้นเช็กสายอีกครั้ง' },
  'turn.4': { en: 'It was the same woman, and it was one o\'clock, as it ought to be. He gave me a pat on the shoulder.', th: 'ผู้หญิงคนเดิมบอกว่าตีหนึ่งตรงอย่างที่ควรจะเป็น พี่เขาเลยตบบ่าผมเบาๆ' },
  'turn.5': { en: 'There you are. You remembered, this time.', th: 'เห็นไหม คราวนี้ไม่ลืมนะ' },

  // ---- 6. one o'clock again ----
  'wake.1': {
    en: 'Back in the break room, the coffee I had finished ages ago was full again. I took it that he had made me a fresh one, until I saw that his own cup was as full as it had been an hour before, with the milk gone to a skin on top.',
    th: 'ผมกลับมาที่ห้องพักแล้วเห็นว่ากาแฟแก้วที่ดื่มหมดไปตั้งนานแล้วกลับมาเต็มเหมือนเดิม ผมคิดว่าพี่เขาคงชงให้ใหม่ จนมองไปเห็นแก้วของแกที่ยังเต็มอยู่เท่าเมื่อชั่วโมงก่อน นมข้างบนจับเป็นแผ่นแล้ว',
  },
  'wake.2': { en: 'The coat I had hung up was on his back.', th: 'ส่วนเสื้อที่ผมแขวนไว้ก็ไปอยู่บนตัวแก' },
  'wake.3': { en: 'Lend it to me a while, would you? It\'s cold.', th: 'ขอยืมหน่อยนะ มันหนาว' },
  'wake.4': {
    en: 'I did not mind about the coat. I sat down where I had been sitting and tried to behave the way I usually do, but it was not as comfortable as it had been an hour ago, and when I looked up at the wall I saw that the clock was going.',
    th: 'ผมก็ไม่ได้ว่าอะไร ได้แต่นั่งลงที่เดิมแล้วพยายามทำตัวตามปกติ แต่มันไม่สบายเหมือนเมื่อชั่วโมงก่อน และพอเงยหน้าดูนาฬิกาบนผนัง ผมก็เพิ่งสังเกตว่าเข็มมันเดินอยู่',
  },
  'wake.5': { en: 'An hour ago I had sat in that same chair for I do not know how long, and the hands had barely moved at all.', th: 'ทั้งที่ชั่วโมงก่อนผมนั่งอยู่ตรงนี้เป็นนานสองนานโดยที่มันแทบไม่ขยับ' },

  'greet.1': { en: 'He looked up as I came over to him.', th: 'พี่เขาเงยหน้าขึ้นมาตอนที่ผมเดินเข้าไปใกล้' },
  'greet.hello': { en: 'Hello?', th: 'ฮัลโหล?' },
  'greet.hello.1': {
    en: 'He said it exactly as I had said it to the line an hour ago, even to the way I had let the end of it trail off because I felt foolish. I looked at the telephone and then back at him, and he was smiling at me.',
    th: 'แกขึ้นเสียงลงเสียงเหมือนที่ผมพูดกับสายเมื่อชั่วโมงก่อนทุกอย่าง แม้แต่ตรงท้ายที่ผมเสียงอ่อยลงเพราะรู้สึกบ้าๆ ผมหันไปมองโทรศัพท์แล้วหันกลับมามองแก แกก็ยังยิ้มให้อยู่',
  },
  'greet.thanks': { en: 'Thank you.', th: 'ขอบคุณครับ' },
  'greet.thanks.1': {
    en: 'I had not given him anything. He said it exactly as I had said it to the line an hour ago, the same little drop at the end, and in six years I had never heard him thank anybody in that voice.',
    th: 'ผมยังไม่ได้ให้อะไรแกเลย แต่แกขึ้นเสียงลงเสียงเหมือนที่ผมพูดกับสายเมื่อชั่วโมงก่อนทุกอย่าง แล้วหกปีมานี้ผมก็ไม่เคยได้ยินแกพูดครับกับผมเลยสักคำ',
  },
  'greet.none.1': {
    en: 'He did not say anything, he only sat there breathing, and it took me some time to work out that he was doing it in step with me. I held my breath to see, and he held his.',
    th: 'แกไม่ได้พูดอะไร แค่นั่งหายใจอยู่ ผมใช้เวลาพักหนึ่งกว่าจะรู้ตัวว่าแกหายใจจังหวะเดียวกับผม พอผมลองกลั้นไว้ดู แกก็กลั้นตาม',
  },
  'test.1': { en: 'I wanted him to say something, anything at all, that would let me stop thinking what I was thinking.', th: 'ผมอยากให้แกตอบอะไรก็ได้ที่ทำให้ผมเลิกคิดมาก' },
  'test.phone': { en: 'Ask about the night the car would not start', th: 'ถามเรื่องคืนที่ผมโทรมาลางานเพราะรถเสีย' },
  'test.face': { en: 'Ask what we talked about on the ladder', th: 'ถามเรื่องที่เคยคุยกันตอนนั่งกินแซนด์วิชบนบันได' },
  'test.none': { en: 'Better not to ask', th: 'ไม่ถามดีกว่า' },
  'test.phone.1': { en: 'You rang at eighteen minutes to midnight. Nineteen times you\'d tried it, you said, and there was a dog barking next door the whole while.', th: 'เอ็งโทรมาตอนห้าทุ่มสี่สิบสอง บอกว่าลองสตาร์ตมาสิบเก้าทีแล้ว ข้างหลังมีเสียงหมาข้างบ้านเห่าอยู่ตลอดเลย' },
  'test.phone.2': { en: 'He had it all right, and in more detail than I had it myself. I could not have told you there was a dog.', th: 'แกตอบถูกทุกอย่าง ละเอียดกว่าที่ผมจำได้เองเสียอีก เรื่องหมาเห่านี่ผมลืมไปแล้วด้วยซ้ำ' },
  'test.face.1': { en: 'Oh, I\'m getting old, it\'s gone clean out of my head. Why don\'t you tell it to me again?', th: 'โอ๊ย แก่แล้ว ลืมหมดแล้ว ไหนลองเล่าให้ฟังใหม่ซิ' },
  'test.face.2': {
    en: 'He smiled and tipped his head a little closer, as if he really did want to hear it. I told him never mind, it was nothing important.',
    th: 'แกยิ้มแล้วเอียงหัวเข้ามาใกล้อีกนิด เหมือนอยากฟังจริงๆ ผมเลยบอกไปว่าช่างมันเถอะครับ ไม่ได้สำคัญอะไร',
  },
  'test.none.1': { en: 'I kept quiet, and after a bit it was he who asked me something.', th: 'ผมเลยนั่งเงียบอยู่อย่างนั้น แต่แกกลับเป็นฝ่ายถามผมขึ้นมาแทน' },
  'test.none.2': { en: 'Did you have a dog, when you were a kid?', th: 'ตอนเด็กๆ ที่บ้านเคยเลี้ยงหมาหรือเปล่า' },
  'test.none.3': {
    en: 'He made it sound like small talk, but he had stopped with the cup halfway up, waiting to hear. I said I did not remember, though I remember that dog perfectly well.',
    th: 'แกถามเหมือนชวนคุยไปเรื่อย แต่ถือแก้วค้างไว้กลางอากาศเพื่อรอฟังคำตอบ ผมบอกไปว่าจำไม่ได้แล้ว ทั้งที่จริงๆ ยังจำหมาตัวนั้นได้ดี',
  },

  'hint.calls.1': { en: 'Those four? Go by when folks wrote in about them. People always put the date on when they\'re angry.', th: 'สี่สายนั่นเหรอ ก็ดูตามที่คนเขาเขียนมาร้องเรียนสิ คนเราเวลาโมโหชอบลงวันที่ไว้ให้เสร็จสรรพ' },
  'hint.booth.1': { en: 'Whoever books that room uses the time they clocked in. The last one came in a little before eleven at night. Her card will still be round by the rack somewhere.', th: 'ห้องนั้นใครจองก็ใช้เวลาเข้างานของตัวเอง คนสุดท้ายที่จองเข้ามาตอนก่อนห้าทุ่มนิดเดียว บัตรเขาน่าจะยังตกอยู่แถวๆ ราวนั่นแหละ' },
  'hint.booth.2': { en: 'I asked how he knew when she had come in, and he said that he had heard her.', th: 'ผมถามว่าแกรู้ได้ยังไงว่าเขาเข้ามากี่โมง แกบอกว่าก็ได้ยินเสียงเขาเดินเข้ามา' },
  'hint.drawer.1': { en: 'I went through the minutes with him one at a time, and he could say every one of them without stopping to think, until we came to the one that was smudged.', th: 'ผมไล่ถามแกไปทีละนาที แกก็บอกได้หมดโดยไม่ต้องคิดเลย จนมาถึงนาทีที่หมึกเลอะอยู่' },
  'hint.drawer.2': { en: 'Your coffee\'s gone cold, look. Let me make you another.', th: 'นี่ กาแฟเย็นหมดแล้วนะ เดี๋ยวพี่ชงให้ใหม่ดีกว่า' },
  'hint.drawer.3': {
    en: 'He had not told me wrong all night, and he had not told me wrong then. He just had not answered. If I wanted to know which one she leaves out, I would have to go and listen for it in the switch room.',
    th: 'ทั้งคืนแกไม่เคยบอกผมผิดเลยสักครั้ง ครั้งนี้ก็ไม่ได้บอกผิด แค่ไม่ยอมตอบ ถ้าอยากรู้ว่าเธอข้ามนาทีไหนไป ผมคงต้องเอาหูช่างไปเสียบฟังเองที่ห้องสวิตช์',
  },
  'time.1': { en: 'I asked him the time, not very seriously, and he gave it to me in minutes and seconds without looking round. I turned to check, and he was right.', th: 'ผมถามเล่นๆ ว่ากี่โมงแล้ว แกตอบมาเป็นนาทีกับวินาทีโดยไม่ได้หันไปดูนาฬิกาเลย พอผมหันไปดูเองก็ตรงเป๊ะ' },
  'time.2': { en: 'It made him laugh, and it was the same laugh he had been giving me all night, and it stopped in the same place.', th: 'แกหัวเราะที่เห็นผมทำหน้าแบบนั้น เป็นเสียงหัวเราะเดียวกับที่ได้ยินมาทั้งคืน แล้วก็หยุดลงตรงที่เดิมด้วย' },
  'none.h2': { en: 'I shook my head and he nodded, and went on smiling at me, and did not seem to be in any hurry for me to leave.', th: 'ผมส่ายหน้า แกก็พยักหน้ารับแล้วยิ้มให้อยู่อย่างนั้น ไม่ได้ทำท่าว่าอยากให้ผมรีบไปไหน' },

  // ---- the old man, second time ----
  'again.warn.1': {
    en: 'I was worried about the old man after what I had told him, so I rang him up. I let it go on until I noticed I was counting, and at twenty I put it down. He had told me once that he keeps the phone beside his bed.',
    th: 'ผมนึกเป็นห่วงลุงขึ้นมาหลังจากที่ห้ามไว้แบบนั้น เลยลองโทรไปหา ปล่อยให้มันดังอยู่นานจนเผลอนับ พอครบยี่สิบครั้งก็วาง ลุงเคยบอกว่าวางโทรศัพท์ไว้ข้างเตียงตลอด',
  },
  'again.warn.2': { en: 'Nobody home? He\'ll turn up. He always rings sooner or later.', th: 'ไม่มีใครรับเหรอ เดี๋ยวลุงแกก็โทรมาเองแหละ โทรมาทุกคืนอยู่แล้ว' },
  'again.warn.3': { en: 'I had not told him who I was calling that time either.', th: 'คราวนี้ผมก็ยังไม่ได้บอกแกเหมือนกันว่าโทรหาใคร' },
  'again.chance.1': { en: 'I had not got as far as touching the phone when it started to ring.', th: 'ผมยังไม่ทันได้แตะหูโทรศัพท์ มันก็ดังขึ้นมาเสียก่อน' },
  'again.chance.2': {
    en: 'It was the old man\'s call from an hour ago, word for word. He cleared his throat in the same place and he ran out of breath in the same place, and the only thing that was different was that the voice saying it was a woman\'s.',
    th: 'ทุกคำเหมือนที่ลุงพูดเมื่อชั่วโมงก่อนไม่มีผิด ทั้งตรงที่กระแอมและตรงที่หยุดหายใจ ผิดกันอยู่อย่างเดียวคือเสียงที่พูดเป็นเสียงผู้หญิง',
  },

  // ---- the old operator room ----
  'hs.log': { en: 'the duty book', th: 'สมุดเวร' },
  'log.1': { en: 'There was a duty book on the desk in very tidy handwriting, and every night for months she had put down which of the minutes she had got recorded.', th: 'บนโต๊ะมีสมุดเวรเล่มหนึ่ง ลายมือในนั้นเรียบร้อยมาก จดไว้ทุกคืนติดกันหลายเดือนว่าคืนไหนอัดเสียงบอกเวลานาทีไหนไปแล้วบ้าง' },
  'log.2': {
    en: 'The last page is from the night the clocks went back in 1967. She writes that there is one sentence to go, and she will do it in the second one o\'clock, since nobody is likely to ring and bother her then.',
    th: 'หน้าสุดท้ายเป็นคืนที่ปรับนาฬิกาเมื่อปี 67 เธอเขียนว่าเหลืออีกประโยคเดียวก็จะอัดครบ เดี๋ยวจะเข้าไปอัดตอนตีหนึ่งรอบสอง เพราะเวลานั้นคงไม่มีใครโทรมากวน',
  },
  'log.3': {
    en: "Under that the writing changes to the morning supervisor's. He put down at six o'clock that her coat and bag were still hanging in the break room, that he had been all over the building and could not find her, and that the watchman had not seen anybody leave.",
    th: "ใต้บรรทัดนั้นเป็นลายมือของหัวหน้ากะเช้า เขาลงไว้ตอนหกโมงว่าเสื้อกับกระเป๋าของเธอยังแขวนอยู่ในห้องพัก แต่เดินหาทั้งตึกแล้วไม่เจอตัว ถามยามก็บอกว่าไม่เห็นใครเดินออกไป",
  },
  'log.4': {
    en: "I turned over a good many more pages. At first somebody asks every day whether there has been any news of her, and then, the month after, there is only a note to say that they need not find anyone else to do the recording, because the time line was still talking away as usual.",
    th: "ผมพลิกดูต่ออีกหลายหน้า ช่วงแรกยังมีคนเขียนถามกันทุกวันว่าได้ข่าวเธอบ้างหรือยัง จนเดือนต่อมามีคนลงไว้แค่ว่าไม่ต้องหาใครมาอัดเสียงแทนแล้ว เพราะสายบอกเวลาก็ยังพูดของมันได้ตามปกติ",
  },
  'log.after': { en: 'There was a clean square in the dust where the book had been.', th: 'บนโต๊ะเหลือแต่รอยสี่เหลี่ยมที่ไม่มีฝุ่นจับ ตรงที่สมุดเวรเคยวางอยู่' },
  'hs.panel': { en: 'the switchboard', th: 'แผงต่อสาย' },
  'panel.h1': {
    en: 'In the days when a person had to connect your call, the girls sat in a row along here. Now there is just the board, hundreds of holes and a great deal of dust.',
    th: 'สมัยที่ยังต้องใช้คนต่อสาย พนักงานผู้หญิงจะนั่งเรียงกันอยู่ตรงนี้ ตอนนี้เหลือแค่แผงที่มีรูเสียบเป็นร้อยๆ รูกับฝุ่นอีกเต็มไปหมด',
  },
  'panel.h2': {
    en: 'One cord was plugged in, on a board that had its power cut off before I ever worked here. I bent down to read the label under the hole, and it said break room.',
    th: 'มีสายเส้นหนึ่งเสียบคาไว้ ทั้งที่แผงนี้ถูกตัดไฟไปตั้งแต่ก่อนผมเข้ามาทำงาน ผมก้มลงไปอ่านป้ายใต้ช่อง เขียนว่าห้องพัก',
  },
  'hs.sign': { en: 'the notice', th: 'ป้ายบนผนัง' },
  'sign.look': {
    en: 'The notice beside the board is about the recording booth. Whoever books it is to set the lock to the time on her own card when she clocked in. There was one booking slip still pinned underneath, for the last week of October 1967.',
    th: 'ป้ายข้างแผงบอกกติกาของห้องอัดเสียงไว้ว่า ใครจองห้องให้ใช้เวลาตอกบัตรเข้างานของตัวเองเป็นรหัส ใต้ป้ายยังมีใบจองติดค้างอยู่ใบเดียว ลงไว้ปลายเดือนตุลาคม ปี 67',
  },
  'hs.headsets': { en: 'the headsets', th: 'หูฟังพนักงาน' },
  'headsets.look': { en: 'The operators\' headsets were still hanging over the board as they were the day the room was closed, with a few empty hooks for the ones that were taken down and never hung up again.', th: 'หูฟังของพนักงานต่อสายยังแขวนทิ้งไว้เหนือแผงเหมือนวันที่เลิกใช้ ส่วนตะขอที่ว่างอยู่ก็คงเป็นของคนที่หยิบไปแล้วไม่ได้เอากลับมาแขวน' },
  'hs.boothdoor': { en: 'the booth door', th: 'ประตูห้องอัดเสียง' },
  'boothdoor.h1': {
    en: 'The booth has been locked since before my time. It has a push-button lock that takes four figures, and the buttons were so stiff I could not get one of them to go down, so I gave up on it.',
    th: 'ห้องอัดเสียงล็อกมาตั้งแต่ก่อนที่ผมจะเข้ามาทำงาน ที่ประตูเป็นล็อกแบบกดรหัสสี่หลัก แต่ปุ่มมันฝืดจนกดไม่ลงสักปุ่ม ผมลองอยู่สองสามทีแล้วก็เลิก',
  },
  'boothdoor.h2': { en: 'Nobody has had that lock open since before my time, and yet the buttons went down as easily as if they were used every day.', th: 'ล็อกตัวนี้ไม่มีใครเปิดมาตั้งแต่ก่อนที่ผมจะเข้ามาทำงาน แต่ตอนนี้ปุ่มมันกดลงง่ายเหมือนมีคนใช้อยู่ทุกวัน' },

  // ---- 7. the recording booth ----
  'booth.1': {
    en: 'It was so narrow in there that I could not have stretched my arms out. The padding on the walls took away the sound of the relays and left me with my own breathing, and when I put my hand on the chair the seat was warm, as if somebody had only just got up.',
    th: 'ในห้องแคบจนกางแขนไม่สุด ผนังบุไว้หนาจนเสียงรีเลย์หายไปหมด เหลือแต่เสียงหายใจของผมเอง พอเอามือแตะเบาะเก้าอี้ก็รู้สึกว่ามันยังอุ่นเหมือนมีคนเพิ่งลุก',
  },
  'hs.script': { en: 'her script', th: 'บทอัดเสียง' },
  'script.1': {
    en: 'The script she read from was on the desk, with a tick against every line to show it was done. Only one had no tick, and the ink there had run so badly I could not read it. At the top she had written herself a reminder that the drawer was set to the minute she had not recorded.',
    th: 'บนโต๊ะมีบทที่เธอใช้อัดเสียง ขีดถูกไว้ทุกบรรทัดว่าอัดแล้ว ยกเว้นอยู่บรรทัดเดียวที่หมึกเลอะจนอ่านไม่ออก ตรงหัวกระดาษเธอจดกันลืมไว้ว่าลิ้นชักตั้งเป็นนาทีที่ยังไม่ได้อัด',
  },
  'script.2': { en: 'I was still bent over it when the phone in there rang. It was him, with such a wind behind him that he had to shout.', th: 'ผมยังก้มดูอยู่ตอนที่โทรศัพท์ในห้องดังขึ้น พอรับถึงรู้ว่าเป็นพี่เขา เสียงลมแรงจนแกต้องตะโกน' },
  'script.3': { en: 'I\'m at a pay phone! Got the damn car fixed, I\'m on my way in. Get some coffee on, will you? I\'m frozen stiff.', th: 'พี่โทรจากตู้ข้างทางนะ ไอ้รถเวรซ่อมเสร็จแล้ว กำลังจะเข้าไป ชงกาแฟไว้ด้วย หนาวจะตายอยู่แล้ว' },
  'script.4': { en: 'I asked him what was wrong with the car, and for a moment there was only the wind.', th: 'ผมถามว่าซ่อมรถอะไร แกเงียบไปนิดหนึ่งจนได้ยินแต่เสียงลม' },
  'script.4b': { en: 'I did not ask what was wrong with the car, because I had already heard about it on the tape. I asked him who he had talked to when he called in.', th: 'ผมไม่ได้ถามว่ารถเป็นอะไร เพราะเพิ่งได้ยินมาจากในเทป เลยถามว่าตอนโทรมาลาแกคุยกับใคร แกเงียบไปนิดหนึ่งจนได้ยินแต่เสียงลม' },
  'script.5': { en: 'I called in at nine o\'clock! You\'re the one who picked up. What\'s the matter with you?', th: 'ก็โทรไปลาไว้ตั้งแต่สามทุ่มแล้วไง เอ็งเป็นคนรับเองแท้ๆ เป็นอะไรของเอ็งเนี่ย' },
  'script.6': { en: 'I looked round at the door, which I had left open. He was still humming to himself in the break room.', th: 'ผมหันไปมองประตูห้องที่เปิดค้างไว้ พี่เขายังฮัมเพลงอยู่ในห้องพัก' },
  'script.7': {
    en: 'The line had been dead for a long time before I thought of putting the receiver down, and I do not know how long I would have stayed there if somebody had not started knocking at the front door.',
    th: 'สายตัดไปนานแล้วผมก็ยังถือหูค้างอยู่ ไม่รู้ว่าจะยืนอยู่แบบนั้นอีกนานแค่ไหนถ้าไม่มีเสียงเคาะดังมาจากประตูหน้า',
  },
  'script.after': { en: 'There was still just the one line without a tick, too smudged to read, and her note at the top saying the drawer was set to the minute she had not recorded.', th: 'ยังเหลืออยู่บรรทัดเดียวที่ไม่ได้ขีดถูก หมึกเลอะจนอ่านไม่ออก กับโน้ตของเธอตรงหัวกระดาษว่าลิ้นชักตั้งเป็นนาทีที่ยังไม่ได้อัด' },
  'hs.drawer': { en: 'the drawer', th: 'ลิ้นชัก' },
  'drawer.look': { en: 'The drawer under the desk had a lock of its own, four figures again.', th: 'ลิ้นชักใต้โต๊ะมีล็อกของมันเอง เป็นรหัสสี่หลักเหมือนกัน' },
  'drawer.1': { en: 'There was one reel of tape in the drawer, labelled in the same tidy hand as the script, and all the label said was last sentence.', th: 'ในลิ้นชักมีม้วนเทปอยู่ม้วนเดียว ป้ายที่ติดไว้เป็นลายมือเรียบร้อยแบบเดียวกับที่เขียนบนบท บอกแค่ว่าประโยคสุดท้าย' },
  'drawer.2': { en: 'So she had finished it after all. Nobody had ever come in to put it on the machine.', th: 'แปลว่าคืนนั้นเธออัดจนครบแล้ว แค่ไม่เคยมีใครเข้ามาเอาไปใส่เครื่องให้' },
  'drawer.after': { en: 'The drawer was empty, except for a few flakes of brown that had come off the tape.', th: 'ลิ้นชักว่างแล้ว เหลือแต่ผงสีน้ำตาลที่ร่วงจากเนื้อเทปอยู่นิดหน่อย' },
  'boothphone.look': { en: 'It was an old dial telephone, bolted to the padding. I tried it and there was nothing on it at all, not even a hum, as if the wire had been cut when they closed the other room.', th: 'โทรศัพท์แบบหมุนรุ่นเก่ายึดติดอยู่กับผนังบุ ผมยกขึ้นฟังก็ไม่มีสัญญาณอะไรเลย แม้แต่เสียงฮัม เหมือนสายโดนตัดไปตั้งแต่ตอนที่เขาปิดห้องข้างนอกแล้ว' },
  'hs.mic': { en: 'the microphone', th: 'ไมค์' },
  'mic.look': { en: 'It was one of the big old microphones, and there was still a trace of lipstick on the mesh.', th: 'ไมค์ตัวใหญ่แบบสมัยก่อน ตรงตะแกรงยังมีรอยลิปสติกจางๆ ติดอยู่' },
  'hs.chair': { en: 'the chair', th: 'เก้าอี้' },
  'chair.look': { en: 'The seat was still warm. I kept my hand there quite a time, and it did not get any cooler.', th: 'เบาะยังอุ่นอยู่เหมือนเดิม ผมลองวางมือทิ้งไว้ตั้งนานมันก็ไม่เย็นลงเลย' },

  // ---- he is in every room now ----
  'late.break': { en: 'He was not in his chair any more. He was standing beside the coat hooks in my coat, holding a cup out to me.', th: 'พี่เขาไม่ได้นั่งอยู่ที่เดิมแล้ว แกยืนอยู่ข้างที่แขวนเสื้อ ใส่เสื้อของผม แล้วก็ยื่นแก้วกาแฟมาให้' },
  'late.hall': { en: 'He stood a little way behind me with his coffee, looking at me and not at the door.', th: 'แกยืนถือแก้วกาแฟอยู่ข้างหลังผมนิดเดียว ไม่ได้มองไปทางประตูเลย มองแต่ผม' },
  'late.switch': { en: 'He was already at the head of the row when I got there, with coffee for me. It was full to the brim, and there was not a drop of it on the floor.', th: 'ผมเดินมาถึงแกก็ยืนรออยู่ตรงหัวแถวก่อนแล้ว ถือกาแฟมาให้ด้วย มันเต็มจนปริ่มขอบแก้ว แต่บนพื้นไม่มีหกเลยสักหยด' },
  'late.clock': { en: 'He was standing side-on to the big clock with his lips moving along with the second hand, and when he saw me he stopped and smiled.', th: 'แกยืนหันข้างอยู่หน้านาฬิกาเรือนใหญ่ ขยับปากตามเข็มวินาทีไปเบาๆ พอเห็นผมเดินเข้ามาก็หยุดแล้วยิ้มให้' },
  'late.board': { en: 'He was behind one of the operators\' chairs with his hands on the back of it, and I had not heard him go past me.', th: 'แกยืนอยู่หลังเก้าอี้ของพนักงานต่อสาย วางมือไว้บนพนัก ทั้งที่ผมไม่ได้ยินเสียงแกเดินผ่านไปเลย' },
  'late.booth': { en: 'He had stopped in the doorway of the booth and would not come any further. He said it was a small room and we would only be in each other\'s way.', th: 'แกมายืนอยู่ตรงประตูแต่ไม่ยอมก้าวเข้ามาข้างใน บอกแค่ว่าห้องมันแคบ เข้าไปอยู่กันสองคนเดี๋ยวจะอึดอัด' },

  // ---- 8. somebody at the door ----
  'knock.1': { en: 'I went out to see, and he was standing behind the frosted glass, with his hand flat against it and so much engine grease on his fingers that it left a print.', th: 'ผมเดินออกไปดูก็เห็นพี่เขายืนอยู่หลังกระจกฝ้า มือที่แปะกระจกไว้เลอะน้ำมันเครื่องจนเป็นรอย' },
  'knock.2': { en: 'It\'s freezing out here! What\'s keeping you? I\'ve knocked till I can\'t feel my hand.', th: 'หนาวจะตายอยู่แล้ว ทำไมไม่เปิดสักที เคาะจนมือชาหมดแล้วเนี่ย' },
  'knock.3': { en: 'I had started towards him when he came out of the break room with his coffee in his hand and stopped just behind me.', th: 'ผมกำลังจะเดินเข้าไปหา ตอนที่พี่เขาเดินถือแก้วกาแฟออกมาจากห้องพักแล้วมาหยุดอยู่ข้างหลังผม' },
  'knock.4': { en: 'Don\'t open it. That isn\'t me.', th: 'อย่าเปิดนะ คนนั้นไม่ใช่พี่' },
  'knock.5': { en: 'He said it quietly, and he sounded worried for me, the way he does whenever he warns me about something, and I had stopped walking before I knew it.', th: 'แกพูดเบาๆ น้ำเสียงเป็นห่วงเหมือนทุกครั้งที่แกเตือนผม จนผมหยุดเดินไปเองโดยไม่ทันคิด' },
  'knock.6': {
    en: "It was only then that it came to me that all night long, whenever he had spoken, the woman on the line had gone quiet. I had not heard the two of them talk at the same time, not once, and I still wanted it to be nothing more than chance.",
    th: "ตอนนั้นเองผมถึงนึกขึ้นได้ว่าทั้งคืนที่ผ่านมา พี่เขาพูดขึ้นมาเมื่อไหร่ผู้หญิงในสายก็จะเงียบ ผมไม่เคยได้ยินสองคนนี้พูดพร้อมกันเลยสักครั้ง แต่ผมก็ยังอยากให้มันเป็นแค่เรื่องบังเอิญ",
  },
  'knock.again': { en: 'The shape was still there behind the glass. He had given up complaining by now and only knocked, slower than before, like somebody getting tired.', th: 'เงาหลังกระจกยังอยู่ตรงนั้น แกเลิกบ่นไปแล้ว ได้แต่เคาะช้าลงกว่าเมื่อกี้ เหมือนคนเริ่มจะหมดแรง' },
  'knock.nokey': { en: 'I could not have opened it if I had wanted to. I did not have the key, and the only place I could think to look was the key cabinet in the break room.', th: 'แต่ต่อให้อยากเปิดก็ยังเปิดไม่ได้อยู่ดี เพราะผมไม่มีกุญแจ ที่ที่พอจะนึกออกก็มีแต่ตู้กุญแจในห้องพัก' },
  'knock.between': { en: 'So there I was between the two of them, with the key to the front door in my hand.', th: 'ผมเลยยืนอยู่ตรงกลางระหว่างพี่เขาทั้งสองคน โดยมีกุญแจประตูหน้าอยู่ในมือ' },
  'knock.go': { en: 'Walk to the door', th: 'เดินไปที่ประตู' },
  'knock.wait': { en: 'Ask them for a little more time', th: 'ขอเวลาอีกหน่อย' },
  'knock.wait.1': { en: 'I asked them both to give me a little longer. The one outside swore at me, and the one inside said there was no hurry.', th: 'ผมบอกทั้งสองฝั่งว่าขอเวลาอีกหน่อย คนข้างนอกด่ากลับมาคำหนึ่ง ส่วนคนข้างในบอกว่าไม่ต้องรีบ' },
  'forced.1': { en: 'There was a knocking at the front door just then, and I would have gone to see, only I happened to look up at the clock first.', th: 'ตอนนั้นมีเสียงเคาะดังมาจากประตูหน้า ผมกำลังจะเดินไปดู แต่ดันเงยหน้าขึ้นไปเห็นนาฬิกาเสียก่อน' },

  // ---- puzzles ----
  'pz.cabinet': { en: 'Time machine', th: 'ตู้เครื่องบอกเวลา' },
  'pz.cabinet.p': { en: 'Four figures.', th: 'รหัสสี่หลัก' },
  'pz.photo': { en: 'Torn photograph', th: 'รูปที่ถูกฉีก' },
  'pz.photo.p': { en: 'Six pieces, and nothing missing.', th: 'มีอยู่หกชิ้น ไม่ขาดหายไปไหน' },
  'pz.calls': { en: 'Customer calls', th: 'สายลูกค้า' },
  'pz.calls.p': { en: 'Put the calls in the order they came in, earliest at the top.', th: 'เรียงสายตามวันที่โทรเข้ามา สายแรกสุดอยู่บนสุด' },
  'card.c1': { en: 'She gives the time and cuts the line.', th: 'เธอบอกเวลาแล้วตัดสายไป' },
  'card.c2': { en: 'Whatever the customer says, she says it too.', th: 'ลูกค้าพูดอะไร เธอก็พูดตาม' },
  'card.c3': { en: 'She asks the customer if they have eaten yet.', th: 'เธอถามลูกค้าว่ากินข้าวหรือยัง' },
  'card.c4': { en: 'The one who picks up is a man.', th: 'คนที่รับสายเป็นผู้ชาย' },
  'pz.booth': { en: 'Recording booth', th: 'ประตูห้องอัดเสียง' },
  'pz.booth.p': { en: 'Four figures, set by whoever booked it last.', th: 'รหัสสี่หลัก คนที่จองห้องคนสุดท้ายเป็นคนตั้งไว้' },
  'pz.drawer': { en: 'Her drawer', th: 'ลิ้นชักของเธอ' },
  'pz.drawer.p': { en: 'Four figures, for the one minute she had not recorded. Hours first.', th: 'รหัสสี่หลัก เป็นนาทีที่เธอยังไม่ได้อัด ขึ้นต้นด้วยเลขชั่วโมง' },

  // ---- endings ----
  'end.good.t': { en: 'The Correct Time', th: 'เวลาที่ถูกต้อง' },
  'end.good.1': {
    en: 'I wrote 1:51 on a piece of paper and gave it to him, and asked if he would read it out for me. He smiled and opened his mouth, and it stayed open, and nothing came out of it.',
    th: 'ผมเขียนเลข 1:51 ลงบนกระดาษแล้วยื่นให้พี่เขา ขอให้แกช่วยอ่านให้ฟังหน่อย แกยิ้มแล้วอ้าปาก แต่ค้างอยู่อย่างนั้นโดยไม่มีเสียงอะไรออกมา',
  },
  'end.good.2': {
    en: 'I put her reel on the line. After nineteen years it was mostly hiss, but you could hear her clear her throat, once, before she said the one sentence that was left.',
    th: 'ผมเอาม้วนของเธอต่อเข้าสาย เทปเก่าสิบเก้าปีเสียงซ่าไปหมด ได้ยินเธอกระแอมครั้งหนึ่งก่อนจะพูดประโยคที่เหลืออยู่ประโยคเดียวนั้น',
  },
  'end.good.3': {
    en: 'When she had finished, the reels in the machine began to turn again on their own. He went on trying to shape the words along with her, over and over, and then he looked at me as though he wanted to say he was sorry, and walked back to his chair in the break room.',
    th: 'พอเธอพูดจบ ล้อเทปในตู้บอกเวลาก็เริ่มหมุนเองอีกครั้ง พี่เขายังพยายามขยับปากตามเธออยู่หลายรอบ แล้วก็มองหน้าผมเหมือนจะขอโทษ ก่อนจะเดินกลับไปนั่งที่ของแกในห้องพัก',
  },
  'end.good.4': {
    en: 'I opened the door and let the other one in, and he grumbled all the way to the break room. There was nobody there by then, just my coat over the back of a chair.',
    th: 'ผมเปิดประตูให้พี่เขาอีกคนเข้ามา แกเดินบ่นไปจนถึงห้องพักซึ่งไม่มีใครอยู่แล้ว มีแค่เสื้อของผมพาดอยู่บนเก้าอี้',
  },
  'end.good.5': {
    en: 'He looked at the two cups on the table and asked who the other one was for, and I said it was for him. To this day I have not told him who it was I sat up talking to that night.',
    th: 'แกมองกาแฟสองแก้วบนโต๊ะแล้วถามว่าชงไว้ให้ใคร ผมบอกว่าชงไว้ให้พี่ แล้วก็ยังไม่เคยเล่าให้แกฟังจนถึงวันนี้ว่าคืนนั้นผมนั่งคุยกับใคร',
  },
  'end.normal.t': { en: 'Please Hang Up', th: 'กรุณาวางสาย' },
  'end.normal.1': {
    en: 'I knew that one of them was not him, and I could not have told you which. So I did not open the door, and I did not speak to either of them, and I sat down on the floor of the hall with my arms round my knees until the clock said two.',
    th: 'ผมรู้ว่าต้องมีคนหนึ่งที่ไม่ใช่พี่เขา แต่บอกไม่ได้ว่าคนไหน ผมเลยไม่เปิดประตูและไม่พูดกับใครทั้งนั้น นั่งกอดเข่าอยู่ตรงโถงจนนาฬิกาบอกตีสอง',
  },
  'end.normal.2': { en: 'When I looked up there was nobody there, on one side of the glass or the other.', th: 'พอเงยหน้าขึ้นมาก็ไม่มีใครอยู่แล้วทั้งสองฝั่ง' },
  'end.normal.3': {
    en: 'The next night he came to work as usual and made my coffee the way he always does. He did not say anything about it, and I did not dare to ask.',
    th: 'คืนต่อมาพี่เขามาทำงานตามปกติ ชงกาแฟให้ผมเหมือนเดิม แกไม่ได้พูดถึงเรื่องคืนนั้น ผมเองก็ไม่กล้าถาม',
  },
  'end.normal.4': {
    en: 'Nearly a month later the power went out at my place, and I had the clocks to set, so without thinking I dialled the time line, as I must have done a thousand times. It was him who told me the time.',
    th: 'ผ่านไปเกือบเดือน ไฟที่บ้านดับ ผมจะตั้งนาฬิกาใหม่เลยเผลอหมุนเบอร์ถามเวลาด้วยความเคยชิน คนที่บอกเวลาผมคือพี่เขา',
  },
  'end.bad.t': { en: 'At the Tone', th: 'เมื่อสิ้นเสียงสัญญาณ' },
  'end.bad.1': {
    en: 'I opened the door, and he came in rubbing his hands together and looked straight past me, and asked what the matter was, and why I was so pale. I was about to answer him, but somebody had already answered, in my voice.',
    th: 'ผมเปิดประตู พี่เขาเดินถูมือเข้ามาแล้วมองเลยผมไปข้างหลัง ถามว่าเป็นอะไร ทำไมหน้าซีดอย่างนั้น ผมกำลังจะตอบ แต่มีคนตอบไปก่อนแล้วด้วยเสียงของผม',
  },
  'end.bad.2': { en: 'He had my coat on. The two of them went off talking towards the break room, and neither of them looked back.', th: 'เขาใส่เสื้อของผมอยู่ แล้วทั้งสองคนก็เดินคุยกันไปทางห้องพักโดยไม่มีใครหันกลับมา' },
  'end.bad.3': {
    en: 'The phone on the counter rang and I snatched it up, because I thought I could at least ask somebody for help. But what I said into it was the time. The caller thanked me and hung up, and I went on to the next minute, and the one after that.',
    th: 'โทรศัพท์บนเคาน์เตอร์ดังขึ้น ผมรีบคว้ามารับเพราะคิดว่าอย่างน้อยจะได้ขอให้ใครช่วย แต่สิ่งที่ผมพูดออกไปคือเวลา ปลายสายบอกขอบคุณแล้ววางไป ผมก็ยังพูดนาทีต่อไปอยู่ และนาทีต่อจากนั้น',
  },
  'end.bad.4': {
    en: 'In the morning I heard somebody out in the lot starting my car. It is a hard car to start, you have to help it along with the gas just so, and he did it right, because I had told him how over the phone.',
    th: 'ตอนเช้าผมได้ยินเสียงใครสักคนสตาร์ตรถของผมอยู่ในลานจอด มันสตาร์ตติดยาก ต้องเหยียบคันเร่งช่วยเป็นจังหวะ ซึ่งเขาก็ทำถูก เพราะผมเคยเล่าไว้ทางโทรศัพท์',
  },
  'end.over.t': { en: 'The Extra Hour', th: 'ชั่วโมงที่เกินมา' },
  'end.over.1': {
    en: 'I did not notice when the knocking stopped. All I know is that the clock got to two, and then the hands went back round to one, and nobody had touched them.',
    th: 'เสียงเคาะประตูเงียบไปตอนไหนผมก็ไม่ทันสังเกต รู้แต่ว่าพอนาฬิกาถึงตีสอง เข็มก็หมุนย้อนกลับไปที่ตีหนึ่งโดยที่ไม่มีใครแตะมัน',
  },
  'end.over.2': {
    en: 'I opened the break room door and he was already sitting there waiting for me. He slid a cup of coffee across, and told me not to forget to put the clock back at two.',
    th: 'ผมเปิดประตูห้องพักเข้าไป พี่เขานั่งรออยู่ก่อนแล้ว แกเลื่อนแก้วกาแฟมาให้ แล้วบอกว่าตีสองอย่าลืมหมุนนาฬิกากลับล่ะ',
  },
  'end.over.3': { en: 'I sat down and told him that this year I would be sure to remember.', th: 'ผมนั่งลงแล้วบอกแกว่าปีนี้ไม่ลืมแน่' },
};
