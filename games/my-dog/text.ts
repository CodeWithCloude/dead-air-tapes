// Every line of "My Dog" in both languages, Thai written first. Story comes from the StoryFlow
// board `my-dog`. Keys are stable ids: saves and "already read" use them.
// Jonathan tells it as "ผม". The thing never speaks and nothing in the house says what it is or
// where it came from: the player learns only what it does.
import type { TextTable } from '../../src/engine/types';

export const text: TextTable = {
  title: { en: 'My Dog', th: 'หมาของผม' },
  tagline: { en: 'Duke was gone for one night. Something came back wearing his collar.', th: 'ดุ๊กหายไปคืนเดียว แล้วก็มีบางอย่างใส่ปลอกคอของมันกลับมา' },
  synopsis: {
    en: 'October 1997. Jonathan sold his apartment in the city and moved to a farmhouse with nobody else in sight, just him, his dog Duke and a camcorder he promised his sister he would use. The house needs something fixed every single day. On the third day Duke is gone, and on the fourth he is sitting at the front door, cleaner than when he left, taking half a beat too long to answer to his name. There are four days left, the house still needs fixing, and the more Jonathan goes looking through it, the more often the thing comes to see what he is doing.',
    th: 'ตุลาคม 1997 โจนาธานขายห้องในเมืองแล้วย้ายมาอยู่บ้านไร่ที่มองไปทางไหนก็ไม่เห็นบ้านใคร มีแค่เขา หมาชื่อดุ๊ก กับกล้องวิดีโอที่สัญญากับพี่สาวไว้ว่าจะถ่ายให้ดู บ้านหลังนี้มีอะไรให้ซ่อมทุกวัน พอวันที่สามดุ๊กก็หายไป และวันที่สี่มันกลับมานั่งอยู่หน้าประตู ตัวสะอาดกว่าตอนที่หาย และหันมาช้าไปครึ่งจังหวะเวลาถูกเรียกชื่อ เหลืออีกสี่วัน บ้านยังต้องซ่อม และยิ่งโจนาธานรื้อค้นบ้านมากเท่าไหร่ มันก็ยิ่งเดินมาดูบ่อยขึ้นว่าเขากำลังทำอะไร',
  },
  notes: {
    en: 'A pet that does not come back, an animal body and a face out of shape, the lead dies in every ending, isolation, timed button presses. No blood, no body shown, no harm to an animal on screen.',
    th: 'สัตว์เลี้ยงที่หายแล้วไม่ได้กลับมา ร่างกายสัตว์และใบหน้าที่ผิดรูป ตัวเอกตายทุกฉากจบ ความโดดเดี่ยว มีช่วงที่ต้องกดปุ่มให้ทันเวลา ไม่มีเลือด ไม่มีภาพศพ และไม่มีภาพทำร้ายสัตว์',
  },
  retry: { en: 'This morning again', th: 'เริ่มเช้าวันนี้ใหม่' },
  routes: { en: 'Entities', th: 'Entity' },
  'who.neighbor': { en: 'Neighbour', th: 'เพื่อนบ้าน' },

  'day.1': { en: 'Day 1', th: 'วันที่ 1' },
  'day.2': { en: 'Day 2', th: 'วันที่ 2' },
  'day.3': { en: 'Day 3', th: 'วันที่ 3' },
  'day.4': { en: 'Day 4', th: 'วันที่ 4' },
  'day.5': { en: 'Day 5', th: 'วันที่ 5' },
  'day.6': { en: 'Day 6', th: 'วันที่ 6' },
  'day.7': { en: 'Day 7', th: 'วันที่ 7' },

  'scene.porch': { en: 'Front porch', th: 'ระเบียงหน้าบ้าน' },
  'scene.living': { en: 'Living room', th: 'ห้องนั่งเล่น' },
  'scene.kitchen': { en: 'Kitchen', th: 'ครัว' },
  'scene.bedroom': { en: 'Bedroom', th: 'ห้องนอน' },
  'scene.yard': { en: 'Back yard', th: 'สนามหลังบ้าน' },
  'scene.barn': { en: 'Barn', th: 'โรงนา' },
  'scene.under': { en: 'Under the house', th: 'ใต้บ้าน' },

  'hs.duke': { en: 'Duke', th: 'ดุ๊ก' },
  'hs.it': { en: 'It', th: 'มัน' },
  'duke.porch': { en: 'Duke is lying under the rocking chair. When I look at him he thumps his tail on the boards twice without bothering to get up.', th: 'ดุ๊กนอนอยู่ใต้เก้าอี้โยก พอผมมองมันก็ตบหางลงพื้นสองทีโดยไม่ยอมลุก' },
  'duke.kitchen': { en: 'Duke is eating. I run my hand down his back and he leans against my leg without taking his face out of the bowl.', th: 'ดุ๊กกำลังกินข้าว ผมลูบหลังมัน แล้วมันก็เอนตัวมาพิงขาผมทั้งที่ปากยังอยู่ในชาม' },
  'duke.bedroom': { en: 'Duke is on the rug by the bed, which has been his place since the first night. He opens one eye at me and goes back to sleep.', th: 'ดุ๊กนอนอยู่บนพรมข้างเตียง ซึ่งเป็นที่ประจำของมันมาตั้งแต่คืนแรก มันลืมตาข้างเดียวขึ้นมองผมแล้วก็หลับต่อ' },
  'it.4': { en: 'It is sitting on Duke\'s bed, so straight and so still that I have to watch for a while before I see it breathe. It has not taken its eyes off me since I came into the room.', th: 'มันนั่งอยู่บนที่นอนของดุ๊ก ตัวตรงและนิ่งจนผมต้องมองอยู่พักหนึ่งกว่าจะเห็นว่ามันหายใจ ตั้งแต่ผมเข้ามาในห้องมันยังไม่ละสายตาจากผมเลย' },
  'it.a5': { en: 'It is waiting at the door with the leash in its mouth, and it has been there since noon. When I walk past, its tail goes so hard that its hips swing.', th: 'มันนั่งรออยู่หน้าประตูพร้อมสายจูงในปาก และนั่งอยู่อย่างนั้นมาตั้งแต่เที่ยง พอผมเดินผ่าน หางมันก็แกว่งแรงจนสะโพกส่าย' },
  'it.a6': { en: 'It is still trying to work itself into the dog house. I watch from a distance and do not dare call it, because I do not know what face it would turn round with.', th: 'มันยังพยายามยัดตัวเข้าไปในบ้านหมาอยู่ ผมยืนดูอยู่ห่างๆ และไม่กล้าเรียกมัน เพราะไม่รู้ว่าถ้ามันหันมา มันจะหันมาด้วยหน้าแบบไหน' },
  'it.a7': { en: 'It stands by the bowl with its face turned towards me. I count six legs, and then I stop counting.', th: 'มันยืนอยู่ข้างชามข้าวและหันหน้ามาทางผม ผมนับขามันได้หกขา แล้วก็เลิกนับ' },
  'it.b5': { en: 'It sits on the chair across the table with its front legs laid on the table top the way I lay my arms, and it watches my hands the whole time.', th: 'มันนั่งอยู่บนเก้าอี้ฝั่งตรงข้ามของโต๊ะ วางขาหน้าไว้บนโต๊ะแบบเดียวกับที่ผมวางแขน และมองมือผมอยู่ตลอดเวลา' },
  'it.b6': { en: 'It is crouched in the corner by the wardrobe with its long limbs folded at its sides. Whichever way I move, its head turns that way.', th: 'มันหมอบอยู่ที่มุมห้องข้างตู้เสื้อผ้า พับแขนขายาวๆ ไว้ข้างตัว ผมขยับไปทางไหน หัวมันก็หันตามไปทางนั้น' },
  'it.b7': { en: 'It is under the kitchen table, and the face looking out at me tilts exactly as mine does. I go no nearer than this.', th: 'มันอยู่ใต้โต๊ะครัว และหน้าที่โผล่ออกมามองผมก็เอียงคอแบบเดียวกับที่ผมเอียง ผมไม่เดินเข้าไปใกล้กว่านี้' },
  'hs.chair': { en: 'Rocking chair', th: 'เก้าอี้โยก' },
  'hs.lamp': { en: 'Porch light', th: 'ไฟระเบียง' },
  'hs.field': { en: 'The fields', th: 'ทุ่ง' },
  'hs.hatch': { en: 'Crawl-space hatch', th: 'ฝาช่องใต้บ้าน' },
  'hs.boxes': { en: 'Moving boxes', th: 'ลังขนของ' },
  'hs.phone': { en: 'Telephone', th: 'โทรศัพท์' },
  'hs.dogbed': { en: 'Dog bed', th: 'ที่นอนหมา' },
  'hs.tv': { en: 'Television', th: 'ทีวี' },
  'hs.door': { en: 'Bedroom door', th: 'ประตูห้องนอน' },
  'hs.fusebox': { en: 'Fuse box', th: 'ตู้ฟิวส์' },
  'hs.drawer': { en: 'Drawer', th: 'ลิ้นชัก' },
  'hs.table': { en: 'Kitchen table', th: 'โต๊ะกินข้าว' },
  'hs.bowl': { en: 'Food bowl', th: 'ชามข้าว' },
  'hs.backdoor': { en: 'Back door', th: 'ประตูหลังบ้าน' },
  'hs.mesh': { en: 'Bottom of the screen', th: 'มุ้งลวดด้านล่าง' },
  'hs.frame': { en: 'Door frame', th: 'วงกบประตู' },
  'hs.bin': { en: 'Trash can', th: 'ถังขยะ' },
  'hs.bed': { en: 'Bed', th: 'เตียง' },
  'hs.wardrobe': { en: 'Wardrobe', th: 'ตู้เสื้อผ้า' },
  'hs.knob': { en: 'Door knob', th: 'ลูกบิดประตู' },
  'hs.shirt': { en: 'Clothes on the bed', th: 'เสื้อผ้าบนเตียง' },
  'hs.fence': { en: 'Wire fence', th: 'รั้วลวด' },
  'hs.post': { en: 'Corner post', th: 'เสาหลักเขต' },
  'hs.kennel': { en: 'Dog house', th: 'บ้านหมา' },
  'hs.splinters': { en: 'Broken boards', th: 'เศษไม้' },
  'hs.leash': { en: 'Something in the grass', th: 'ของที่ตกอยู่ในหญ้า' },
  'hs.barndoor': { en: 'Barn door', th: 'ประตูโรงนา' },
  'hs.hay': { en: 'Old hay', th: 'กองฟาง' },
  'hs.tools': { en: 'Tool wall', th: 'ผนังแขวนเครื่องมือ' },
  'hs.dirt': { en: 'The dirt under the bedroom', th: 'พื้นดินใต้ห้องนอน' },

  // ---- day 1 ----
  'in.1': {
    en: 'I sold my apartment in the city and bought this farmhouse off nothing but the photographs in the listing, because it was cheap enough that I did not dare ask why. The moving truck left in the afternoon, and that left me and Duke sitting on the porch looking at fields without one other house anywhere in them.',
    th: 'ผมขายห้องในเมืองแล้วซื้อบ้านไร่หลังนี้โดยดูแค่รูปในใบประกาศ เพราะมันถูกจนไม่กล้าถามว่าทำไม รถขนของกลับไปตั้งแต่บ่าย เหลือผมกับดุ๊กนั่งอยู่บนระเบียง มองทุ่งที่ไม่มีบ้านใครอยู่ในสายตาเลยสักหลัง',
  },
  'in.2': {
    en: 'I got the camcorder out and filmed him, since I had promised my sister I would send her a tape to prove I had not lost my mind. Duke tore around the yard until he wore himself out, then came back, turned around twice and dropped down on top of my feet, the way he has done since he was small enough to carry in one hand.',
    th: 'ผมเอากล้องวิดีโอออกมาถ่ายมันไว้ เพราะสัญญากับพี่สาวว่าจะส่งเทปไปให้ดูว่าผมไม่ได้บ้า ดุ๊กวิ่งวนอยู่ในสนามจนเหนื่อยแล้วกลับมาหมุนตัวสองรอบก่อนล้มลงนอนทับเท้าผม มันทำแบบนี้มาตั้งแต่ตัวยังเล็กพอจะอุ้มได้ด้วยมือเดียว',
  },
  'in.3': {
    en: 'When I hugged him he leaned his whole weight into me until I nearly went over. I mention it because it is one of the things I kept checking for later on.',
    th: 'พอผมกอดมัน มันก็เอนตัวทิ้งน้ำหนักเข้าหาผมทั้งตัวจนผมเกือบหงายหลัง ผมเล่าเรื่องนี้ไว้เพราะมันเป็นอย่างหนึ่งที่ผมคอยสังเกตหาในวันหลังๆ',
  },
  'in.4': {
    en: 'Towards evening I found out the porch light did not work, so the first repair this house asked of me was a light bulb. There should be one somewhere in the boxes in the living room, and I am not going to bed in a place this dark with the front of the house unlit.',
    th: 'ตกเย็นผมถึงรู้ว่าไฟระเบียงไม่ติด งานซ่อมงานแรกที่บ้านนี้ขอจากผมเลยเป็นหลอดไฟดวงเดียว มันน่าจะอยู่ในลังสักใบในห้องนั่งเล่น และผมจะไม่เข้านอนในที่ที่มืดขนาดนี้โดยปล่อยให้หน้าบ้านไม่มีไฟ',
  },
  'in.5': {
    en: 'Duke got up when I did and followed me in, close enough that I kept bumping him with my heel.',
    th: 'ดุ๊กลุกตามผมทันทีและเดินตามเข้าบ้านมาติดๆ ใกล้จนส้นเท้าผมเตะโดนมันอยู่เรื่อย',
  },
  'chair.day': {
    en: 'The rocking chair came with the house. Duke sleeps under it in the afternoon with one ear turned towards the road, though no car has come down it since the truck.',
    th: 'เก้าอี้โยกตัวนี้ติดมากับบ้าน ตอนบ่ายดุ๊กชอบมานอนใต้เก้าอี้และหันหูข้างหนึ่งไปทางถนน ทั้งที่ไม่มีรถผ่านมาอีกเลยตั้งแต่รถขนของกลับไป',
  },
  'chair.night': {
    en: 'The chair is rocking a little, and there is no wind tonight. I put my hand on it until it stops, and I do not sit down.',
    th: 'เก้าอี้โยกกำลังไหวอยู่เบาๆ ทั้งที่คืนนี้ไม่มีลม ผมเอามือจับไว้จนมันหยุด แล้วก็ไม่ได้นั่งลง',
  },
  'lamp.dead': {
    en: 'I flip the switch a few times and nothing happens. The bulb is black on the inside. I need a new one before I can call the day done.',
    th: 'ผมกดสวิตช์อยู่หลายทีก็ไม่มีอะไรเกิดขึ้น หลอดไฟข้างในดำไปหมดแล้ว ต้องหาหลอดใหม่มาเปลี่ยนก่อนถึงจะถือว่าวันนี้จบได้',
  },
  'lamp.fix': {
    en: 'I stand on the chair and change the bulb while Duke watches with his head on one side. The light comes on yellow and weak, but it reaches the steps, and that is the first thing I have fixed in this house.',
    th: 'ผมปีนเก้าอี้ขึ้นไปเปลี่ยนหลอดไฟโดยมีดุ๊กนั่งเอียงคอดูอยู่ข้างล่าง ไฟติดเป็นสีเหลืองอ่อนๆ ไม่ค่อยสว่างนัก แต่ก็ส่องไปถึงบันได และนั่นคืออย่างแรกที่ผมซ่อมได้ในบ้านหลังนี้',
  },
  'lamp.ok': {
    en: 'The porch light is on. Moths have found it already.',
    th: 'ไฟระเบียงติดอยู่ แมลงเม่ามาตอมกันแล้ว',
  },
  'field.day': {
    en: 'Fields all the way to the tree line, and the barn off to the side with its door chained. Duke will chase anything across that grass, but he stops dead a good way short of the barn every time and comes back to me.',
    th: 'ทุ่งกว้างไปจนสุดแนวต้นไม้ มีโรงนาตั้งอยู่ข้างๆ ประตูคล้องโซ่ไว้ ดุ๊กวิ่งไล่ทุกอย่างได้ทั่วทุ่ง แต่พอเข้าไปใกล้โรงนามันจะหยุดกึกอยู่ห่างๆ แล้ววิ่งกลับมาหาผมทุกครั้ง',
  },
  'field.3': {
    en: 'I have walked every yard of those fields today calling his name. Nothing out there moved except the grass.',
    th: 'วันนี้ผมเดินเรียกชื่อมันมาทั่วทุ่งนั้นทุกตารางเมตรแล้ว ไม่มีอะไรขยับเลยนอกจากหญ้า',
  },
  'field.night': {
    en: 'Past the edge of the porch light there is nothing to see at all. I used to like that about this place.',
    th: 'พ้นขอบแสงไฟระเบียงออกไปก็มองไม่เห็นอะไรอีกเลย ตอนแรกผมเคยชอบที่นี่ก็เพราะแบบนี้',
  },
  'hatch.duke': {
    en: 'A low wooden hatch at the side of the porch, the way into the crawl space under the floor. Duke will not walk past it. He goes the long way round the steps, and when I call him over he sits down where he is and looks at me.',
    th: 'ฝาไม้เตี้ยๆ ตรงข้างระเบียง เป็นทางลงไปช่องใต้พื้นบ้าน ดุ๊กไม่ยอมเดินผ่านตรงนี้เลย มันจะอ้อมไปทางบันไดทุกครั้ง พอผมเรียกให้มาหามันก็นั่งลงตรงที่ยืนอยู่แล้วมองหน้าผม',
  },
  'hatch.open': {
    en: 'I pull the hatch open and crouch down with the light on the camcorder.',
    th: 'ผมดึงฝาเปิดออกแล้วย่อตัวลง เปิดไฟที่กล้องวิดีโอส่องเข้าไป',
  },

  'box.bulb': {
    en: 'Third box down, under the kitchen towels, there is a pack of light bulbs with one left in it. Duke pushes his nose into the box as soon as I open it, as he has done with every box so far.',
    th: 'ลังใบที่สามจากข้างบน ใต้ผ้าเช็ดจาน มีกล่องหลอดไฟที่เหลืออยู่หลอดเดียว ดุ๊กเอาจมูกดันเข้ามาในลังทันทีที่ผมเปิด เหมือนที่มันทำกับทุกลังมาตลอด',
  },
  'box.brush': {
    en: 'The box with his things in it: bowls, a chewed ball, and the brush, still full of soft brown fur from the last time I brushed him in the city. I leave the fur where it is and put the brush in my pocket without really knowing why.',
    th: 'ลังที่ใส่ของของมัน มีชาม ลูกบอลที่ถูกกัดจนแหว่ง กับแปรงแปรงขน ซึ่งยังมีขนสีน้ำตาลนุ่มๆ ติดอยู่เต็มจากครั้งสุดท้ายที่ผมแปรงให้มันตอนอยู่ในเมือง ผมไม่ได้ดึงขนออก แล้วก็หยิบแปรงใส่กระเป๋าไว้โดยไม่รู้เหมือนกันว่าทำไม',
  },
  'box.deed': {
    en: 'The folder of sale papers. A note from the agent is clipped to the front, saying every padlock on the property is set to the lot number, and the lot number is on the corner post of the back fence because nobody ever wrote it down anywhere else.',
    th: 'แฟ้มเอกสารซื้อขายบ้าน มีโน้ตจากนายหน้าหนีบไว้ข้างหน้า เขียนว่าแม่กุญแจทุกดอกของที่นี่ตั้งรหัสเป็นเลขแปลงที่ดิน และเลขแปลงก็อยู่บนเสาหลักเขตที่มุมรั้วหลังบ้าน เพราะไม่เคยมีใครจดไว้ที่อื่น',
  },
  'box.none': {
    en: 'I go through another box. Books, winter clothes, nothing I need today, and the cardboard is loud in a quiet house.',
    th: 'ผมรื้ออีกลังหนึ่ง มีแต่หนังสือกับเสื้อกันหนาว ไม่มีอะไรที่ต้องใช้วันนี้ และเสียงลังกระดาษก็ดังเกินไปสำหรับบ้านที่เงียบขนาดนี้',
  },
  'phone.ok': {
    en: 'The telephone works, and there is an answering machine beside it that came with the house. I should call my sister. I keep deciding to do it tomorrow.',
    th: 'โทรศัพท์ใช้ได้ และข้างๆ มีเครื่องตอบรับที่ติดมากับบ้าน ผมควรจะโทรหาพี่สาว แต่ก็ผัดเป็นพรุ่งนี้ทุกที',
  },
  'phone.late': {
    en: 'I pick up the receiver and put it down again. I do not know what I would say that she would believe.',
    th: 'ผมยกหูขึ้นมาแล้วก็วางลง ผมไม่รู้ว่าจะพูดอะไรที่พี่จะเชื่อ',
  },
  'dogbed.duke': {
    en: 'Duke is curled up asleep on his bed, in the dent that is the exact shape of him, with his legs twitching as if he were chasing something in a dream. Before he lies down he turns around twice, never once, never three times.',
    th: 'ดุ๊กขดหลับอยู่บนที่นอนของมัน ในรอยบุ๋มที่เป็นรูปตัวมันพอดี ขายังกระตุกเหมือนกำลังวิ่งไล่อะไรอยู่ในฝัน ก่อนจะนอนมันต้องหมุนตัวสองรอบเสมอ ไม่เคยรอบเดียว และไม่เคยสามรอบ',
  },
  'dogbed.empty': {
    en: 'The bed is cold. I catch myself fluffing it up, as if that would help.',
    th: 'ที่นอนเย็นเฉียบ ผมเผลอตบให้มันฟูขึ้น ราวกับว่าทำแบบนั้นแล้วจะช่วยอะไรได้',
  },
  'dogbed.fur2': {
    en: 'There is fur on the bed from last night. It is the right colour, but when I roll it between my fingers every hair is the same length and as stiff as a bristle. I fold some into a page torn from my notebook and keep it.',
    th: 'บนที่นอนมีขนร่วงอยู่จากเมื่อคืน สีถูกต้อง แต่พอผมเอานิ้วขยี้ดูทุกเส้นกลับยาวเท่ากันหมดและแข็งเหมือนขนแปรง ผมฉีกกระดาษจากสมุดมาห่อเก็บไว้ส่วนหนึ่ง',
  },
  'dogbed.late': {
    en: 'The dent in the bed is longer than it used to be.',
    th: 'รอยบุ๋มบนที่นอนยาวกว่าที่เคยเป็น',
  },
  tv: {
    en: 'The television gets one channel out here, and mostly it gets snow. I leave it off.',
    th: 'ทีวีที่นี่รับได้ช่องเดียว และส่วนใหญ่ก็เป็นแต่ภาพซ่า ผมเลยปิดไว้',
  },

  // ---- day 2 ----
  'd2.1': {
    en: 'On the second morning half the house had no power, which is how I met the fuse box sooner than I planned to. Duke followed me from room to room as usual, though I noticed again that he would not go near the barn and would not walk past the hatch by the porch.',
    th: 'เช้าวันที่สองไฟดับไปครึ่งบ้าน ผมเลยได้รู้จักตู้ฟิวส์เร็วกว่าที่ตั้งใจไว้ ดุ๊กเดินตามผมไปทุกห้องเหมือนเคย แต่ผมก็สังเกตอีกครั้งว่ามันไม่ยอมเข้าใกล้โรงนา และไม่ยอมเดินผ่านฝาช่องใต้บ้านตรงข้างระเบียง',
  },
  'd2.2': {
    en: 'Around noon a pickup came down the road, the first since I arrived. The man in it lives four miles on. He got out, crouched and scratched Duke behind the ears for a long while before he said a word to me.',
    th: 'ราวเที่ยงมีรถกระบะวิ่งเข้ามาตามถนน เป็นคันแรกตั้งแต่ผมมาถึง คนขับอยู่ห่างออกไปสี่ไมล์ แกลงจากรถ ย่อตัวลงเกาหลังหูดุ๊กอยู่นานก่อนจะพูดกับผมสักคำ',
  },
  'd2.n1': { en: 'You know how long this place stood empty before you?', th: 'รู้ไหมว่าบ้านนี้ว่างมากี่ปีแล้วก่อนคุณจะมา' },
  'd2.3': {
    en: 'I said I did not. He did not tell me. He looked over at the barn instead, for longer than a barn needs.',
    th: 'ผมบอกว่าไม่รู้ แกก็ไม่ได้บอก แกหันไปมองโรงนาแทน และมองนานเกินกว่าที่โรงนาหลังหนึ่งควรจะถูกมอง',
  },
  'd2.n2': { en: 'Good dog you have there. Do not let him out on his own after dark, that is all.', th: 'หมาดีนะตัวนี้ กลางคืนอย่าปล่อยให้ออกมาเดินเองก็แล้วกัน' },
  'd2.4': {
    en: 'Then he drove off. At six, as on every evening of his life, Duke went and sat by the door with the leash in his mouth.',
    th: 'แล้วแกก็ขับรถออกไป พอหกโมงเย็น ดุ๊กก็ไปนั่งรอที่ประตูพร้อมสายจูงในปาก เหมือนที่ทำมาทุกเย็นตลอดชีวิตของมัน',
  },
  'fuse.before': {
    en: 'A grey metal fuse box older than I am. Somebody has written inside the lid in pencil.',
    th: 'ตู้ฟิวส์เหล็กสีเทาที่อายุมากกว่าผม ด้านในฝามีคนเขียนอะไรไว้ด้วยดินสอ',
  },
  'fuse.see': {
    en: 'Five fuses have been pulled and left in the bottom of the box, and half the house is dark because of it. I can put them back where they belong, or I can do what my father would have shouted at me for.',
    th: 'ฟิวส์ห้าตัวถูกดึงออกมากองไว้ที่ก้นตู้ และไฟดับไปครึ่งบ้านก็เพราะแบบนี้ ผมจะใส่กลับให้ถูกช่องก็ได้ หรือจะทำแบบที่พ่อผมเห็นแล้วต้องตะโกนด่าก็ได้',
  },
  'fuse.rough': { en: 'Wrap wire across the gaps', th: 'เอาลวดพันข้ามช่อง' },
  'fuse.rough.1': {
    en: 'I twist a length of wire across the empty slots. The lights come back, and they flicker every time the refrigerator starts, and they will go on doing that.',
    th: 'ผมเอาลวดเส้นหนึ่งบิดพาดข้ามช่องที่ว่างอยู่ ไฟกลับมาติด แต่มันกะพริบทุกครั้งที่ตู้เย็นเริ่มทำงาน และมันก็จะเป็นแบบนั้นต่อไป',
  },
  'fuse.good': { en: 'Every fuse is in its own slot. The lights are steady.', th: 'ฟิวส์ทุกตัวอยู่ในช่องของมัน ไฟนิ่งดี' },
  'fuse.patched': {
    en: 'The wire is still doing the job of five fuses, and the lights tremble whenever anything in the house switches on.',
    th: 'ลวดเส้นนั้นยังทำหน้าที่แทนฟิวส์ห้าตัวอยู่ และไฟก็สั่นทุกครั้งที่มีอะไรในบ้านเปิดทำงาน',
  },
  'fuse.name': { en: 'Fuse box', th: 'ตู้ฟิวส์' },
  'fuse.prompt': {
    en: 'Pencil inside the lid: "Top slot is the room this box hangs in. After that, go room by room away from it, and the barn is always last."',
    th: 'ดินสอที่ฝาตู้เขียนว่า "ช่องบนสุดคือห้องที่ตู้นี้แขวนอยู่ ถัดไปให้ไล่ทีละห้องออกห่างจากตู้ไปเรื่อยๆ และโรงนาอยู่ท้ายสุดเสมอ"',
  },
  'fuse.c1': { en: 'Kitchen', th: 'ครัว' },
  'fuse.c2': { en: 'Living room', th: 'ห้องนั่งเล่น' },
  'fuse.c3': { en: 'Bedroom', th: 'ห้องนอน' },
  'fuse.c4': { en: 'Porch', th: 'ระเบียง' },
  'fuse.c5': { en: 'Barn', th: 'โรงนา' },
  'fuse.done': {
    en: 'The last fuse goes home and the refrigerator shudders awake. Every light in the house is steady. Duke barks once at the hum and then looks embarrassed about it.',
    th: 'ฟิวส์ตัวสุดท้ายเข้าที่แล้วตู้เย็นก็สะดุ้งกลับมาทำงาน ไฟทุกดวงในบ้านนิ่งสนิท ดุ๊กเห่าใส่เสียงหึ่งไปทีหนึ่ง แล้วก็ทำหน้าเหมือนอายตัวเอง',
  },
  'drawer.none': {
    en: 'I pull the drawer all the way out. String, dead batteries, a tin opener. The runners shriek, and I stand still for a moment afterwards listening to the house.',
    th: 'ผมดึงลิ้นชักออกมาจนสุด มีแต่เชือก ถ่านที่หมดแล้ว กับที่เปิดกระป๋อง รางลิ้นชักส่งเสียงแหลม และผมก็ยืนนิ่งฟังเสียงบ้านอยู่ครู่หนึ่งหลังจากนั้น',
  },
  'table.look': {
    en: 'A table for six, and I own one plate. Duke used to sit under it and lean on my shins while I ate.',
    th: 'โต๊ะนั่งได้หกคน ส่วนผมมีจานอยู่ใบเดียว ดุ๊กเคยมานั่งใต้โต๊ะแล้วพิงหน้าแข้งผมตอนผมกินข้าว',
  },
  'bowl.duke': {
    en: 'His bowl, steel, with DUKE on the side in my handwriting. He eats as if somebody were about to take it away.',
    th: 'ชามของมัน เป็นสเตนเลส ข้างชามมีคำว่า DUKE ที่ผมเขียนเอง มันกินเหมือนกลัวว่าจะมีใครมาแย่ง',
  },
  'bowl.full': {
    en: 'The bowl is as full as I left it last night. He has never once left food in it.',
    th: 'ชามยังเต็มเท่ากับที่ผมเทไว้เมื่อคืน ทั้งที่มันไม่เคยกินเหลือเลยสักครั้ง',
  },
  'bowl.late': {
    en: 'The bowl has been licked clean and pushed to a different spot on the floor. I did not see it eat.',
    th: 'ชามถูกเลียจนเกลี้ยงและถูกดันไปอยู่อีกที่บนพื้น ผมไม่ได้เห็นตอนที่มันกิน',
  },
  'back.ok': {
    en: 'The back door, with the screen door in front of it. It opens on the yard, the dog house and, further off, the barn.',
    th: 'ประตูหลังบ้าน มีประตูมุ้งลวดซ้อนอยู่ข้างหน้า เปิดออกไปเป็นสนาม บ้านหมา และไกลออกไปก็คือโรงนา',
  },
  'bin.none': {
    en: 'I tip the trash can over to look and get coffee grounds and wrappers for it. The lid clatters on the floor.',
    th: 'ผมเทถังขยะออกมาดู ได้แต่กากกาแฟกับซองขนม ฝาถังหล่นกระแทกพื้นเสียงดัง',
  },
  'ward.none': {
    en: 'I open the wardrobe. My clothes, on the hangers I hung them on. The door bangs when I shut it.',
    th: 'ผมเปิดตู้เสื้อผ้า เสื้อของผมแขวนอยู่บนไม้แขวนตามที่ผมแขวนไว้ ตอนปิดบานตู้กระแทกดังปัง',
  },
  'knob.ok': {
    en: 'The bedroom door locks from the inside with a turn of the knob. It is the only door in the house that does.',
    th: 'ประตูห้องนอนล็อกจากข้างในได้ด้วยการบิดลูกบิด เป็นประตูบานเดียวในบ้านที่ล็อกแบบนั้นได้',
  },
  'fence.before': {
    en: 'A wire fence round the back yard, low enough to step over if you were a man and high enough to keep a dog in.',
    th: 'รั้วลวดล้อมสนามหลังบ้าน เตี้ยพอที่คนจะก้าวข้ามได้ แต่สูงพอจะกันหมาไว้ข้างใน',
  },
  post: {
    en: 'The corner post has a metal plate nailed to it, stamped LOT 4172.',
    th: 'เสาหลักเขตตรงมุมรั้วมีแผ่นโลหะตอกติดอยู่ ตอกตัวอักษรไว้ว่า LOT 4172',
  },
  'kennel.duke': {
    en: 'The dog house I knocked together on the first afternoon, with a number in pencil on every board so I would not lose track. Duke has gone into it exactly once, to be polite.',
    th: 'บ้านหมาที่ผมต่อเองตอนบ่ายวันแรก ผมเขียนเลขด้วยดินสอไว้บนไม้ทุกแผ่นจะได้ไม่งง ดุ๊กเข้าไปนอนแค่ครั้งเดียว และก็เข้าไปเพราะเกรงใจผม',
  },
  'kennel.empty': {
    en: 'I get down and look inside the dog house, although I can see perfectly well from here that it is empty.',
    th: 'ผมก้มลงไปดูข้างในบ้านหมา ทั้งที่ยืนอยู่ตรงนี้ก็เห็นชัดอยู่แล้วว่าข้างในว่างเปล่า',
  },
  'kennel.late': {
    en: 'It has not gone near the dog house since it came back. It looks at it sometimes, the way you look at a form you have to fill in.',
    th: 'ตั้งแต่กลับมามันยังไม่เข้าใกล้บ้านหมาเลย มีแต่ยืนมองเป็นบางครั้ง มองแบบเดียวกับที่คนมองใบกรอกข้อมูลที่ต้องกรอกให้เสร็จ',
  },
  'barn.locked': {
    en: 'The barn door has a chain through it and a combination padlock with four wheels. I have no idea what is in there, and neither does Duke, who has never been within thirty feet of it.',
    th: 'ประตูโรงนามีโซ่คล้องอยู่กับแม่กุญแจรหัสสี่หลัก ผมไม่รู้ว่าข้างในมีอะไร ดุ๊กเองก็ไม่รู้ เพราะมันไม่เคยเข้ามาใกล้กว่าสิบเมตร',
  },
  'barn.in': {
    en: 'I lift the chain off and pull the barn door open far enough to get through.',
    th: 'ผมปลดโซ่ออกแล้วดึงประตูโรงนาให้แง้มพอที่ตัวจะลอดเข้าไปได้',
  },
  tools: {
    en: 'A wall of tools left behind by whoever was here before: cutters, pliers, coils of fence wire, all of it hung up in order and none of it used in years.',
    th: 'ผนังแขวนเครื่องมือที่คนก่อนหน้าทิ้งไว้ มีทั้งคีมตัด คีมปากจิ้งจก และขดลวดรั้ว แขวนเรียงไว้เป็นระเบียบและไม่มีใครแตะมาหลายปีแล้ว',
  },
  'hay.none': {
    en: 'There is a round hollow pressed into the old hay, about the size of one dog. I turn it over with my foot and find dust and mouse droppings and nothing else; some animal slept here once, I suppose, a long time ago.',
    th: 'ในกองฟางเก่ามีรอยบุ๋มกลมๆ ขนาดเท่าหมาตัวหนึ่ง ผมเอาเท้าเขี่ยดูก็เจอแต่ฝุ่นกับขี้หนู ไม่มีอะไรอื่น คงเคยมีสัตว์สักตัวมานอนตรงนี้เมื่อนานมาแล้ว',
  },
  'dirt.none': {
    en: 'I shine the light around under the floor: dry dirt, the brick piers the house stands on, old spider webs, and one smooth round hollow in the dirt about the size of a dog. I tell myself a raccoon made it, some other year.',
    th: 'ผมส่องไฟไปรอบๆ ใต้พื้นบ้าน มีดินแห้ง เสาอิฐที่รับตัวบ้าน ใยแมงมุมเก่าๆ กับรอยบุ๋มกลมเรียบในดินขนาดเท่าหมาตัวหนึ่ง ผมบอกตัวเองว่าคงเป็นของแรคคูนสักตัวเมื่อปีไหนสักปี',
  },

  // ---- going to bed ----
  'bed.sleep': { en: 'Go to bed', th: 'เข้านอน' },
  'bed.last': { en: 'Sit down on the bed with the camcorder', th: 'นั่งลงบนเตียงพร้อมกล้องวิดีโอ' },
  'bed.stay': { en: 'Stay up a while longer', th: 'ยังไม่นอน' },
  'bed.stay.1': { en: 'Not yet. There may be something else I should look at first.', th: 'ยังก่อน อาจมีอะไรที่ผมควรไปดูอีก' },
  'bed.notyet': {
    en: 'I cannot go to bed with today\'s repair still waiting. In a house like this one, what is left broken overnight is worse in the morning.',
    th: 'ผมยังนอนไม่ได้ทั้งที่งานซ่อมของวันนี้ยังค้างอยู่ บ้านแบบนี้ ของที่ปล่อยให้พังข้ามคืน เช้ามาจะพังหนักกว่าเดิม',
  },
  'fix.proper': { en: 'Fix it properly', th: 'ซ่อมให้ดี' },
  'fix.later': { en: 'Leave it for now', th: 'ไว้ก่อน' },
  'fix.later.1': { en: 'I leave it as it is for the moment. It will still be broken when I come back.', th: 'ผมปล่อยไว้อย่างนั้นก่อน ยังไงกลับมามันก็ยังพังอยู่เหมือนเดิม' },
  'sleep.1': {
    en: 'Duke turned around twice on the rug by the bed and was asleep before I had my boots off. It was the best night of sleep I had in that house.',
    th: 'ดุ๊กหมุนตัวสองรอบบนพรมข้างเตียงแล้วหลับไปก่อนที่ผมจะถอดรองเท้าเสร็จ คืนนั้นเป็นคืนที่ผมนอนหลับดีที่สุดในบ้านหลังนั้น',
  },
  'sleep.2': {
    en: 'I woke once in the night because Duke was standing at the bedroom door with his hackles up, looking at the floor. I told him it was mice, and he came back to bed, although he did not turn around first.',
    th: 'กลางดึกผมตื่นขึ้นมาครั้งหนึ่งเพราะดุ๊กไปยืนอยู่ที่ประตูห้องนอน ขนหลังตั้งชัน และจ้องอยู่ที่พื้น ผมบอกมันว่าหนูน่ะ มันก็กลับมานอน แต่คราวนี้มันไม่ได้หมุนตัวก่อน',
  },
  'sleep.3': {
    en: 'I left the porch light on and sat up in the chair by the window. Something was walking about in the field. It stopped every time I called Duke\'s name, and then it went on walking. Some time before dawn I fell asleep without meaning to.',
    th: 'ผมเปิดไฟระเบียงทิ้งไว้แล้วนั่งเฝ้าอยู่บนเก้าอี้ข้างหน้าต่าง มีอะไรบางอย่างเดินอยู่ในทุ่ง มันหยุดทุกครั้งที่ผมเรียกชื่อดุ๊ก แล้วก็เดินต่อ ก่อนฟ้าสางผมก็เผลอหลับไปโดยไม่ได้ตั้งใจ',
  },
  'sleep.4': {
    en: 'I locked the bedroom door for the first time. It lay down against the other side of it, and I listened to it breathe until I slept, slow and even, with a small extra sound at the top of each breath that Duke never made.',
    th: 'ผมล็อกประตูห้องนอนเป็นครั้งแรก มันมานอนแนบอยู่อีกฝั่งของประตู และผมก็นอนฟังเสียงมันหายใจจนหลับไป เป็นจังหวะช้าและสม่ำเสมอ แต่ตอนสุดลมหายใจทุกครั้งมีเสียงเล็กๆ เกินมา ซึ่งดุ๊กไม่เคยมี',
  },
  'sleep.5': {
    en: 'I slept with the camcorder on the pillow next to me and the lamp left on. In the night the knob turned a quarter of the way and stopped, and whatever had tried it went away down the hall without hurrying.',
    th: 'ผมนอนโดยวางกล้องวิดีโอไว้บนหมอนข้างๆ และเปิดโคมไฟทิ้งไว้ กลางดึกลูกบิดประตูหมุนไปได้เสี้ยวหนึ่งแล้วก็หยุด จากนั้นสิ่งที่ลองหมุนมันก็เดินกลับไปตามโถงโดยไม่รีบร้อนเลย',
  },
  'sleep.6': {
    en: 'I did not really sleep. I lay on top of the covers with my boots on and counted the times something crossed the strip of light under the door, and I stopped counting at forty.',
    th: 'ผมไม่ได้หลับจริงๆ ผมนอนทับผ้าห่มทั้งที่ยังใส่รองเท้า และนับจำนวนครั้งที่มีอะไรเดินผ่านแถบแสงใต้ประตู ผมเลิกนับตอนถึงสี่สิบ',
  },

  // ---- day 3 ----
  'd3.1': {
    en: 'In the morning his bowl was still full and the back door stood a hand\'s width open. I walked the whole farm calling him until my voice gave out.',
    th: 'ตอนเช้าชามข้าวของมันยังเต็ม และประตูหลังบ้านแง้มอยู่กว้างราวหนึ่งฝ่ามือ ผมเดินเรียกมันไปทั่วไร่จนเสียงแหบ',
  },
  'd3.2': {
    en: 'The wire fence behind the house is torn open, a hole about the size of a dog. His leash is lying out in the yard, halfway between the barn and the hatch by the porch, the two places he never once agreed to go near.',
    th: 'รั้วลวดหลังบ้านขาดเป็นช่อง ขนาดพอๆ กับหมาตัวหนึ่ง ส่วนสายจูงของมันตกอยู่กลางสนาม อยู่กึ่งกลางระหว่างโรงนากับฝาช่องใต้บ้านพอดี ซึ่งเป็นสองที่ที่มันไม่เคยยอมเข้าใกล้',
  },
  'd3.3': {
    en: 'I have to close that hole before dark, though I cannot tell any more whether I would be keeping something out or shutting something in. The cutters and the wire are in the barn, and the barn is padlocked.',
    th: 'ผมต้องปิดช่องนั้นให้ได้ก่อนมืด ทั้งที่ตอนนี้ก็บอกไม่ได้แล้วว่ากำลังกันอะไรไว้ข้างนอกหรือขังอะไรไว้ข้างใน คีมตัดกับลวดอยู่ในโรงนา และโรงนาก็คล้องกุญแจอยู่',
  },
  'leash.take': {
    en: 'His leash. I turn the clip over in my hand. It is not broken and it has not been chewed through; it has simply been unhooked from the collar, and a dog cannot do that.',
    th: 'สายจูงของมัน ผมพลิกตะขอดูในมือ มันไม่ได้หัก และก็ไม่ได้ถูกกัดขาด มันแค่ถูกปลดออกจากปลอกคอเฉยๆ ซึ่งหมาปลดเองไม่ได้',
  },
  'fence.see': {
    en: 'The hole in the fence, wires bent outward. To mend it properly I need the cutters and wire from the barn, and the barn has a four-number padlock on it.',
    th: 'ช่องที่รั้วขาด ปลายลวดงอออกไปทางด้านนอก ถ้าจะซ่อมให้ดีผมต้องใช้คีมตัดกับลวดจากโรงนา และโรงนาก็มีแม่กุญแจรหัสสี่หลักคล้องอยู่',
  },
  'fence.rough': { en: 'Tie it shut with clothesline', th: 'เอาเชือกตากผ้ามัดไว้' },
  'fence.rough.1': {
    en: 'I lace the hole shut with the clothesline off the back porch. It would hold a dog back, and I am aware as I knot it that I am no longer thinking about dogs.',
    th: 'ผมเอาเชือกตากผ้าจากหลังบ้านมาร้อยปิดช่องไว้ มันกันหมาได้อยู่ และตอนผูกปมผมก็รู้ตัวว่าไม่ได้กำลังคิดถึงหมาแล้ว',
  },
  'fence.good': { en: 'The fence is mended with new wire, twisted tight at every join.', th: 'รั้วถูกซ่อมด้วยลวดใหม่ บิดแน่นทุกข้อต่อ' },
  'fence.patched': { en: 'The clothesline is still holding the hole shut, more or less.', th: 'เชือกตากผ้ายังรั้งช่องนั้นไว้อยู่ พอได้' },
  'fence.name': { en: 'Padlock on the barn', th: 'แม่กุญแจที่โรงนา' },
  'fence.prompt': {
    en: 'Four wheels, rusted but turning. I do not have the number. Somebody on this farm must have written it down.',
    th: 'ตัวเลขสี่หลัก ขึ้นสนิมแต่ยังหมุนได้ ผมไม่มีรหัส ต้องมีใครสักคนในไร่นี้จดมันไว้ที่ไหนสักแห่ง',
  },
  'fence.done.1': {
    en: 'The padlock drops open. The barn is dim and dry inside, and it smells of nothing living. I take the cutters and a coil of wire off the wall and get out again faster than I would like to admit.',
    th: 'แม่กุญแจหลุดออก ข้างในโรงนาสลัวและแห้ง ไม่มีกลิ่นของอะไรที่มีชีวิต ผมหยิบคีมตัดกับลวดขดหนึ่งจากผนังแล้วรีบออกมา เร็วกว่าที่อยากจะยอมรับ',
  },
  'fence.done.2': {
    en: 'I mend the hole wire by wire until I cannot get a finger through it. From now on the barn door only has the chain looped over it, with nothing to lock it.',
    th: 'ผมซ่อมช่องนั้นทีละเส้นจนสอดนิ้วเข้าไปไม่ได้ ส่วนประตูโรงนานับจากนี้ก็เหลือแค่โซ่ที่คล้องไว้เฉยๆ ไม่มีอะไรล็อก',
  },

  // ---- day 4 ----
  'd4.1': {
    en: 'In the morning he was sitting at the front door. He was cleaner than when he went missing: no mud, no ticks, not one burr in his coat. I went down on my knees in my pyjamas and hugged him, and only then did I feel that he was not leaning into me the way he always does. He sat up straight and let himself be hugged.',
    th: 'ตอนเช้ามันนั่งอยู่หน้าประตู ตัวสะอาดกว่าตอนที่หายไป ไม่มีโคลน ไม่มีเห็บ ไม่มีหญ้าเจ้าชู้ติดขนสักเม็ด ผมทรุดลงกอดมันทั้งที่ยังใส่ชุดนอน แล้วถึงรู้สึกว่ามันไม่ได้เอนตัวเข้าหาเหมือนทุกที มันนั่งตัวตรงอยู่อย่างนั้นและปล่อยให้ผมกอด',
  },
  'd4.2': {
    en: 'I said his name. He turned his head half a beat late, as if he had to work out first whose name that was.',
    th: 'ผมเรียกชื่อมัน มันหันมาช้าไปครึ่งจังหวะ เหมือนต้องนึกก่อนว่านั่นคือชื่อใคร',
  },
  'd4.3': {
    en: 'His collar used to sit on the third hole, and now it is on the last one. I told myself he must have lost weight out there in the night, when a collar that has to be let out means the opposite.',
    th: 'ปลอกคอที่เคยรัดอยู่รูที่สามตอนนี้ไปอยู่รูสุดท้าย ผมบอกตัวเองว่ามันคงผอมลงเพราะอดอยู่ข้างนอกมาทั้งคืน ทั้งที่ปลอกคอที่ต้องขยายออกมันแปลว่าตรงกันข้าม',
  },
  'd4.4': {
    en: 'The latch has come clean off the back door and I need screws for it, so I started opening drawers. Every time one of them made a noise I heard it get up off the dog bed in the living room and come to see what I was doing.',
    th: 'กลอนประตูหลังบ้านหลุดออกมาทั้งอัน ผมต้องหาสกรูมาใส่ เลยเริ่มเปิดลิ้นชักหา และทุกครั้งที่ลิ้นชักส่งเสียง ผมจะได้ยินมันลุกจากที่นอนในห้องนั่งเล่นแล้วเดินมาดูว่าผมทำอะไรอยู่',
  },
  'd4.5': {
    en: 'I do not want it standing behind me. I have decided that when I hear it coming, I will walk out of whatever room I am in before it gets there, and I will go through this house\'s things as little as I can.',
    th: 'ผมไม่อยากให้มันมายืนอยู่ข้างหลัง ผมเลยตัดสินใจว่าถ้าได้ยินเสียงมันเดินมา ผมจะเดินออกจากห้องที่อยู่ก่อนที่มันจะมาถึง และจะรื้อค้นของในบ้านนี้ให้น้อยที่สุดเท่าที่ทำได้',
  },
  'drawer.screws': {
    en: 'The drawer by the sink has a jar of mixed screws at the back. I tip a handful into my palm, and the jar rings against the wood like a bell.',
    th: 'ลิ้นชักข้างอ่างมีขวดโหลใส่สกรูปนๆ กันอยู่ด้านในสุด ผมเทออกมาใส่มือกำหนึ่ง และขวดก็กระทบไม้ดังกังวานเหมือนระฆัง',
  },
  'back.broken': {
    en: 'The latch is hanging off the back door by one screw, and the other three are gone. I need screws before I can put it back.',
    th: 'กลอนห้อยอยู่กับประตูหลังบ้านด้วยสกรูตัวเดียว อีกสามตัวหายไป ผมต้องหาสกรูมาก่อนถึงจะใส่กลับได้',
  },
  'back.fix': {
    en: 'I screw the latch back on, four screws, each one driven in as far as it will go. While I work it sits in the doorway to the living room and watches my hands, and I keep my eyes on the screwdriver.',
    th: 'ผมขันกลอนกลับเข้าที่ด้วยสกรูสี่ตัว ขันแต่ละตัวจนสุดเท่าที่จะเข้าได้ ระหว่างนั้นมันนั่งอยู่ที่ช่องประตูห้องนั่งเล่นและมองมือผม ส่วนผมก็มองอยู่แต่ที่ไขควง',
  },

  // ---- its visits ----
  'sign.a': {
    en: 'More than four feet are coming this way along the boards. Leave this room before they arrive.',
    th: 'เสียงเล็บเกินสี่ขากำลังเดินมาตามพื้นไม้ ออกจากห้องนี้ก่อนมันมาถึง',
  },
  'sign.b': {
    en: 'The house has gone quiet and somebody next door clears his throat. Leave this room before he comes in.',
    th: 'บ้านเงียบลงทั้งหลังและมีเสียงคนกระแอมจากห้องข้างๆ ออกจากห้องนี้ก่อนมันเข้ามา',
  },
  'meet.a.tap': {
    en: 'I was too slow. It walks up and stops in front of me, and it mouths at my hand the way Duke used to in play, except that this mouth opens much too wide, and I have to get my hand out of it at the moment it closes.',
    th: 'ผมช้าไป มันเดินเข้ามาหยุดตรงหน้า แล้วอ้าปากงับเล่นมาที่มือผมเหมือนที่ดุ๊กเคยทำ เพียงแต่ปากนี้อ้าได้กว้างเกินไปมาก และผมต้องชักมือออกให้ทันจังหวะที่มันหุบ',
  },
  'won.a.tap': {
    en: 'I get my hand away in time and make a sound like a laugh, as if we were playing. It wags until its hips swing, turns around seven times on the floor, looks up to see whether that was right, and walks out.',
    th: 'ผมชักมือออกทันพอดีและทำเสียงเหมือนหัวเราะ ราวกับว่าเรากำลังเล่นกันอยู่ มันแกว่งหางจนสะโพกส่าย หมุนตัวบนพื้นเจ็ดรอบ เงยหน้าดูว่าทำถูกไหม แล้วก็เดินออกไป',
  },
  'lost.a.tap': {
    en: 'I flinched too early and it saw. The sound it makes is not a growl; it is the long breath a person lets out when he is sick of somebody. It takes my wrist in its mouth, not hard enough to break the skin, holds it a while to make the point, and lets go.',
    th: 'ผมสะดุ้งเร็วเกินไปและมันเห็น เสียงที่มันทำออกมาไม่ใช่เสียงขู่ มันคือเสียงถอนหายใจยาวๆ ของคนที่เอือมใครสักคนเต็มที มันงับข้อมือผมไว้ ไม่แรงพอให้หนังขาด คาไว้อย่างนั้นครู่หนึ่งให้ผมรู้ แล้วก็ปล่อย',
  },
  'meet.a.hold': {
    en: 'I was too slow, so I got down under the table and held my breath. It comes in sniffing along the floor, and that long neck reaches down under the edge of the table well before the rest of it arrives.',
    th: 'ผมช้าไป เลยมุดลงไปใต้โต๊ะแล้วกลั้นหายใจ มันเดินดมพื้นเข้ามา และคอยาวๆ นั้นก็ยื่นลงมาใต้ขอบโต๊ะก่อนที่ตัวมันจะมาถึงเสียอีก',
  },
  'won.a.hold': {
    en: 'I hold my breath until the edges of the room go dark, and at last it finishes sniffing and I hear its claws go away across the boards and out of the room.',
    th: 'ผมกลั้นหายใจจนขอบห้องเริ่มมืด ในที่สุดมันก็ดมเสร็จ และผมได้ยินเสียงเล็บของมันเดินข้ามพื้นไม้ออกไปจากห้อง',
  },
  'lost.a.hold': {
    en: 'My breath gets away from me and it hears. The head swings round and finds my face a hand\'s width off. It lets out a long tired breath, takes my sleeve in its teeth and drags me out from under the table before it lets go.',
    th: 'ผมหลุดหายใจออกมาและมันได้ยิน หัวนั้นหันขวับมาเจอหน้าผมในระยะแค่คืบเดียว มันถอนหายใจยาวอย่างเหนื่อยหน่าย แล้วงับแขนเสื้อผมลากออกมาจากใต้โต๊ะก่อนจะยอมปล่อย',
  },
  'meet.a.mash': {
    en: 'I was too slow, so I slammed the door and put my shoulder against it. It pushes at the other side with its head, a little harder each time, like a dog that wants to come in to its owner.',
    th: 'ผมช้าไป เลยกระแทกประตูปิดแล้วเอาไหล่ดันไว้ มันเอาหัวดันประตูจากอีกฝั่ง แรงขึ้นทีละนิด เหมือนหมาที่อยากเข้ามาหาเจ้าของ',
  },
  'won.a.mash': {
    en: 'I push back until my arms shake, and then the weight on the other side is gone. I hear it lie down against the door and sigh.',
    th: 'ผมดันสู้จนแขนสั่น แล้วแรงที่อีกฝั่งก็หายไป ผมได้ยินมันล้มตัวลงนอนพิงประตูแล้วถอนหายใจ',
  },
  'lost.a.mash': {
    en: 'My strength gives out first. The door bangs open and it comes in and stands over me where I have fallen, looking into my face until I have to shut my eyes, and then it steps across me and goes on.',
    th: 'ผมหมดแรงก่อน ประตูเปิดผางออกและมันเข้ามายืนคร่อมผมที่ล้มอยู่ มันมองหน้าผมอยู่นานจนผมต้องหลับตา แล้วก็ก้าวข้ามตัวผมเดินต่อไป',
  },
  'meet.b.tap': {
    en: 'I was too slow. It comes in low along the wall and reaches for my hand with those long toes, wanting to find out how a man\'s hand is put together, and I have to pull away before they close.',
    th: 'ผมช้าไป มันคลานเลียบผนังเข้ามาแล้วยื่นนิ้วยาวๆ มาที่มือผม มันอยากรู้ว่ามือของคนประกอบกันยังไง และผมต้องชักมือออกก่อนที่นิ้วพวกนั้นจะกำลง',
  },
  'won.b.tap': {
    en: 'I pull away in time and put my hand under my arm. It looks at its own empty hand for a while, and then it goes back out the way it came, placing each hand where the last one was.',
    th: 'ผมชักมือออกทันแล้วซุกมือไว้ใต้รักแร้ มันมองมือเปล่าของตัวเองอยู่ครู่หนึ่ง แล้วก็คลานกลับออกไปทางเดิม โดยวางมือแต่ละข้างลงตรงที่มือข้างก่อนเพิ่งวาง',
  },
  'lost.b.tap': {
    en: 'I was not quick enough. It closes those long toes round my forearm, turns my hand over to look at the palm, bends each of my fingers in turn to see how far it goes, and lets go only when it is done.',
    th: 'ผมชักไม่ทัน มันเอานิ้วยาวๆ กำรอบท่อนแขนผม พลิกมือผมหงายขึ้นดูฝ่ามือ งอนิ้วผมทีละนิ้วเพื่อดูว่างอได้แค่ไหน และปล่อยก็ต่อเมื่อมันดูเสร็จแล้ว',
  },
  'meet.b.hold': {
    en: 'I was too slow, so I stepped behind the door and held my breath. It crawls to the middle of the room and stops to listen, tilting its head to one side and then the other, as I do when I am listening hard.',
    th: 'ผมช้าไป เลยเข้าไปยืนหลังบานประตูแล้วกลั้นหายใจ มันคลานเข้ามาถึงกลางห้องแล้วหยุดฟัง เอียงคอไปทีละข้าง เหมือนที่ผมทำเวลาตั้งใจฟังอะไร',
  },
  'won.b.hold': {
    en: 'I hold my breath until it gives up listening. It clears its throat once, in my voice, waits to hear whether anybody answers, and crawls out.',
    th: 'ผมกลั้นหายใจจนมันเลิกฟัง มันกระแอมออกมาทีหนึ่งด้วยเสียงของผม รอฟังว่ามีใครตอบไหม แล้วก็คลานออกไป',
  },
  'lost.b.hold': {
    en: 'My breath gets away from me. It turns to the door at once, and after that it breathes in and out exactly when I do, until I cannot tell which of the two sounds is mine, and then it goes out of its own accord.',
    th: 'ผมหลุดหายใจออกมา มันหันมาทางบานประตูทันที และหลังจากนั้นมันก็หายใจเข้าออกพร้อมกับผมทุกจังหวะ จนผมแยกไม่ออกว่าเสียงไหนเป็นของผม ก่อนที่มันจะคลานออกไปเอง',
  },
  'meet.b.mash': {
    en: 'I was too slow, so I slammed the door and held it. The knob has started turning in my hand, because there is another hand turning it from the other side.',
    th: 'ผมช้าไป เลยกระแทกประตูปิดแล้วดันไว้ ลูกบิดในมือผมเริ่มหมุนเอง เพราะมีมืออีกข้างกำลังบิดมันจากอีกฝั่ง',
  },
  'won.b.mash': {
    en: 'I hold the knob until the skin comes off my palm, and then the grip on the other side lets go, and I hear hands and feet going away down the hall.',
    th: 'ผมกำลูกบิดสู้จนหนังฝ่ามือถลอก แล้วแรงบิดที่อีกฝั่งก็คลายออก และผมได้ยินเสียงมือกับเท้าคลานห่างออกไปตามโถง',
  },
  'lost.b.mash': {
    en: 'My hand slips and the knob goes all the way round. The door opens a hand\'s width, and its face comes into the gap to see how I am standing to hold a door shut, and then it closes the door for me, quite gently.',
    th: 'มือผมลื่นและลูกบิดก็หมุนไปจนสุด ประตูแง้มออกแค่คืบเดียว หน้าของมันโผล่เข้ามาในช่องนั้นเพื่อดูว่าผมยืนดันประตูท่าไหน แล้วมันก็ปิดประตูให้ผมเองอย่างเบามือ',
  },
  'over.1': {
    en: 'That was once too often. The camcorder swings up to the ceiling as I go over backwards, and something heavy comes down on the floor beside it.',
    th: 'ครั้งนี้มากเกินไปแล้ว กล้องวิดีโอเหวี่ยงขึ้นไปทางเพดานตอนที่ผมหงายหลังล้มลง และมีอะไรหนักๆ ล้มตามลงมาบนพื้นข้างกล้อง',
  },
  'over.2': {
    en: 'After that the tape shows only the ceiling fan turning.',
    th: 'หลังจากนั้นในเทปก็เหลือแต่ภาพพัดลมเพดานที่หมุนอยู่',
  },

  // ---- route A ----
  'a5.1': {
    en: 'It does everything Duke used to do, but it does it like somebody who learned it by heart. Before it lay down last night it turned around seven times, and then it looked up at me to see whether that was enough.',
    th: 'มันทำทุกอย่างที่ดุ๊กเคยทำ แต่ทำเหมือนคนที่ท่องจำมา เมื่อคืนก่อนจะนอนมันหมุนตัวเจ็ดรอบ แล้วเงยหน้าขึ้นมองผมว่าพอหรือยัง',
  },
  'a5.2': {
    en: 'It went to wait at the door with the leash in its mouth, the way Duke does at six, only it has been sitting there since noon. Its tail wags from the root, hard enough to drag its hips from side to side.',
    th: 'มันไปนั่งรอที่ประตูพร้อมสายจูงในปากเหมือนที่ดุ๊กทำตอนหกโมงเย็น แต่มันนั่งรออยู่อย่างนั้นตั้งแต่เที่ยง หางของมันแกว่งมาจากโคน แรงจนสะโพกส่ายไปด้วย',
  },
  'a5.3': {
    en: 'This afternoon it laid its head in my lap and I flinched, because the neck is longer than it should be and the head is far too heavy. It saw me flinch. It let out a long breath like a man who is tired of somebody, went to the back door and clawed the screen to ribbons.',
    th: 'บ่ายนี้มันเอาหัวมาเกยตักแล้วผมเผลอสะดุ้ง เพราะคอมันยาวกว่าที่ควรและหัวก็หนักเกินไปมาก มันเห็นว่าผมสะดุ้ง มันถอนหายใจยาวเหมือนคนที่เบื่อใครสักคน แล้วก็เดินไปตะกุยมุ้งลวดประตูหลังบ้านจนขาดเป็นริ้ว',
  },
  'd5.n1': {
    en: 'Brought you some eggs. I will leave them here on the post, if it is all the same to you.',
    th: 'เอาไข่มาฝาก ผมวางไว้บนหัวเสาตรงนี้นะ ถ้าคุณไม่ว่าอะไร',
  },
  'd5.2': {
    en: 'The neighbour would not come past the gate. He stood at the fence and talked about the weather, and the whole time he was looking over my shoulder at the thing sitting on my porch. Then he said he ought to be getting on, and he walked back to his truck faster than he had walked from it.',
    th: 'เพื่อนบ้านไม่ยอมเดินเลยประตูรั้วเข้ามา แกยืนคุยเรื่องฟ้าฝนอยู่ตรงรั้ว และตลอดเวลานั้นแกมองข้ามไหล่ผมไปที่สิ่งที่นั่งอยู่บนระเบียงบ้านผม แล้วแกก็บอกว่าต้องไปแล้ว และเดินกลับไปที่รถเร็วกว่าตอนเดินมา',
  },
  'screen.see': {
    en: 'The screen on the back door hangs in strips. Anything could walk through it now. I can patch it properly, strip by strip, or I can cover it over.',
    th: 'มุ้งลวดประตูหลังบ้านห้อยเป็นริ้วๆ ตอนนี้อะไรจะเดินผ่านเข้ามาก็ได้ ผมจะปะให้เรียบร้อยทีละแถบก็ได้ หรือจะแค่ปิดทับไว้ก็ได้',
  },
  'screen.rough': { en: 'Cover it with duct tape', th: 'เอาเทปผ้าแปะทับ' },
  'screen.rough.1': {
    en: 'I cross the hole with duct tape until I cannot see through it. It looks like a door somebody has given up on.',
    th: 'ผมเอาเทปผ้าแปะไขว้ไปมาจนมองทะลุไม่ได้ มันดูเหมือนประตูที่มีคนถอดใจไปแล้ว',
  },
  'screen.good': { en: 'The screen is whole again, every strand woven back into its neighbours.', th: 'มุ้งลวดกลับมาเต็มผืน ทุกเส้นถูกสานกลับเข้ากับเส้นข้างเคียง' },
  'screen.patched': { en: 'Grey tape over the hole, already lifting at one corner.', th: 'เทปสีเทาปิดช่องอยู่ มุมหนึ่งเริ่มเผยอขึ้นแล้ว' },
  'screen.name': { en: 'Back door screen', th: 'มุ้งลวดประตูหลัง' },
  'screen.prompt': { en: 'Nine torn pieces of mesh. Put them back so the weave runs unbroken.', th: 'ตาข่ายที่ขาดเป็นเก้าชิ้น เรียงกลับให้ลายสานต่อกันสนิท' },
  'screen.done': {
    en: 'The last piece goes in and the weave closes. While I was working it lay on the kitchen floor and watched, and when I finished it thumped its tail on the boards three times, evenly spaced, like applause.',
    th: 'ชิ้นสุดท้ายเข้าที่และลายสานก็ต่อกันสนิท ระหว่างที่ผมทำมันนอนดูอยู่บนพื้นครัว พอผมทำเสร็จมันก็ตบหางลงพื้นสามที เว้นจังหวะเท่ากัน เหมือนปรบมือ',
  },
  'mesh.claw': {
    en: 'There is a claw caught in the bottom of the screen where it tore. It is as long as my little finger, and a second claw is growing out of the root of it. I work it loose with the pliers and wrap it in a paper towel.',
    th: 'มีเล็บอันหนึ่งติดค้างอยู่ที่ขอบล่างของมุ้งลวดตรงที่ขาด มันยาวเท่านิ้วก้อยผม และตรงโคนมีเล็บอีกอันกำลังงอกซ้อนออกมา ผมเอาคีมค่อยๆ ดึงออกแล้วห่อไว้ในกระดาษเช็ดมือ',
  },
  'a6.1': {
    en: 'This morning it tried to get into the dog house, since that is where a dog is supposed to sleep. It is too long for it now. I stood at the kitchen window and watched it fold its hind legs in a section at a time, and there is one more section in each of them than there ought to be.',
    th: 'เช้านี้มันพยายามเข้าไปในบ้านหมา เพราะนั่นคือที่ที่หมาควรจะนอน แต่ตอนนี้ตัวมันยาวเกินไปแล้ว ผมยืนดูจากหน้าต่างครัวตอนที่มันพับขาหลังเข้าไปทีละท่อน และขาแต่ละข้างก็มีท่อนเกินมาจากที่ควรมีหนึ่งท่อน',
  },
  'a6.2': {
    en: 'When it did not fit, it backed out and tried again, and it kept at it for the better part of an hour, until one whole side of the dog house split off. Then it stood and looked at the pieces for a long time.',
    th: 'พอเข้าไม่ได้มันก็ถอยออกมาแล้วลองใหม่ ลองอยู่อย่างนั้นเกือบชั่วโมง จนฝาบ้านหมาด้านหนึ่งแตกหลุดออกมาทั้งแผ่น แล้วมันก็ยืนมองเศษไม้อยู่นาน',
  },
  'a6.3': {
    en: 'After that it crossed the yard and went into the barn, the one place Duke never set foot. If I mend the dog house, perhaps it will stop looking at me the way it has started to.',
    th: 'หลังจากนั้นมันเดินข้ามสนามเข้าไปในโรงนา ที่เดียวที่ดุ๊กไม่เคยเหยียบเข้าไปเลย ถ้าผมซ่อมบ้านหมาให้ มันอาจจะเลิกมองผมแบบที่มันเริ่มมองแล้วก็ได้',
  },
  'kennel.see': {
    en: 'The dog house lies in pieces on the grass. My pencil numbers are still on some of the boards; it has bitten the others off. I can build it again in the right order, or just make it stand up.',
    th: 'บ้านหมาแตกเป็นชิ้นๆ กองอยู่บนหญ้า ไม้บางแผ่นยังมีเลขดินสอของผมอยู่ ส่วนแผ่นอื่นถูกมันกัดจนเลขหายไป ผมจะประกอบใหม่ตามลำดับที่ถูกก็ได้ หรือแค่ทำให้มันตั้งอยู่ได้ก็ได้',
  },
  'kennel.rough': { en: 'Prop the boards up and rope them', th: 'เอาไม้พิงกันแล้วมัดเชือก' },
  'kennel.rough.1': {
    en: 'I lean the boards against one another and pass a rope round the lot. It looks like a dog house to somebody who has only seen one from a long way off.',
    th: 'ผมเอาแผ่นไม้มาพิงกันแล้วเอาเชือกมัดรวบทั้งหมด มันดูเป็นบ้านหมาอยู่ สำหรับคนที่เคยเห็นบ้านหมาแต่จากที่ไกลๆ',
  },
  'kennel.good': { en: 'The dog house is square and solid again. It is still too small.', th: 'บ้านหมากลับมาได้ฉากและแข็งแรงอีกครั้ง แต่ก็ยังเล็กเกินไปอยู่ดี' },
  'kennel.patched': { en: 'The boards are leaning together inside their rope. One good push would bring it down.', th: 'แผ่นไม้พิงกันอยู่ในวงเชือก ดันแรงๆ ทีเดียวก็คงพัง' },
  'kennel.name': { en: 'Dog house', th: 'บ้านหมา' },
  'kennel.prompt': {
    en: 'What I remember of building it: it stands on its floor; the back goes up before the sides so they have something to lean on; the front with the doorway closes the box; the roof is last.',
    th: 'เท่าที่ผมจำได้จากตอนต่อครั้งแรก มันตั้งอยู่บนพื้นของมัน ฝาหลังต้องขึ้นก่อนฝาข้างเพื่อให้ฝาข้างมีที่พิง ฝาหน้าที่มีช่องประตูเป็นตัวปิดกล่อง และหลังคามาท้ายสุด',
  },
  'kennel.c1': { en: 'Floor', th: 'พื้น' },
  'kennel.c2': { en: 'Back wall', th: 'ฝาหลัง' },
  'kennel.c3': { en: 'The two side walls', th: 'ฝาข้างสองแผ่น' },
  'kennel.c4': { en: 'Front with the doorway', th: 'ฝาหน้าที่มีช่องประตู' },
  'kennel.c5': { en: 'Roof', th: 'หลังคา' },
  'kennel.done': {
    en: 'I drive the last nail into the roof. It comes out of the barn to look, puts its head and its long neck in through the doorway, and leaves the rest of itself lying outside on the grass, and it seems satisfied with that.',
    th: 'ผมตอกตะปูตัวสุดท้ายลงบนหลังคา มันออกมาจากโรงนาเพื่อมาดู แล้วสอดหัวกับคอยาวๆ เข้าไปทางช่องประตู ปล่อยตัวส่วนที่เหลือนอนอยู่ข้างนอกบนหญ้า และดูเหมือนมันจะพอใจแค่นั้น',
  },
  'board.take': {
    en: 'One of the broken boards has been bitten clean through. The marks are in two rows, one inside the other, all the way round. I keep the piece.',
    th: 'เศษไม้แผ่นหนึ่งถูกกัดจนขาด รอยฟันเรียงกันเป็นสองแถว แถวหนึ่งซ้อนอยู่ข้างในอีกแถว วนไปตลอดแนว ผมเก็บไม้ชิ้นนั้นไว้',
  },
  'hay.nest.1': {
    en: 'I waited until it had come out, and then I went in. The hollow in the old hay is still warm when I put my hand in it, and the hay round it is pressed flat and fresh where something has been lying curled up.',
    th: 'ผมรอจนมันออกมาแล้วถึงเข้าไป รอยบุ๋มในกองฟางเก่ายังอุ่นอยู่ตอนผมเอามือแตะ และฟางรอบๆ ก็ถูกทับจนแบนใหม่ๆ เพราะมีอะไรเพิ่งมานอนขดอยู่',
  },
  'hay.nest.2': {
    en: 'It is only a small nest. I stand there with the light on it and realise I had been expecting much more than that, and I do not know what.',
    th: 'มันเป็นแค่รังเล็กๆ ผมยืนส่องไฟดูอยู่ตรงนั้น แล้วก็รู้ตัวว่าผมคาดว่าจะเจออะไรที่มากกว่านี้เยอะ โดยไม่รู้ด้วยซ้ำว่าคืออะไร',
  },
  'a7.1': {
    en: 'It has more legs today than it had yesterday. I did not count them; the sound of its claws on the floorboards told me. It still brings the leash and lays it at my feet, and it still turns before it lies down and puts its head in my lap.',
    th: 'วันนี้มันมีขามากกว่าเมื่อวาน ผมไม่ได้นับ แต่เสียงเล็บบนพื้นไม้มันบอกเอง มันยังคาบสายจูงมาวางที่เท้าผม ยังหมุนตัวก่อนนอน และยังเอาหัวมาเกยตัก',
  },
  'a7.2': {
    en: 'But the head in my lap is not Duke\'s face any more. I try to stroke it while looking somewhere else, and it knows that I am looking somewhere else.',
    th: 'แต่หัวที่เกยอยู่บนตักผมไม่ใช่หน้าของดุ๊กอีกแล้ว ผมพยายามลูบมันโดยมองไปทางอื่น และมันก็รู้ว่าผมมองไปทางอื่น',
  },
  'a7.3': {
    en: 'It goes back to the barn for part of every day. I bought a bolt and a new padlock for that door when I was last in town, before any of this, and tonight I mean to put them on from the outside. I know a bolt will not hold it. I need to be doing something with my hands.',
    th: 'ทุกวันมันจะกลับไปที่โรงนาช่วงหนึ่ง ผมซื้อกลอนเหล็กกับแม่กุญแจตัวใหม่สำหรับประตูนั้นไว้ตั้งแต่เข้าเมืองครั้งล่าสุด ก่อนจะเกิดเรื่องทั้งหมดนี้ และคืนนี้ผมตั้งใจจะใส่มันจากข้างนอก ผมรู้ว่ากลอนขังมันไม่อยู่ แต่มือผมต้องมีอะไรทำ',
  },
  'latch.see': {
    en: 'The barn door. I have the bolt and the new combination padlock, still set to whatever number it left the factory with, and I never learned that number.',
    th: 'ประตูโรงนา ผมมีกลอนเหล็กกับแม่กุญแจรหัสตัวใหม่อยู่ในมือ ซึ่งยังเป็นรหัสที่ตั้งมาจากโรงงาน และผมก็ไม่เคยรู้ว่ารหัสนั้นคืออะไร',
  },
  'latch.rough': { en: 'Wedge the door with a fence post', th: 'เอาเสารั้วมาขัดประตู' },
  'latch.rough.1': {
    en: 'I jam a fence post under the cross-bar and kick it tight. It will keep the wind from opening the door.',
    th: 'ผมเอาเสารั้วต้นหนึ่งมาขัดใต้คานประตูแล้วเตะให้แน่น มันกันไม่ให้ลมพัดประตูเปิดได้อยู่',
  },
  'latch.good': { en: 'The bolt is across and the padlock is shut through it.', th: 'กลอนถูกเลื่อนปิดและแม่กุญแจคล้องล็อกอยู่' },
  'latch.patched': { en: 'A fence post is wedged against the barn door.', th: 'เสารั้วต้นหนึ่งขัดประตูโรงนาอยู่' },
  'latch.name': { en: 'New padlock', th: 'แม่กุญแจตัวใหม่' },
  'latch.prompt': {
    en: 'It has to be opened once before it will lock. Four numbers from the factory; they would have been printed on something that came with it.',
    th: 'ต้องเปิดมันให้ได้ครั้งหนึ่งก่อนถึงจะล็อกได้ รหัสสี่หลักจากโรงงาน น่าจะพิมพ์อยู่บนอะไรสักอย่างที่มากับตัวมัน',
  },
  'latch.done': {
    en: 'The padlock opens. I slide the bolt across and lock it. From inside the barn something comes up to the door and leans on it, gently, to see how far it gives.',
    th: 'แม่กุญแจเปิดออก ผมเลื่อนกลอนปิดแล้วคล้องล็อก จากข้างในโรงนามีบางอย่างเดินมาที่ประตูแล้วเอาตัวพิง เบาๆ เพื่อดูว่าประตูให้ตัวได้แค่ไหน',
  },
  'bin.receipt': {
    en: 'Under the coffee grounds is the box the padlock came in, with the receipt folded inside it. The hardware store prints the factory setting right on it: 0915.',
    th: 'ใต้กากกาแฟมีกล่องเปล่าของแม่กุญแจอยู่ และมีใบเสร็จพับอยู่ข้างใน ร้านเครื่องมือพิมพ์รหัสจากโรงงานไว้บนใบเสร็จเลยว่า 0915',
  },
  'bowl.take': {
    en: 'The steel bowl has been bitten until it folded. The dent is wider than any dog\'s mouth, and the name I wrote on the side has been licked almost away. I take it off the floor.',
    th: 'ชามสเตนเลสถูกงับจนพับ รอยบุบกว้างกว่าปากหมาตัวไหนๆ และชื่อที่ผมเขียนไว้ข้างชามก็ถูกเลียจนเกือบลบ ผมเก็บชามขึ้นมาจากพื้น',
  },
  'last.a.1': {
    en: 'I come back into the house with a face I cannot hide any more. It is sitting at the front door with the leash in its mouth, waiting to be taken out.',
    th: 'ผมกลับเข้าบ้านมาด้วยหน้าที่ซ่อนไม่ได้อีกแล้ว มันนั่งอยู่ที่ประตูหน้าบ้านพร้อมสายจูงในปาก รอให้ผมพาออกไปเดิน',
  },
  'last.a.2': {
    en: 'It looks at my face for a long time. Then, slowly, it puts the leash down on the floor.',
    th: 'มันมองหน้าผมอยู่นาน แล้วก็ค่อยๆ วางสายจูงลงกับพื้น',
  },
  'last.a.3': {
    en: 'I get to the bedroom and turn the knob, and I put the camcorder on the bed pointing at the door, because I promised my sister a tape.',
    th: 'ผมไปถึงห้องนอนและบิดลูกบิดล็อก แล้ววางกล้องวิดีโอไว้บนเตียงให้หันไปทางประตู เพราะผมสัญญากับพี่สาวไว้ว่าจะส่งเทปไปให้',
  },
  'last.4': {
    en: 'There is about an hour of tape left. I do not think I will need all of it.',
    th: 'เทปเหลืออีกราวหนึ่งชั่วโมง ผมคิดว่าคงใช้ไม่หมด',
  },

  // ---- route B ----
  'b5.1': {
    en: 'It does not turn around before it lies down. It did not go and wait at the door at six, and it has no interest in the leash at all. What it does is sit and watch me.',
    th: 'มันไม่หมุนตัวก่อนนอน ไม่ได้ไปรอที่ประตูตอนหกโมง และไม่สนใจสายจูงเลยสักนิด สิ่งที่มันทำคือนั่งดูผม',
  },
  'b5.2': {
    en: 'When I ate it sat across the table from me, not begging, only looking at my hand on the spoon. When I got up to wash the plate it moved to the sink and looked at my hands in the water.',
    th: 'ตอนผมกินข้าวมันนั่งอยู่ฝั่งตรงข้ามของโต๊ะ ไม่ได้ขอกิน แค่มองมือผมที่จับช้อนอยู่ พอผมลุกไปล้างจานมันก็ย้ายตามไปที่อ่าง แล้วมองมือผมในน้ำ',
  },
  'b5.3': {
    en: 'This afternoon I picked up the telephone to call my sister and the line was dead. The wires have been taken out of the box on the wall. They were not chewed. They were drawn out one at a time and laid side by side on the floor.',
    th: 'บ่ายนี้ผมยกหูโทรศัพท์จะโทรหาพี่สาวแล้วพบว่าสายเงียบ สายไฟถูกเอาออกจากกล่องที่ผนัง มันไม่ได้ถูกกัด มันถูกดึงออกทีละเส้นและวางเรียงกันไว้บนพื้น',
  },
  'phone.see': {
    en: 'Four coloured wires on the floor under the wall box, laid out in a neat row: black, yellow, green, red. That is the order they came out in. I can put them back properly, or I can just make the thing work.',
    th: 'สายไฟสี่สีวางอยู่บนพื้นใต้กล่องที่ผนัง เรียงเป็นแถวเรียบร้อย ดำ เหลือง เขียว แดง ซึ่งเป็นลำดับที่มันถูกดึงออกมา ผมจะใส่กลับให้ถูกก็ได้ หรือแค่ทำให้มันใช้ได้ก็ได้',
  },
  'phone.rough': { en: 'Twist them together and tape them', th: 'บิดรวมกันแล้วพันเทป' },
  'phone.rough.1': {
    en: 'I twist the wires together in a bunch and tape them. There is a dial tone again, with a hiss behind it like somebody breathing with his mouth open.',
    th: 'ผมบิดสายทั้งหมดรวมกันเป็นกระจุกแล้วพันเทป มีเสียงสัญญาณกลับมา แต่มีเสียงซ่าอยู่ข้างหลัง เหมือนใครสักคนอ้าปากหายใจอยู่ในสาย',
  },
  'phone.good': { en: 'The line is clean. Each wire is back on its own screw.', th: 'สายใช้ได้ดีและไม่มีเสียงรบกวน สายแต่ละเส้นกลับไปอยู่บนสกรูของมัน' },
  'phone.patched': { en: 'The taped bunch of wires still gives a dial tone, and the hiss.', th: 'สายที่พันเทปรวมกันไว้ยังให้เสียงสัญญาณอยู่ พร้อมกับเสียงซ่านั้น' },
  'phone.name': { en: 'Telephone line', th: 'สายโทรศัพท์' },
  'phone.prompt': {
    en: 'Four screws, top to bottom. The last wire out is the first one back in.',
    th: 'สกรูสี่ตัว จากบนลงล่าง สายที่ถูกดึงออกเป็นเส้นสุดท้ายต้องใส่กลับเป็นเส้นแรก',
  },
  'phone.c1': { en: 'Red', th: 'แดง' },
  'phone.c2': { en: 'Green', th: 'เขียว' },
  'phone.c3': { en: 'Yellow', th: 'เหลือง' },
  'phone.c4': { en: 'Black', th: 'ดำ' },
  'phone.done': {
    en: 'The dial tone comes back clean. I dial half my sister\'s number and stop, because it is sitting in the doorway watching which buttons I press.',
    th: 'เสียงสัญญาณกลับมาชัดเจน ผมกดเบอร์พี่สาวไปได้ครึ่งหนึ่งแล้วก็หยุด เพราะมันนั่งอยู่ที่ช่องประตูและกำลังดูว่าผมกดปุ่มไหนบ้าง',
  },
  'table.spoon': {
    en: 'Under the table, where it sat watching me eat, is one of my spoons. The handle has been squeezed out of shape by five fingers of five different lengths. I pick it up by the bowl end.',
    th: 'ใต้โต๊ะ ตรงที่มันนั่งดูผมกินข้าว มีช้อนของผมตกอยู่คันหนึ่ง ด้ามถูกบีบจนเสียรูปเป็นรอยนิ้วห้านิ้วที่ยาวไม่เท่ากันสักนิ้ว ผมหยิบมันขึ้นมาโดยจับทางปลายที่ใช้ตัก',
  },
  'frame.5': {
    en: 'There is a small scratch on the frame of the kitchen door, a claw mark, about as high as my waist. I saw one like it yesterday, and yesterday\'s is still there, lower down.',
    th: 'บนวงกบประตูครัวมีรอยขีดเล็กๆ เป็นรอยเล็บ สูงประมาณเอวผม เมื่อวานผมก็เห็นรอยแบบนี้ และรอยของเมื่อวานก็ยังอยู่ ต่ำลงไปข้างล่าง',
  },
  'frame.6': {
    en: 'A new scratch on the door frame this morning, level with my chest. I get the tape measure and write the height beside it in pencil, as you would for a child: 31 inches for yesterday\'s.',
    th: 'เช้านี้มีรอยขีดใหม่บนวงกบ สูงระดับอกผม ผมไปเอาตลับเมตรมาวัดแล้วเขียนความสูงกำกับไว้ข้างๆ ด้วยดินสอ เหมือนที่คนทำกับเด็ก รอยของเมื่อวานสูง 31 นิ้ว',
  },
  'frame.7': {
    en: 'The marks go up the door frame like a ladder. The two newest have my pencil beside them: 31 inches, and this morning\'s, 47. It is not standing up to make them. That is how high its back is now.',
    th: 'รอยขีดไล่ขึ้นไปตามวงกบเหมือนขั้นบันได สองรอยล่าสุดมีตัวเลขดินสอของผมกำกับอยู่ คือ 31 นิ้ว กับรอยของเช้านี้ 47 นิ้ว มันไม่ได้ยืนขึ้นเพื่อขีด หลังของมันสูงเท่านั้นแล้วจริงๆ',
  },
  'b6.1': {
    en: 'I woke up and my own clothes were on the empty half of the bed, laid out in the shape of a man asleep on his side, which is how I sleep. My boots stood at the foot of the bed where the feet would be.',
    th: 'ผมตื่นมาแล้วเจอเสื้อผ้าของตัวเองวางอยู่บนเตียงฝั่งที่ว่าง เรียงไว้เป็นรูปคนนอนตะแคง ซึ่งเป็นท่าที่ผมนอน รองเท้าบูตของผมตั้งอยู่ปลายเตียงตรงที่เท้าควรจะอยู่',
  },
  'b6.2': {
    en: 'The knob and the lock had been taken off the bedroom door in the night and placed on my pillow, every part of them. It was crouched in the corner of the room with its limbs folded up at its sides, since they are too long now to do anything else with, and it watched me get out of bed.',
    th: 'ลูกบิดกับตัวล็อกถูกถอดออกจากประตูห้องนอนตอนกลางคืนและวางอยู่บนหมอนของผม ครบทุกชิ้น มันหมอบอยู่ที่มุมห้อง พับแขนขาไว้ข้างตัวเพราะตอนนี้มันยาวจนทำอย่างอื่นไม่ได้ และมองผมลุกจากเตียง',
  },
  'b6.3': {
    en: 'In the middle of the day I saw it go in through the hatch at the side of the porch, the place Duke would never walk past. I am going to wait until it comes out and then look in there with the light.',
    th: 'ตอนกลางวันผมเห็นมันมุดเข้าไปทางฝาช่องใต้บ้านตรงข้างระเบียง ที่ที่ดุ๊กไม่เคยยอมเดินผ่าน ผมจะรอจนมันออกมาก่อน แล้วค่อยเอาไฟส่องเข้าไปดู',
  },
  'knob.see': {
    en: 'The hole in the bedroom door where the knob was. The parts are on my pillow: six of them, set down in a row. I can put the lock back together, or I can find another way to keep the door shut.',
    th: 'รูบนประตูห้องนอนตรงที่เคยมีลูกบิด ชิ้นส่วนวางอยู่บนหมอนของผม หกชิ้น เรียงเป็นแถว ผมจะประกอบตัวล็อกกลับเข้าไปก็ได้ หรือจะหาวิธีอื่นมาทำให้ประตูปิดอยู่ก็ได้',
  },
  'knob.rough': { en: 'Wedge a chair under the door', th: 'เอาเก้าอี้ค้ำประตู' },
  'knob.rough.1': {
    en: 'I tilt the chair under the cross-rail of the door. It will hold against a push. It has hands now, and I do not think it will push.',
    th: 'ผมเอาเก้าอี้เอียงค้ำไว้ใต้คานกลางบานประตู มันต้านแรงผลักได้อยู่ แต่ตอนนี้มันมีมือแล้ว และผมไม่คิดว่ามันจะใช้วิธีผลัก',
  },
  'knob.good': { en: 'The knob is back on and the lock turns.', th: 'ลูกบิดกลับเข้าที่และตัวล็อกบิดได้' },
  'knob.patched': { en: 'A chair is wedged under the door where the lock should be.', th: 'มีเก้าอี้ค้ำประตูอยู่แทนที่ตัวล็อก' },
  'knob.name': { en: 'Bedroom door lock', th: 'ตัวล็อกประตูห้องนอน' },
  'knob.prompt': { en: 'Six parts of one lock, laid out in the wrong order. Put the picture of it back together.', th: 'ชิ้นส่วนหกชิ้นของตัวล็อกตัวเดียว วางไว้ผิดลำดับ เรียงภาพของมันกลับให้เป็นชิ้นเดียว' },
  'knob.done': {
    en: 'The last screw bites and the lock turns under my hand. From the corner it lifts one of its own hands off the floor and turns it over in the air, the way I just did.',
    th: 'สกรูตัวสุดท้ายกินเนื้อไม้และตัวล็อกก็บิดได้ใต้มือผม จากมุมห้อง มันยกมือข้างหนึ่งของตัวเองขึ้นจากพื้นแล้วบิดข้อมือกลางอากาศ แบบเดียวกับที่ผมเพิ่งทำ',
  },
  'shirt.take': {
    en: 'The shirt it laid out is one of mine, a blue work shirt. The sleeves have been stretched until they are half as long again, and the inside is covered with short brown hairs. Something has been wearing it. I roll it up and take it.',
    th: 'เสื้อที่มันเอามาเรียงไว้เป็นเสื้อของผมเอง เป็นเสื้อเชิ้ตทำงานสีน้ำเงิน แขนเสื้อถูกยืดจนยาวกว่าเดิมอีกครึ่งหนึ่ง และด้านในมีขนสั้นๆ สีน้ำตาลติดอยู่ทั่ว มีอะไรบางอย่างเอามันไปใส่ ผมม้วนเสื้อแล้วเก็บไว้',
  },
  'ward.b': {
    en: 'I open the wardrobe. Half the hangers are empty, and the clothes that are left have been hung back facing the wrong way round.',
    th: 'ผมเปิดตู้เสื้อผ้า ไม้แขวนว่างไปครึ่งหนึ่ง ส่วนเสื้อที่ยังเหลืออยู่ถูกแขวนกลับเข้าไปโดยหันผิดด้าน',
  },
  'dirt.nest.1': {
    en: 'I waited until it had come out, and then I shone the light in. The hollow in the dirt has been worn deeper and smoother than it was, and it is still warm when I reach in and put my hand on it.',
    th: 'ผมรอจนมันออกมาแล้วถึงส่องไฟเข้าไป รอยบุ๋มในดินถูกนอนทับจนลึกและเรียบกว่าเดิม และยังอุ่นอยู่ตอนผมเอื้อมมือเข้าไปแตะ',
  },
  'dirt.nest.2': {
    en: 'It is only a small nest. I work out where in the house I am, and it is directly underneath my bed.',
    th: 'มันเป็นแค่รังเล็กๆ ผมนึกดูว่าตรงนี้คือตรงไหนของบ้าน และมันอยู่ใต้เตียงผมพอดี',
  },
  'b7.1': {
    en: 'Last night I heard somebody clear his throat in a room I was not in, and it was my own cough. This morning the answering machine is blinking with a new message, though the line was only mended two days ago and nobody has this number.',
    th: 'เมื่อคืนผมได้ยินเสียงคนกระแอมดังมาจากห้องที่ผมไม่ได้อยู่ และมันเป็นเสียงกระแอมของผมเอง เช้านี้เครื่องตอบรับกะพริบไฟว่ามีข้อความใหม่ ทั้งที่สายเพิ่งถูกซ่อมเมื่อสองวันก่อนและไม่มีใครรู้เบอร์นี้',
  },
  'b7.2': {
    en: 'It still goes on all fours. But the face that turned to look at me from under the kitchen table is not a dog\'s face any more. It is a man\'s face, too long and too pale, and it tilts its head the way I do when I am puzzled.',
    th: 'มันยังคลานสี่ขาอยู่ แต่หน้าที่หันมามองผมจากใต้โต๊ะครัวไม่ใช่หน้าหมาอีกแล้ว มันเป็นหน้าคน ที่ยาวเกินไปและซีดเกินไป และมันเอียงคอแบบเดียวกับที่ผมเอียงเวลาสงสัยอะไร',
  },
  'b7.3': {
    en: 'I am going to put a lock on that hatch tonight, knowing perfectly well it is in the house with me and not under it. And when I turned round just now my truck keys were lying on the porch boards, three rooms from where I hid them.',
    th: 'คืนนี้ผมจะไปใส่กุญแจที่ฝาช่องใต้บ้าน ทั้งที่รู้ดีว่ามันอยู่ในบ้านกับผม ไม่ได้อยู่ใต้บ้าน และเมื่อกี้พอผมหันกลับมา กุญแจรถของผมก็วางอยู่บนพื้นระเบียง ห่างจากที่ผมซ่อนไว้มาสามห้อง',
  },
  'hatch.see': {
    en: 'The hatch. The only padlock I have is the one that came with the house, hanging open on its hasp, and nobody told me its number. Somebody scratched four figures on the underside of the lid, and only the first and the last can still be read: a 3 and a 7.',
    th: 'ฝาช่องใต้บ้าน แม่กุญแจตัวเดียวที่ผมมีคือตัวที่ติดมากับบ้าน แขวนอ้าอยู่ที่สายยู และไม่มีใครบอกรหัสผม ใต้ฝามีคนขูดตัวเลขไว้สี่ตัว แต่เหลือที่ยังอ่านออกแค่ตัวแรกกับตัวสุดท้าย คือ 3 กับ 7',
  },
  'hatch.rough': { en: 'Pile bricks on the lid', th: 'เอาอิฐทับฝาไว้' },
  'hatch.rough.1': {
    en: 'I stack loose bricks on the lid until I run out of bricks. It would take a man about a minute to move them.',
    th: 'ผมเอาอิฐก้อนที่วางทิ้งอยู่มาเรียงทับบนฝาจนอิฐหมด ถ้าเป็นคน ใช้เวลาราวนาทีเดียวก็ยกออกได้หมด',
  },
  'hatch.good': { en: 'The hatch is shut and the padlock is closed through the hasp.', th: 'ฝาปิดสนิทและแม่กุญแจคล้องล็อกอยู่ที่สายยู' },
  'hatch.patched': { en: 'A heap of bricks sits on the hatch.', th: 'มีกองอิฐทับอยู่บนฝา' },
  'hatch.name': { en: 'Padlock on the hatch', th: 'แม่กุญแจที่ฝาช่องใต้บ้าน' },
  'hatch.prompt': {
    en: 'Four numbers. The first is 3 and the last is 7. I have seen those two somewhere else in this house, with two more between them.',
    th: 'รหัสสี่หลัก ตัวแรกคือ 3 และตัวสุดท้ายคือ 7 ผมเคยเห็นสองตัวนี้ที่อื่นในบ้าน โดยมีอีกสองตัวอยู่ตรงกลาง',
  },
  'hatch.done': {
    en: 'The padlock snaps shut. Whoever set that number was measuring the same thing I have been measuring, on the same door frame, and I would rather not think about how that turned out for him.',
    th: 'แม่กุญแจล็อกดังแก๊ก คนที่ตั้งรหัสนี้เคยวัดสิ่งเดียวกับที่ผมวัดอยู่ บนวงกบบานเดียวกัน และผมไม่อยากคิดต่อว่าเรื่องของเขาจบลงยังไง',
  },
  'phone.tape': {
    en: 'I play the message. It is a man clearing his throat, again and again, and each time it sounds a little more like me. I take the little cassette out of the machine and put it in my shirt pocket.',
    th: 'ผมกดฟังข้อความ เป็นเสียงผู้ชายกระแอม ซ้ำแล้วซ้ำอีก และแต่ละครั้งก็เหมือนเสียงผมมากขึ้นอีกนิด ผมเอาเทปตลับเล็กออกจากเครื่องแล้วใส่ไว้ในกระเป๋าเสื้อ',
  },
  'last.b.1': {
    en: 'I pick the truck keys up off the porch and understand that it put them there for me to find. It wants to see where a man keeps his keys, and how he holds them.',
    th: 'ผมเก็บกุญแจรถขึ้นมาจากพื้นระเบียงและเข้าใจว่ามันเอามาวางไว้ให้ผมเจอ มันอยากเห็นว่าคนเราเก็บกุญแจไว้ตรงไหน และถือมันยังไง',
  },
  'last.b.2': {
    en: 'It is in the kitchen doorway on all fours, with its back as high as my shoulder. It clears its throat, and this time it gets my cough exactly.',
    th: 'มันอยู่ที่ช่องประตูครัว ยืนสี่ขา หลังสูงเท่าไหล่ผม มันกระแอมขึ้นมา และคราวนี้เสียงนั้นเป็นเสียงกระแอมของผมไม่ผิดเลย',
  },
  'last.b.3': {
    en: 'I get to the bedroom and shut the door, and I put the camcorder on the bed pointing at it, because I promised my sister a tape.',
    th: 'ผมไปถึงห้องนอนและปิดประตู แล้ววางกล้องวิดีโอไว้บนเตียงให้หันไปทางประตู เพราะผมสัญญากับพี่สาวไว้ว่าจะส่งเทปไปให้',
  },

  // ---- items ----
  'item.camcorder': { en: 'Camcorder', th: 'กล้องวิดีโอ' },
  'item.camcorder.d': {
    en: 'A tape camcorder with a small lamp on top. Everything on the tape, I shot for my sister.',
    th: 'กล้องวิดีโอแบบใช้ม้วนเทป มีไฟดวงเล็กอยู่ข้างบน ทุกอย่างในเทปผมถ่ายไว้ให้พี่สาวดู',
  },
  'item.bulb': { en: 'Light bulb', th: 'หลอดไฟ' },
  'item.bulb.d': { en: 'The last bulb in the pack. For the porch light.', th: 'หลอดสุดท้ายในกล่อง เอาไว้เปลี่ยนที่ไฟระเบียง' },
  'item.screws': { en: 'Screws', th: 'สกรู' },
  'item.screws.d': { en: 'A handful of mixed screws for the back door latch.', th: 'สกรูปนกันกำหนึ่ง สำหรับกลอนประตูหลังบ้าน' },
  'item.fur': { en: 'Duke\'s brush', th: 'แปรงของดุ๊ก' },
  'item.fur.d': {
    en: 'The brush, full of his fur from before we moved: soft, with a pale undercoat. It is the only thing I have that came off the real dog.',
    th: 'แปรงที่มีขนของมันติดอยู่เต็มตั้งแต่ก่อนย้ายบ้าน ขนนุ่มและมีขนชั้นในสีอ่อน นี่เป็นของอย่างเดียวที่ผมมีซึ่งมาจากหมาตัวจริง',
  },
  'item.leash': { en: 'Leash', th: 'สายจูง' },
  'item.leash.d': {
    en: 'Found in the yard between the barn and the hatch. The clip was undone, not broken.',
    th: 'เจอในสนามระหว่างโรงนากับฝาช่องใต้บ้าน ตะขอถูกปลดออก ไม่ได้หัก',
  },
  'item.fur2': { en: 'Fur from the dog bed', th: 'ขนจากที่นอนหมา' },
  'item.fur2.d': {
    en: 'From the morning it came back. The right colour, every hair the same length and as stiff as a bristle. Held against the brush, it is not the same animal.',
    th: 'เก็บได้ในเช้าที่มันกลับมา สีถูกต้อง แต่ทุกเส้นยาวเท่ากันและแข็งเหมือนขนแปรง พอวางเทียบกับขนในแปรงแล้วไม่ใช่สัตว์ตัวเดียวกัน',
  },
  'item.claw': { en: 'Claw', th: 'เล็บ' },
  'item.claw.d': {
    en: 'From the back door screen. As long as my little finger, with a second claw growing out of its root.',
    th: 'ได้มาจากมุ้งลวดประตูหลังบ้าน ยาวเท่านิ้วก้อยผม และมีเล็บอีกอันงอกซ้อนออกมาจากโคน',
  },
  'item.board': { en: 'Bitten board', th: 'ไม้ที่ถูกกัด' },
  'item.board.d': { en: 'A piece of the dog house. The tooth marks run in two rows, one inside the other.', th: 'เศษไม้จากบ้านหมา รอยฟันเรียงเป็นสองแถว ซ้อนกันอยู่' },
  'item.bowl': { en: 'Food bowl', th: 'ชามข้าว' },
  'item.bowl.d': { en: 'Steel, folded by one bite wider than a dog\'s mouth. His name is nearly licked off.', th: 'ชามสเตนเลสที่พับเพราะถูกงับทีเดียว รอยกว้างกว่าปากหมา ชื่อของมันถูกเลียจนเกือบลบ' },
  'item.spoon': { en: 'Spoon', th: 'ช้อน' },
  'item.spoon.d': { en: 'The handle is squeezed out of shape by five fingers of five different lengths.', th: 'ด้ามถูกบีบจนเสียรูป เป็นรอยนิ้วห้านิ้วที่ยาวไม่เท่ากัน' },
  'item.shirt': { en: 'Work shirt', th: 'เสื้อเชิ้ต' },
  'item.shirt.d': { en: 'Mine. The sleeves are stretched half as long again, and the inside is covered with short brown hair.', th: 'เสื้อของผมเอง แขนถูกยืดจนยาวกว่าเดิมอีกครึ่ง และด้านในมีขนสั้นสีน้ำตาลติดอยู่ทั่ว' },
  'item.tape': { en: 'Answering machine tape', th: 'เทปเครื่องตอบรับ' },
  'item.tape.d': { en: 'A man clearing his throat, over and over, a little more like me each time.', th: 'เสียงผู้ชายกระแอมซ้ำไปซ้ำมา แต่ละครั้งเหมือนผมขึ้นอีกนิด' },

  // ---- what he mutters on the recording (spoken in English on the tape) ----
  'sub.d1': { en: 'That\'s Duke. Say hi, buddy. See, I told you he\'d love it out here.', th: 'นั่นดุ๊ก ทักทายหน่อยสิเพื่อน เห็นไหม ผมบอกแล้วว่ามันต้องชอบที่นี่' },
  'sub.a4': { en: 'He came back this morning. He\'s fine. He\'s fine. Look at him... why won\'t he blink.', th: 'มันกลับมาเมื่อเช้า มันไม่เป็นไร มันไม่เป็นไร ดูมันสิ... ทำไมมันไม่กะพริบตาเลย' },
  'sub.a5': { en: 'It\'s been sitting by the door since noon. Its neck. That\'s not... no. Duke doesn\'t look like that.', th: 'มันนั่งอยู่ที่ประตูตั้งแต่เที่ยง คอมัน นั่นมันไม่ใช่... ไม่ ดุ๊กไม่ได้หน้าตาแบบนั้น' },
  'sub.a6': { en: 'Don\'t look at me like that. Good boy. Good boy. Please. I\'m trying, okay? I\'m trying.', th: 'อย่ามองผมแบบนั้น เด็กดี เด็กดีนะ ขอร้อง ผมพยายามอยู่ โอเคไหม ผมพยายามอยู่' },
  'sub.a7': { en: 'It\'s not Duke. Oh God, it\'s not Duke. Sis, if you get this tape...', th: 'มันไม่ใช่ดุ๊ก พระเจ้า มันไม่ใช่ดุ๊ก พี่ ถ้าพี่ได้เทปม้วนนี้...' },
  'sub.b4': { en: 'He came back this morning. He keeps watching my hands. He doesn\'t want the leash. He just watches my hands.', th: 'มันกลับมาเมื่อเช้า มันเอาแต่มองมือผม มันไม่เอาสายจูง มันมองแต่มือผม' },
  'sub.b5': { en: 'Those aren\'t paws. Tell me those aren\'t... look at its feet. It picked up my spoon.', th: 'นั่นไม่ใช่อุ้งเท้า บอกผมทีว่าไม่ใช่... ดูเท้ามันสิ มันหยิบช้อนของผมขึ้นมา' },
  'sub.b6': { en: 'It\'s doing what I did yesterday. Everything I did yesterday. It measured itself on the door.', th: 'มันทำสิ่งที่ผมทำเมื่อวาน ทุกอย่างที่ผมทำเมื่อวาน มันวัดตัวเองกับประตู' },
  'sub.b7': { en: 'It\'s got a face. That\'s my... no. No, stay there. Stay there.', th: 'มันมีหน้า นั่นมันหน้าของ... ไม่ ไม่ อยู่ตรงนั้น อยู่ตรงนั้นนะ' },

  // ---- endings: who played the tape ----
  'end.a.good': { en: 'The Barn', th: 'โรงนา' },
  'end.a.good.1': {
    en: 'The tape was played by a sheriff\'s deputy, sitting in his patrol car in the yard. Jonathan\'s sister had reported that her brother had not answered the telephone in two weeks. The deputy found him in the bedroom and the camcorder on the kitchen floor.',
    th: 'คนที่เปิดเทปม้วนนี้คือผู้ช่วยนายอำเภอ เขานั่งดูในรถสายตรวจที่จอดอยู่ในสนาม พี่สาวของโจนาธานแจ้งมาว่าน้องชายไม่รับโทรศัพท์มาสองอาทิตย์แล้ว เขาพบโจนาธานในห้องนอน และพบกล้องวิดีโออยู่บนพื้นครัว',
  },
  'end.a.good.2': {
    en: 'He also found six things laid out in a row on the kitchen table, each with a slip of paper under it in the same handwriting saying what it was and where it came from. Having watched the tape and read the slips, he walked out to the barn. The bolt was still across the door, and something was walking up and down on the other side of it.',
    th: 'เขายังพบของหกชิ้นวางเรียงเป็นแถวอยู่บนโต๊ะครัว แต่ละชิ้นมีกระดาษแผ่นเล็กรองอยู่ เขียนด้วยลายมือเดียวกันว่ามันคืออะไรและได้มาจากไหน พอดูเทปและอ่านกระดาษครบแล้วเขาก็เดินไปที่โรงนา กลอนยังขวางประตูอยู่ และมีอะไรบางอย่างเดินไปเดินมาอยู่อีกฝั่ง',
  },
  'end.a.good.3': {
    en: 'The county fenced that land and never put it up for sale again. People who drive past at six in the evening still hear barking from the barn: three barks, a pause, three more, the same every day, like a dog waiting for somebody to take it for its walk.',
    th: 'ทางเขตล้อมรั้วที่ดินผืนนั้นและไม่เคยประกาศขายอีก คนที่ขับรถผ่านตอนหกโมงเย็นยังได้ยินเสียงเห่าดังมาจากโรงนา เห่าสามครั้ง เว้น แล้วเห่าอีกสามครั้ง เหมือนกันทุกวัน เหมือนหมาที่รอให้ใครพาออกไปเดิน',
  },
  'end.a.normal': { en: 'Open Door', th: 'ประตูเปิด' },
  'end.a.normal.1': {
    en: 'The tape was played by the neighbour from four miles on. He came by because the porch light had been burning day and night for the best part of a week. He found Jonathan in the bedroom, and he took the camcorder home with him because he wanted to know what had happened.',
    th: 'คนที่เปิดเทปม้วนนี้คือเพื่อนบ้านที่อยู่ห่างไปสี่ไมล์ แกแวะมาเพราะเห็นไฟระเบียงเปิดค้างทั้งวันทั้งคืนมาเกือบอาทิตย์ แกพบโจนาธานในห้องนอน และเอากล้องวิดีโอกลับไปเปิดดูที่บ้านเพราะอยากรู้ว่าเกิดอะไรขึ้น',
  },
  'end.a.normal.2': {
    en: 'He watched it twice and still did not understand all of it, because there was too little in that house to say what the thing was, and too much of the house had been left half mended.',
    th: 'แกดูสองรอบแล้วก็ยังเข้าใจไม่หมด เพราะในบ้านหลังนั้นมีของที่จะบอกได้ว่ามันคืออะไรอยู่น้อยเกินไป และตัวบ้านก็ถูกซ่อมค้างไว้ครึ่งๆ กลางๆ มากเกินไป',
  },
  'end.a.normal.3': {
    en: 'When he went back with the police the barn door stood wide open. The leash lay across the front doorstep, and wet prints in the dew led away towards the road, more than four of them to every stride. The police followed them as far as the blacktop, and there they ended.',
    th: 'พอแกกลับไปที่นั่นอีกครั้งพร้อมตำรวจ ประตูโรงนาก็เปิดอ้าอยู่ สายจูงวางพาดอยู่บนธรณีประตูหน้าบ้าน และมีรอยเท้าเปียกน้ำค้างเดินออกไปทางถนน ก้าวหนึ่งมีรอยเท้ามากกว่าสี่รอย ตำรวจตามรอยไปได้ถึงถนนลาดยาง แล้วรอยก็หมดอยู่แค่นั้น',
  },
  'end.a.bad': { en: 'Stray', th: 'หมาจรจัด' },
  'end.a.bad.1': {
    en: 'The tape was played by a family in town. The father bought the camcorder at the estate sale of a farmhouse whose owner had died with nobody able to say of what, and only later noticed there was a tape still in it.',
    th: 'คนที่เปิดเทปม้วนนี้คือครอบครัวหนึ่งในเมือง พ่อของบ้านซื้อกล้องวิดีโอมาจากงานขายทอดตลาดของในบ้านไร่ ซึ่งเจ้าของตายไปโดยไม่มีใครบอกได้ว่าเพราะอะไร และเพิ่งมาเห็นทีหลังว่ามีเทปค้างอยู่ในเครื่อง',
  },
  'end.a.bad.2': {
    en: 'They all watched it together after supper, and they laughed at the beginning because the dog in it was so sweet. The younger daughter was the first to go quiet.',
    th: 'ทั้งบ้านนั่งดูด้วยกันหลังมื้อเย็น และหัวเราะกันตอนต้นม้วนเพราะหมาในเทปน่ารักดี ลูกสาวคนเล็กเป็นคนแรกที่เงียบไป',
  },
  'end.a.bad.3': {
    en: 'She turned to look at the dog her father had picked up at the side of the road three days before. It was sitting behind the sofa, far too clean for a stray, wagging its tail from the root so hard that its hips swung. When it saw her looking, it turned around seven times and lay down.',
    th: 'เธอหันไปมองหมาที่พ่อเก็บมาจากข้างทางเมื่อสามวันก่อน มันนั่งอยู่หลังโซฟา สะอาดเกินไปมากสำหรับหมาจรจัด และกำลังแกว่งหางมาจากโคนแรงจนสะโพกส่าย พอเห็นว่าเธอมอง มันก็หมุนตัวเจ็ดรอบแล้วล้มลงนอน',
  },
  'end.b.good': { en: 'Under the House', th: 'ใต้บ้าน' },
  'end.b.good.1': {
    en: 'The tape was played by a sheriff\'s deputy, sitting in his patrol car in the yard. Jonathan\'s sister had reported that her brother had not answered the telephone in two weeks. The deputy found him in the bedroom and the camcorder on the kitchen floor.',
    th: 'คนที่เปิดเทปม้วนนี้คือผู้ช่วยนายอำเภอ เขานั่งดูในรถสายตรวจที่จอดอยู่ในสนาม พี่สาวของโจนาธานแจ้งมาว่าน้องชายไม่รับโทรศัพท์มาสองอาทิตย์แล้ว เขาพบโจนาธานในห้องนอน และพบกล้องวิดีโออยู่บนพื้นครัว',
  },
  'end.b.good.2': {
    en: 'He also found six things laid out in a row on the kitchen table, each with a slip of paper under it saying what it was. The last slip had nothing on it but a line of writing: the truck keys are in the septic tank, do not fetch them out.',
    th: 'เขายังพบของหกชิ้นวางเรียงเป็นแถวอยู่บนโต๊ะครัว แต่ละชิ้นมีกระดาษแผ่นเล็กรองอยู่ เขียนบอกว่ามันคืออะไร ส่วนกระดาษแผ่นสุดท้ายไม่มีของวางอยู่ มีแต่ข้อความบรรทัดเดียวว่ากุญแจรถอยู่ในบ่อเกรอะ อย่าไปเอาขึ้นมา',
  },
  'end.b.good.3': {
    en: 'He walked round to the hatch. The padlock was shut, and a man\'s voice came up from under it, saying, open this, will you, I got out. It was the voice that mutters all through the tape, and it said those words again with exactly the same tone every time. The county poured concrete over the hatch and fenced the land, and nobody has lived in that house since.',
    th: 'เขาเดินอ้อมไปที่ฝาช่องใต้บ้าน แม่กุญแจล็อกอยู่ และมีเสียงผู้ชายดังขึ้นมาจากข้างใต้ว่าเปิดให้หน่อย ผมออกมาได้แล้ว เป็นเสียงเดียวกับที่บ่นอยู่ตลอดทั้งเทป และมันพูดประโยคนั้นซ้ำด้วยน้ำเสียงเดิมเป๊ะทุกครั้ง ทางเขตเทปูนทับฝานั้นและล้อมรั้วที่ดินไว้ ตั้งแต่นั้นก็ไม่มีใครเข้าไปอยู่บ้านหลังนั้นอีก',
  },
  'end.b.normal': { en: 'The Truck', th: 'รถกระบะ' },
  'end.b.normal.1': {
    en: 'The tape was played by the neighbour from four miles on. He came by because the porch light had been burning for days. He found Jonathan in the bedroom, and he noticed that Jonathan\'s truck was not in the yard.',
    th: 'คนที่เปิดเทปม้วนนี้คือเพื่อนบ้านที่อยู่ห่างไปสี่ไมล์ แกแวะมาเพราะเห็นไฟระเบียงเปิดค้างอยู่หลายวัน แกพบโจนาธานในห้องนอน และสังเกตว่ารถกระบะของโจนาธานไม่ได้จอดอยู่ในสนาม',
  },
  'end.b.normal.2': {
    en: 'He took the camcorder home and watched the tape, and he did not understand all of it, because there was too little in that house to say what the thing was.',
    th: 'แกเอากล้องวิดีโอกลับไปเปิดดูที่บ้าน และก็เข้าใจไม่หมด เพราะในบ้านหลังนั้นมีของที่จะบอกได้ว่ามันคืออะไรอยู่น้อยเกินไป',
  },
  'end.b.normal.3': {
    en: 'Three weeks later the police found the truck left at a bus station two hundred miles away. The driver\'s seat was pushed back as far as the rail goes, and the marks on the wheel were set wider apart than a man\'s hands. All the ticket clerk could remember was a man who stood reading the timetable for a very long while that night, with his head on one side the whole time.',
    th: 'สามอาทิตย์ต่อมาตำรวจพบรถกระบะคันนั้นจอดทิ้งอยู่ที่สถานีรถทัวร์ซึ่งห่างออกไปสองร้อยไมล์ เบาะคนขับถูกเลื่อนถอยไปจนสุดราง และรอยจับบนพวงมาลัยก็ห่างกันเกินกว่ามือคน พนักงานขายตั๋วจำได้แค่ว่าคืนนั้นมีผู้ชายคนหนึ่งมายืนอ่านตารางเดินรถอยู่นานมาก และเอียงคออยู่ตลอดเวลา',
  },
  'end.b.bad': { en: 'Dear Sis', th: 'ถึงพี่' },
  'end.b.bad.1': {
    en: 'The tape was played by Jonathan\'s sister. She did not fetch it from the farm. Her brother brought it himself, when he drove into town to visit her without calling first.',
    th: 'คนที่เปิดเทปม้วนนี้คือพี่สาวของโจนาธานเอง เธอไม่ได้ไปเอามันมาจากไร่ น้องชายเป็นคนถือมาให้ ตอนที่เขาขับรถเข้าเมืองมาเยี่ยมเธอโดยไม่ได้โทรบอกก่อน',
  },
  'end.b.bad.2': {
    en: 'He said he had filmed life on the farm for her as he promised, and he sat down next to her on the sofa, holding his back a little too straight.',
    th: 'เขาบอกว่าถ่ายชีวิตที่ไร่มาให้ดูตามที่สัญญาไว้ แล้วก็นั่งลงข้างเธอบนโซฟา หลังตรงเกินไปนิดหนึ่ง',
  },
  'end.b.bad.3': {
    en: 'Halfway through she turned and asked whether Duke had not come along. He smiled and said Duke was not around any more, and the smile stayed on his face a long time after he had finished speaking. On the television Jonathan\'s voice was shaking as it said the thing was watching his hands, and the man beside her was looking at hers, on the remote.',
    th: 'ดูไปได้ครึ่งม้วนเธอก็หันไปถามว่าดุ๊กไม่ได้มาด้วยเหรอ เขายิ้มและบอกว่าดุ๊กไม่อยู่แล้ว และรอยยิ้มนั้นก็ค้างอยู่บนหน้าเขานานหลังจากพูดจบ ในจอทีวีเสียงของโจนาธานกำลังสั่นและบอกว่ามันกำลังดูมือเขา ส่วนคนที่นั่งอยู่ข้างเธอก็กำลังมองมือเธอที่ถือรีโมตอยู่เหมือนกัน',
  },
  'end.over': { en: 'Tape Ends', th: 'เทปขาด' },
  'end.over.1': {
    en: 'Something walks past the lens once, too close to see what it is. The tape runs on a little longer and then simply stops, in the middle of a day.',
    th: 'มีอะไรบางอย่างเดินผ่านหน้าเลนส์ไปครั้งหนึ่ง ใกล้เกินกว่าจะเห็นว่าเป็นอะไร เทปเดินต่อไปอีกครู่หนึ่งแล้วก็หยุดไปเฉยๆ กลางวัน',
  },
  'end.over.2': {
    en: 'Nobody ever played this one. It is still in the camcorder, on the floor of that house.',
    th: 'ไม่เคยมีใครเปิดเทปม้วนนี้ดู มันยังอยู่ในกล้อง บนพื้นบ้านหลังนั้น',
  },
};
