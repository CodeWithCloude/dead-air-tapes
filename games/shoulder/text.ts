// Tape 08 text. Thai is written first; English sits beside it in the same row. The plan is in CLAUDE.md.
import type { TextTable } from '../../src/engine/types';

export const text: TextTable = {
  title: { th: 'ไหล่ทาง', en: 'Shoulder' },
  tagline: { th: 'เขาบอกว่าเดี๋ยววนกลับมารับ', en: 'He said he would come back around.' },
  synopsis: {
    th: 'ตุลาคม 1994 รถของคุณดับอยู่บนไหล่ทางของทางหลวงเคาน์ตี้หมายเลข 9 กลางเขาในเวสต์เวอร์จิเนีย ตอนที่แดดยังเหลืออีกราวชั่วโมง คนขับกระบะที่ผ่านมาบอกว่าของเต็มรถ ขอเอาไปลงก่อนแล้วจะวนกลับมารับ ระหว่างรอก็ไม่มีอะไรให้ทำนอกจากเดินดูรอบๆ',
    en: 'October 1994. Your car has died on the shoulder of County Route 9, up in the mountains of West Virginia, with about an hour of daylight left. A man in a passing pickup says his truck is full, he will drop the load and come back around for you. Until then there is nothing to do but look around.',
  },
  notes: { th: 'ร่างกายและใบหน้าผิดรูป ความมืด เสียงดังกะทันหัน คนหาย', en: 'Distorted bodies and faces, darkness, sudden loud sounds, missing people.' },
  retry: { th: 'ย้อนกลับไปก่อนหน้านั้น', en: 'Back to just before' },

  'who.wade': { th: 'เวด', en: 'Wade' },
  'who.voice': { th: 'เสียงของเวด', en: "Wade's voice" },

  'scene.shoulder': { th: 'ไหล่ทาง', en: 'The shoulder' },
  'scene.car': { th: 'ในรถ', en: 'Inside the car' },
  'scene.bend': { th: 'โค้งเหนือขึ้นไป', en: 'The bend above' },
  'scene.overlook': { th: 'จุดชมวิว', en: 'The overlook' },
  'scene.trail': { th: 'ทางเดินป่า', en: 'The trail' },
  'scene.shelter': { th: 'เพิงหิน', en: 'The rock shelter' },

  'night.1': { th: 'เย็น', en: 'Evening' },
  'night.2': { th: 'หัวค่ำ', en: 'Dusk' },
  'night.3': { th: 'มืด', en: 'Dark' },
  'night.4': { th: 'ดึก', en: 'Late' },

  'hs.hood': { th: 'ฝากระโปรงรถ', en: 'Under the hood' },
  'hs.door': { th: 'เข้าไปนั่งในรถ', en: 'Get in the car' },
  'hs.rail': { th: 'ราวกั้นกับหุบเขา', en: 'The guardrail and the valley' },
  'hs.road': { th: 'ยืนรอริมถนน', en: 'Wait by the road' },
  'hs.uphill': { th: 'ถนนขึ้นเขา', en: 'The road uphill' },
  'hs.radio': { th: 'วิทยุ', en: 'The radio' },
  'hs.sticker': { th: 'สติกเกอร์บนแผงหน้าปัด', en: 'The sticker on the dash' },
  'hs.glovebox': { th: 'ช่องเก็บของ', en: 'The glovebox' },
  'hs.mirror': { th: 'กระจกมองหลัง', en: 'The rear-view mirror' },
  'hs.out': { th: 'ออกจากรถ', en: 'Get out' },
  'hs.post': { th: 'หลักไมล์', en: 'The mile post' },
  'hs.deer': { th: 'กลางถนน', en: 'The middle of the road' },
  'hs.below': { th: 'ช่องระหว่างต้นไม้', en: 'The gap in the trees' },
  'hs.down': { th: 'เดินกลับลงไปที่รถ', en: 'Walk back down to the car' },
  'hs.up': { th: 'เดินขึ้นไปอีก', en: 'Walk further up' },
  'hs.wagon': { th: 'รถที่จอดทิ้งไว้', en: 'The abandoned wagon' },
  'hs.board': { th: 'กระดานประกาศ', en: 'The notice board' },
  'hs.box': { th: 'กล่องสมุดลงชื่อ', en: 'The register box' },
  'hs.trailsign': { th: 'ป้ายทางเดินป่า', en: 'The trail sign' },
  'hs.trail': { th: 'ปากทางเดินป่า', en: 'The mouth of the trail' },
  'hs.back': { th: 'เดินกลับ', en: 'Go back' },
  'hs.bark': { th: 'ต้นไม้ที่เปลือกหลุด', en: 'The stripped tree' },
  'hs.boot': { th: 'รองเท้าบนทาง', en: 'The boot on the path' },
  'hs.on': { th: 'เดินต่อเข้าไป', en: 'Walk on' },
  'hs.phone': { th: 'ตู้โทรศัพท์ฉุกเฉิน', en: 'The emergency phone' },
  'hs.wall': { th: 'ผนังหิน', en: 'The rock wall' },
  'hs.pile': { th: 'กองของบนพื้น', en: 'The heap on the floor' },
  'hs.leave': { th: 'เดินกลับออกไป', en: 'Head back out' },

  // ---- evening ----
  'i.1': {
    th: 'เครื่องสะดุดสองครั้งตรงทางชันก่อนถึงโค้ง แล้วก็เงียบไปเฉยๆ ผมปล่อยให้รถไหลเข้าไหล่ทางได้พอดีก่อนที่มันจะหยุดสนิท มีไอน้ำบางๆ ลอยขึ้นมาจากขอบฝากระโปรง',
    en: 'The engine caught twice on the grade before the bend and then simply went quiet. I let the car roll onto the shoulder just before it stopped for good, and a thin steam came up along the edge of the hood.',
  },
  'i.2': {
    th: 'ป้ายสุดท้ายที่ผ่านมาบอกว่าฮาร์โลว์อยู่ข้างหน้าอีกสิบสี่ไมล์ ส่วนปั๊มสุดท้ายอยู่ข้างหลังไกลกว่านั้นอีก ผมนั่งจับพวงมาลัยอยู่พักหนึ่งเหมือนคนที่ยังไม่ยอมรับว่ารถตัวเองดับไปแล้ว',
    en: 'The last sign had said Harlow was fourteen miles on, and the last gas station was further than that behind me. I sat holding the wheel for a while, like a man who has not yet agreed that his car is dead.',
  },
  'i.3': {
    th: 'แดดยังส่องเฉียงผ่านยอดไม้ลงมาเป็นสีส้มอุ่นๆ นกยังร้อง ลมพัดใบไม้แห้งข้ามถนนไปทีละใบสองใบ ดูจากแสงแล้วน่าจะเหลือเวลาอีกราวชั่วโมงก่อนมืด ซึ่งก็น่าจะพอให้มีรถผ่านมาสักคัน',
    en: 'The sun still came slanting through the treetops, warm and orange. Birds were going, and the wind walked a dry leaf or two across the road. By the light I had about an hour before dark, which ought to be enough for one car to come by.',
  },
  'i.4': {
    th: 'ผมลงจากรถ เปิดฝากระโปรงค้างไว้ให้คนที่ขับผ่านรู้ว่าเกิดอะไรขึ้น แล้วยืนมองไปรอบๆ ว่ามีอะไรที่พอจะทำเองได้บ้าง',
    en: 'I got out, propped the hood so anyone passing would know what had happened, and stood looking around for something I could do about it myself.',
  },
  'sh.hood.1': {
    th: 'ผมไม่ใช่ช่าง แต่กลิ่นไหม้จางๆ มาจากแถวกล่องฟิวส์ และในช่องเก็บของหน้ารถน่าจะยังมีคู่มือที่เจ้าของคนก่อนทิ้งไว้ให้ ซึ่งบอกลำดับการเปลี่ยนฟิวส์สตาร์ตเอาไว้',
    en: 'I am no mechanic, but the faint burnt smell came from around the fuse box, and the glovebox should still have the manual the last owner left me, which gives the order for changing the starter fuse.',
  },
  'sh.hood.done': {
    th: 'ฟิวส์ตัวใหม่อยู่ในช่องของมันเรียบร้อย เครื่องหมุนได้ครั้งเดียวแล้วก็ไม่ยอมหมุนอีก จะเปลี่ยนอีกกี่ตัวก็คงเท่าเดิม',
    en: 'The new fuse sits in its slot. The engine turned over once and has refused ever since, and another fuse would not change that.',
  },
  'sh.rail.1': {
    th: 'พ้นราวกั้นออกไปเป็นหุบเขาที่ป่าเปลี่ยนสีไปแล้วครึ่งหนึ่ง แดดเย็นทาบอยู่บนสันเขาฝั่งตรงข้าม มองแล้วก็เกือบจะลืมไปว่าตัวเองติดอยู่ที่นี่',
    en: 'Past the guardrail the valley falls away, half the woods already turned. The evening sun lies along the ridge across from me, and looking at it I almost forget I am stuck here.',
  },
  'sh.rail.2': {
    th: 'หมอกเริ่มขึ้นมาจากก้นหุบเขา สันเขาฝั่งโน้นเหลือเป็นเงาสีเดียว นกเงียบไปตั้งแต่เมื่อไรผมก็ไม่ทันสังเกต',
    en: 'Fog has started up from the bottom of the valley and the far ridge is down to one flat colour. The birds have stopped, and I did not notice when.',
  },
  'sh.rail.3': {
    th: 'ไฟฉายส่องไปได้แค่ถึงราวกั้น ถัดจากนั้นแสงตกลงไปในที่ว่างแล้วไม่กลับขึ้นมาอีก',
    en: 'The flashlight reaches the guardrail. Past that the beam falls into open air and does not come back.',
  },
  'sh.road.2': {
    th: 'ผมยืนฟังอยู่ริมถนนจนหูอื้อ ไม่มีเสียงเครื่องยนต์จากทางไหนเลย ทั้งทางขึ้นและทางลง',
    en: 'I stand at the edge of the road and listen until my ears ring. No engine, from either way, up or down.',
  },
  'sh.up.1': {
    th: 'ถนนโค้งหายขึ้นไปในดงไม้ทางขวา ฮาร์โลว์อยู่ทางนั้น ถ้าต้องเดินจริงๆ ก็คงถึงหลังเที่ยงคืน ผมว่ารอให้มีรถผ่านมาก่อนดีกว่า',
    en: 'The road bends away up into the trees on the right. Harlow is that way, and on foot I would be there some time after midnight. Better to wait for a car first.',
  },
  'sh.up.2': {
    th: 'ยืนรออยู่เฉยๆ ก็มีแต่จะหนาวขึ้น ผมเลยเดินขึ้นไปตามไหล่ทาง เผื่อว่าพ้นโค้งไปจะเห็นไฟบ้านใครหรือได้ยินเสียงรถของเขา',
    en: 'Standing still was only getting colder, so I walked up along the shoulder. Past the bend there might be the lights of a house, or the sound of his truck.',
  },
  'sh.up.4': {
    th: 'ผมไม่อยากเดินขึ้นไปทางนั้นอีกแล้ว คืนนี้ผมจะอยู่ตรงที่รถอยู่',
    en: 'I do not want to walk up that way again. Tonight I stay where the car is.',
  },
  'car.radio.1': {
    th: 'วิทยุยังมีไฟ แต่หมุนไปทางไหนก็มีแต่เสียงซ่า เข็มหน้าปัดเลื่อนผ่านเพลงคันทรีเพลงหนึ่งไปแวบเดียวแล้วก็หลุด ต้องตั้งเลขคลื่นให้ตรงถึงจะจับได้',
    en: 'The radio still lights up, but it is static wherever I turn it. The needle slides past a moment of country music and loses it. It needs the exact number to hold a station.',
  },
  'car.radio.done': {
    th: 'เสียงซ่ากลบสถานีไปหมดแล้ว เหลือแต่เสียงผู้ชายคนเดิมแทรกมาเป็นคำๆ ฟังไม่ได้ความ',
    en: 'Static has taken the station. The same man comes through a word at a time, and the words do not add up to anything.',
  },
  'car.sticker': {
    th: 'สติกเกอร์ซีดๆ ที่เจ้าของคนก่อนแปะไว้ข้างพวงมาลัย เขียนว่า WHRL เสียงของฮาร์โลว์เคาน์ตี้ AM 1410',
    en: 'A faded sticker the last owner put beside the wheel: WHRL, the Voice of Harlow County, AM 1410.',
  },
  'car.glove.1': {
    th: 'ในช่องเก็บของมีไฟฉายกระบอกเหล็ก ถ่านยังพอมีแรง ผมหยิบใส่กระเป๋าเสื้อไว้ก่อน ถึงตอนนี้แดดยังดีอยู่ก็เถอะ',
    en: 'In the glovebox there is a steel flashlight with some life left in the batteries. I put it in my jacket, daylight or not.',
  },
  'car.glove.manual': {
    th: 'คู่มือรถเปิดค้างอยู่ที่หน้าฟิวส์สตาร์ต มีลายมือดินสอของเจ้าของคนก่อนเขียนกำกับไว้ว่า ถอดขั้วลบแบตก่อน แล้วดึงฟิวส์ตัวเก่าออก เสียบตัวใหม่ ค่อยต่อขั้วลบกลับเป็นอย่างสุดท้าย',
    en: "The owner's manual lies open at the starter fuse. The last owner pencilled the order beside it: negative terminal off first, then pull the old fuse, seat the new one, and the negative terminal back on last of all.",
  },
  'car.mirror.1': {
    th: 'ในกระจกมองหลังเป็นถนนที่ผมขับขึ้นมา ทอดลงไปหาโค้งข้างล่าง ว่างเปล่าและยังสว่างอยู่',
    en: 'The mirror holds the road I came up, running down to the curve below, empty and still in the light.',
  },
  'car.mirror.2': {
    th: 'ในกระจกเหลือแต่สีเทา ผมมองอยู่นานกว่าที่ควรเพราะคิดว่ามีอะไรขยับตรงโค้งข้างล่าง แล้วก็ไม่มีอะไรขยับอีก',
    en: 'The mirror is down to grey. I look longer than I need to, because I think something moved at the curve below, and then nothing moves again.',
  },
  'car.mirror.4': {
    th: 'กระจกมองหลังดำสนิท ผมปรับมันให้หันลงเพื่อจะได้ไม่ต้องเหลือบมองทุกครั้งที่ขยับตัว',
    en: 'The mirror is black. I tip it down so I will stop glancing at it every time I shift.',
  },
  'e.wait.1': {
    th: 'ผมยืนพิงท้ายรถอยู่ริมถนนได้ราวสิบนาทีก็ได้ยินเสียงเครื่องยนต์ไต่ขึ้นมาจากข้างล่าง เสียงเกียร์ต่ำลากยาวมาตามโค้งทีละโค้ง',
    en: 'I had been leaning on the trunk by the road for ten minutes or so when an engine came climbing up from below, low gear dragging round one curve after another.',
  },
  'e.wade.1': {
    th: 'เป็นกระบะสีน้ำตาลคาดครีมคันเก่า ไฟหน้าฝั่งคนขับแตกดับไปดวงหนึ่ง เหลือฝั่งคนนั่งสว่างอยู่ดวงเดียว ท้ายรถบรรทุกตู้แช่สีขาวกับกระสอบอาหารสัตว์ซ้อนกันสูงเลยหลังคา คลุมผ้าใบสีฟ้ารัดเชือกไว้',
    en: 'An old pickup, brown with a cream stripe, the headlight on the driver’s side broken and dark, the passenger one burning alone. The bed was stacked past the roof with a white chest freezer and feed sacks, roped down under a blue tarp.',
  },
  'e.wade.2': {
    th: 'เขาชะลอแล้วจอดเทียบข้างผม เอาแขนซ้ายพาดขอบหน้าต่างออกมา นาฬิกาสายเหล็กที่ข้อมือข้างนั้นเคาะประตูรถดังกริ๊กตอนเขาเท้าแขน',
    en: 'He slowed and stopped beside me and hung his left arm out of the window. The steel watch on that wrist clicked against the door as he settled it.',
  },
  'e.wade.3': { th: 'รถดับเหรอ ไอ้หนุ่ม', en: 'She quit on you, bud?' },
  'e.wade.4': {
    th: 'ผมเล่าให้ฟังว่าเครื่องสะดุดแล้วก็เงียบไป เขาพยักหน้าเหมือนเคยได้ยินเรื่องแบบนี้บนถนนสายนี้มาหลายหนแล้ว แล้วหันไปมองของท้ายรถตัวเอง',
    en: 'I told him how it caught and went quiet. He nodded as if he had heard that story on this road more than once, and looked back at his own load.',
  },
  'e.wade.5': {
    th: 'ฉันชื่อเวด อยากรับไปด้วยอยู่หรอก แต่ดูสิ ข้างหน้านี่ก็มีถุงปุ๋ยนั่งอยู่เต็มเบาะ ไม่มีที่ให้นั่งเลย',
    en: "Name's Wade. I'd take you along, but look at it. Even the seat up here has fertilizer riding on it. No room for you at all.",
  },
  'e.wade.6': {
    th: 'เอาอย่างนี้ ฮาร์โลว์อยู่ข้างบนอีกยี่สิบนาที ฉันขึ้นไปลงของที่บ้านพี่สาวก่อน แล้วจะวนกลับลงมารับ นั่งรอในรถไปนะ',
    en: "Tell you what. Harlow's twenty minutes up top. I'll drop this at my sister's and come back down around for you. You sit tight in the car.",
  },
  'e.wade.7': {
    th: 'ผมขอบคุณเขา และถามว่าแถวนี้มีโทรศัพท์บ้างไหม เขาชี้นิ้วขึ้นไปทางโค้งโดยไม่ได้ยกแขนออกจากประตู',
    en: 'I thanked him and asked if there was a phone anywhere near. He pointed up toward the bend without lifting his arm off the door.',
  },
  'e.wade.8': {
    th: 'มีตู้ฉุกเฉินอยู่ในทางเดินป่าตรงจุดชมวิว แต่ไม่ต้องเดินไปหรอก เดี๋ยวฉันก็ลงมาแล้ว',
    en: "There's an emergency box in on the trail by the overlook. Don't you bother walking to it, though. I'll be back down before you know it.",
  },
  'e.wade.9': {
    th: 'เขายกสองนิ้วแตะปีกหมวกแล้วออกรถ กระบะไต่ขึ้นไปช้าๆ ผ้าใบสีฟ้ากระพือตรงมุมที่เชือกหลวม ไฟท้ายสองดวงหายไปหลังโค้ง',
    en: 'He touched two fingers to his cap and pulled away. The truck climbed slowly, the blue tarp flapping at the corner where the rope was loose, and the two tail lights went round the bend.',
  },
  'e.wade.10': {
    th: 'ผมฟังเสียงเครื่องของเขาจนมันกลืนหายไปกับเสียงลม แล้วกลับไปนั่งในรถตามที่เขาบอก รู้สึกดีขึ้นกว่าเมื่อครึ่งชั่วโมงก่อนมาก',
    en: 'I listened to his engine until the wind had all of it, then went and sat in the car as he had said, feeling a good deal better than I had half an hour before.',
  },

  // ---- dusk ----
  'd.wake.1': {
    th: 'ผมคงเผลอหลับไป เพราะตอนลืมตาอีกทีแดดไม่อยู่แล้ว ฟ้าเหลือแถบสีส้มอยู่แถบเดียวเหนือสันเขา และกระจกรถเย็นจนเป็นฝ้าตรงที่ผมเอาหัวพิง',
    en: 'I must have dozed, because when I opened my eyes the sun was gone. One orange band was left over the ridge, and the glass had fogged cold where my head had been.',
  },
  'd.wake.2': {
    th: 'เลยยี่สิบนาทีมานานแล้ว นานพอที่จะขึ้นไปฮาร์โลว์แล้วกลับลงมาได้สองรอบ ผมลงจากรถมายืนฟัง จิ้งหรีดร้องกันเต็มสองข้างทาง แต่ไม่มีเสียงรถ',
    en: 'It was long past twenty minutes, long enough to get to Harlow and back twice. I got out and stood listening. Crickets all along both sides of the road, and no truck.',
  },
  'bend.post': {
    th: 'หลักไมล์สีเขียวปักอยู่ริมไหล่ทาง ตัวเลขสะท้อนแสงยังอ่านได้ชัด ไมล์ที่ 216',
    en: 'A green mile post at the edge of the shoulder, the reflective figures still clear: MILE 216.',
  },
  'bend.deer.1': {
    th: 'มีกวางตัวหนึ่งยืนขวางอยู่กลางถนน หันข้างให้ผม หน้าหันมาทางนี้ ผมหยุดเดินเพราะไม่อยากให้มันตื่น แล้วก็ยืนรอให้มันกระโดดหนีไปเองอย่างที่กวางทำ',
    en: 'A deer stood square in the road, side on, its face turned my way. I stopped so as not to spook it and waited for it to bolt, the way deer do.',
  },
  'bend.deer.2': {
    th: 'มันไม่กระโดด ไม่กระดิกหู ไม่ก้มลงเล็มอะไร ผมเดินอ้อมไปตามไหล่ทางอีกฝั่ง หัวของมันหันตามผมมาช้าๆ จนสุดคอ โดยที่ขาทั้งสี่ไม่ขยับเลย',
    en: 'It did not bolt. It did not flick an ear or drop its head to graze. I went round along the far shoulder, and its head turned slowly after me as far as the neck would go, and not one of the four legs moved.',
  },
  'bend.deer.3': {
    th: 'ตรงที่กวางเคยยืนไม่มีอะไรอยู่แล้ว บนยางมะตอยเหลือรอยเปียกสองรอย ห่างกันประมาณช่วงขาคน',
    en: 'Nothing stands where the deer stood. There are two wet marks on the asphalt, about as far apart as a person stands.',
  },
  'bend.below.2': {
    th: 'ผ่านช่องระหว่างต้นไม้ลงไป มองเห็นถนนช่วงล่างกับรถของผมจอดอยู่บนไหล่ทาง เล็กเท่ากล่องไม้ขีด ฝากระโปรงยังเปิดอยู่เหมือนตอนที่เดินจากมา',
    en: 'Through the gap in the trees I can see the lower road and my car on its shoulder, the size of a matchbox, the hood still up the way I left it.',
  },
  'bend.below.3': {
    th: 'ช่องระหว่างต้นไม้มืดไปหมดแล้ว ส่องไฟลงไปก็ไม่ถึงถนนข้างล่าง',
    en: 'The gap in the trees has gone dark, and the flashlight does not carry down to the road below.',
  },
  'bend.up': {
    th: 'พ้นโค้งขึ้นไปอีกหน่อยถนนกว้างออกเป็นลานกรวด มีป้ายไม้บอกว่าเป็นจุดชมวิว',
    en: 'A little past the bend the road widens into a gravel lot, and a wooden sign calls it a scenic overlook.',
  },
  'ov.wagon.1': {
    th: 'รถสเตชันแวกอนลายไม้จอดชิดขอบลานมานานจนใบไม้ทับถึงครึ่งล้อ ยางแบนทั้งสี่เส้น ป้ายทะเบียนหลุดไปแล้ว ผมเอามือป้องกระจกมองเข้าไปข้างใน',
    en: 'A wood-panelled station wagon has stood at the edge of the lot long enough for the leaves to reach halfway up its wheels. All four tyres are flat and the plate is gone. I cupped a hand to the glass and looked in.',
  },
  'ov.wagon.2': {
    th: 'บนเบาะหน้ามีกล้องโพลารอยด์กับรูปที่ถ่ายแล้วกองอยู่สี่ใบ ประตูฝั่งคนนั่งไม่ได้ล็อก กุญแจรถไม่อยู่ในรูกุญแจ',
    en: 'On the front seat lay a Polaroid camera and four finished pictures. The passenger door was not locked, and the key was not in the ignition.',
  },
  'ov.wagon.3': {
    th: 'ทั้งสี่ใบถ่ายที่ลานนี้ จากมุมเดียวกัน ต่างกันแค่แสง ผมเอามาวางเรียงบนฝากระโปรงเพื่อดูว่าใบไหนถ่ายก่อน',
    en: 'All four were taken on this lot, from the same spot, with only the light different. I laid them out on the hood to see which came first.',
  },
  'ov.wagon.again': {
    th: 'รูปสี่ใบยังอยู่ในกระเป๋าเสื้อ ผมหยิบออกมาวางเรียงบนฝากระโปรงอีกรอบ',
    en: 'The four pictures are still in my jacket. I lay them out on the hood again.',
  },
  'ov.wagon.done': {
    th: 'ผมไม่ได้เปิดประตูรถคันนั้นอีก เบาะคนขับมีรอยบุ๋มอยู่เหมือนเพิ่งมีคนลุกไป ทั้งที่ฝุ่นบนคอนโซลหนาเป็นปี',
    en: 'I did not open that door again. The driver’s seat keeps a hollow as if someone has just got up, and the dust on the console is years deep.',
  },
  'ov.board.1': {
    th: 'บนกระดานมีกระดาษแผ่นหนึ่งถูกฉีกเป็นชิ้นแล้วมีคนเอาหมุดกลัดกลับไว้อย่างไม่เรียงกัน เห็นรูปผู้ชายใส่เสื้อลายสก็อตอยู่ครึ่งหน้า',
    en: 'One sheet on the board has been torn to pieces and pinned back in no order. Half the face of a man in a plaid shirt shows.',
  },
  'ov.board.done': {
    th: 'บนกระดานเหลือประกาศเก่ากว่านั้นอีกหลายใบ ซ้อนกันหลายชั้น ใบล่างสุดกระดาษเหลืองจนอ่านปีไม่ออก',
    en: 'The board holds older notices than that one, layers of them. The lowest has yellowed past reading the year.',
  },
  'ov.box.1': {
    th: 'กล่องไม้บนเสามีฝาปิด คล้องกุญแจรหัสสามหลัก ป้ายอะลูมิเนียมบนฝาตอกตัวหนังสือไว้ว่า สมุดลงชื่อผู้ใช้ทางเดิน รหัสคือเลขหลักไมล์ที่ใกล้ที่สุด',
    en: 'A wooden box on a post, the lid held by a three-digit lock. A stamped aluminium tag on it reads: TRAIL REGISTER. COMBINATION IS THE NEAREST MILE POST.',
  },
  'ov.box.done': {
    th: 'ผมปิดฝากล่องแล้วคล้องกุญแจคืนไว้อย่างเดิม สมุดที่เหลือในนั้นมีแต่หน้าว่าง',
    en: 'I shut the lid and hung the lock back as it was. The rest of the book in there is blank pages.',
  },
  'ov.sign': {
    th: 'ป้ายไม้สีน้ำตาลเซาะร่องตัวหนังสือสีเหลือง ทางเดินเพิงหิน 0.3 ไมล์ มีโทรศัพท์ฉุกเฉินที่ปลายทาง',
    en: 'A brown board with routed yellow letters: ROCK SHELTER TRAIL 0.3 MI. EMERGENCY PHONE AT END.',
  },
  'ov.trail.3': {
    th: 'ผมส่องไฟเข้าไปในปากทาง ลำแสงไปได้ราวสิบก้าวก็โดนต้นไม้บังหมด แต่ป้ายบอกว่าอีกแค่ศูนย์จุดสามไมล์ก็มีโทรศัพท์',
    en: 'I put the light into the mouth of the trail. It goes ten paces before the trees take it, but the sign says a phone is only three tenths of a mile in.',
  },
  'd.trail.1': {
    th: 'ทางเดินเป็นดินอัดแคบๆ หายเข้าไปในป่าที่มืดกว่าฟ้าข้างนอกมาก ผมยืนอยู่ตรงปากทาง คิดว่าจะเข้าไปหาโทรศัพท์ตอนนี้หรือกลับไปเอาไฟฉายที่รถก่อน',
    en: 'The trail is a narrow strip of packed dirt going into woods a good deal darker than the sky. I stood at its mouth deciding whether to go for the phone now or go back to the car for the light first.',
  },
  'd.trail.2': {
    th: 'ระหว่างที่ยืนคิดอยู่นั้น จิ้งหรีดก็หยุดร้อง มันไม่ได้ค่อยๆ เบาลง แต่หยุดพร้อมกันหมดทั้งสองข้างทาง',
    en: 'While I stood there the crickets stopped. They did not thin out. They stopped together, both sides of the road at once.',
  },
  'v.1': {
    th: 'แล้วก็มีเสียงคนตะโกนออกมาจากในป่า จากทางเดินนั่นเอง ไม่ไกลเท่าไร',
    en: 'Then a man called out from in the woods, from along the trail itself, not far in.',
  },
  'v.2': {
    th: 'เฮ้ ไอ้หนุ่ม! ทางนี้! รถฉันตกหล่ม มาช่วยดันหน่อย!',
    en: "Hey, bud! Up here! Truck's in the ditch, come give me a hand!",
  },
  'v.3': {
    th: 'เป็นเสียงของเวดไม่ผิดแน่ ทั้งน้ำเสียงและคำที่เขาใช้เรียกผม ผมนึกถึงที่เขาอุตส่าห์จอดรถคุยด้วยเมื่อตอนเย็น',
    en: "It was Wade's voice, no question, the tone of it and the word he had for me. I thought of him stopping to talk to me at all, back in the evening.",
  },
  'v.opt.go': { th: 'ตะโกนตอบ แล้วเดินเข้าไปช่วยเขา', en: 'Shout back and go in to help him' },
  'v.opt.wait': { th: 'ตะโกนถามว่าเขาอยู่ตรงไหน แล้วยืนรอ', en: 'Call out to ask where he is, and wait' },
  'v.opt.back': { th: 'ไม่ตอบ เดินกลับไปที่รถ', en: 'Say nothing and walk back to the car' },
  'v.opt.go2': { th: 'เดินเข้าไปหาเสียงนั้น', en: 'Go in toward the voice' },
  'v.wait.1': {
    th: 'ผมตะโกนถามไปว่าเขาอยู่ตรงไหน รถเข้าไปในนั้นได้ยังไง แล้วยืนฟัง ป่าเงียบอยู่นานพอให้ผมนับลมหายใจตัวเองได้หกครั้ง',
    en: 'I called to ask where he was and how a truck had got in there, and listened. The woods stayed quiet long enough for me to count six of my own breaths.',
  },
  'v.wait.2': {
    th: 'เสียงนั้นตอบกลับมาด้วยประโยคเดิมทุกคำ หยุดหายใจตรงที่เดิม ขึ้นเสียงตรงคำเดิม เหมือนมีคนกรอเทปกลับไปเล่นใหม่',
    en: 'The voice came back with the same sentence, word for word, the breath in the same place and the rise on the same word, like a tape wound back and played again.',
  },
  'v.go.1': {
    th: 'ผมตะโกนว่ากำลังไป แล้วเดินเข้าไปในทางเดิน เสียงนั้นเรียกนำอยู่ข้างหน้าทุกสิบก้าว ทางแคบลงเรื่อยๆ จนไหล่ผมเบียดกิ่งไม้ทั้งสองข้าง',
    en: 'I shouted that I was coming and went in along the trail. The voice kept ahead of me, calling every ten paces, and the path narrowed until branches dragged at both my shoulders.',
  },
  'v.back.1': {
    th: 'ผมไม่ได้ตอบ เพราะมีอยู่อย่างหนึ่งที่ไม่เข้ากัน เขาบอกว่าจะลงมาตามถนน และตั้งแต่ตื่นมาผมยังไม่ได้ยินเสียงเครื่องยนต์เลยสักครั้ง ผมถอยออกมาจากปากทางโดยไม่หันหลังให้มัน',
    en: 'I did not answer, because one thing did not fit. He had said he would come down the road, and I had not heard an engine once since I woke. I backed away from the trail without turning my back to it.',
  },
  'v.after.1': {
    th: 'ตลอดทางที่เดินกลับลงมา เสียงนั้นยังเรียกตามหลังมาอีกสามครั้ง ประโยคเดิม ห่างเท่าเดิม แล้วจิ้งหรีดก็กลับมาร้องเหมือนไม่เคยหยุด',
    en: 'All the way back down it called after me three more times, the same sentence at the same distance, and then the crickets came back as if they had never stopped.',
  },

  // ---- dark ----
  'k.wake.1': {
    th: 'ฟ้ามืดสนิทก่อนที่ผมจะเดินถึงรถ มืดแบบที่อยู่ในเมืองไม่เคยเจอ ยื่นมือออกไปก็มองไม่เห็นมือตัวเอง',
    en: 'It was full dark before I reached the car, a dark I had never met in town. I could hold out my hand and not see it.',
  },
  'k.wake.has': {
    th: 'ผมล้วงไฟฉายออกมาจากกระเป๋าเสื้อ แสงสีเหลืองเป็นวงเล็กๆ บนกรวดช่วยได้มากกว่าที่คิด',
    en: 'I took the flashlight out of my jacket. A small yellow circle on the gravel helped more than I would have guessed.',
  },
  'k.wake.take': {
    th: 'ผมคลำเปิดช่องเก็บของหน้ารถจนเจอไฟฉายกระบอกเหล็ก แสงสีเหลืองเป็นวงเล็กๆ บนกรวดช่วยได้มากกว่าที่คิด',
    en: 'I felt my way into the glovebox and found a steel flashlight. A small yellow circle on the gravel helped more than I would have guessed.',
  },
  'k.wake.2': {
    th: 'ผมนั่งรออยู่ในรถอีกพักใหญ่จนแน่ใจว่าจะไม่มีใครลงมารับแล้ว ถ้าอยากออกไปจากเขาลูกนี้คืนนี้ ก็เหลือแต่โทรศัพท์ที่ป้ายบอกว่าอยู่ปลายทางเดิน',
    en: 'I waited in the car a good while longer, until I was sure nobody was coming down for me. If I wanted off this mountain tonight, what was left was the phone the sign put at the end of the trail.',
  },
  'tr.bark.1': {
    th: 'ต้นไม้ใหญ่ริมทางเปลือกหลุดออกเป็นแถบยาว เริ่มจากสูงกว่าหัวผมขึ้นไปอีกช่วงแขน ผมส่องไฟไล่ขึ้นไปดู',
    en: 'A big tree by the path has lost its bark in a long strip that starts an arm’s length above my head. I ran the light up it.',
  },
  'tr.bark.2': {
    th: 'บนเนื้อไม้สีซีดมีรอยมือเปื้อนโคลนประทับอยู่ นิ้วทั้งห้ายาวเกือบเท่าปลายแขนผม และรอยมือไม่ได้มีรอยเดียว มันไต่ขึ้นไปเรื่อยๆ จนสุดแสงไฟ',
    en: 'There are handprints in mud on the pale wood. The five fingers are nearly as long as my forearm, and there is more than one print. They go on up past where the light gives out.',
  },
  'tr.boot': {
    th: 'รองเท้าเดินป่าหนังข้างเดียววางอยู่กลางทาง เชือกยังผูกเป็นปมแน่นอยู่ ข้างในมีใบไม้แห้งอัดอยู่เต็ม',
    en: 'One leather hiking boot lies in the middle of the path, the lace still tied in a tight knot. It is packed full of dead leaves.',
  },
  'tr.on': {
    th: 'ทางเดินลาดลงแล้ววกเข้าหาหน้าผาเตี้ยๆ ผมได้กลิ่นหินชื้นก่อนที่แสงไฟจะไปถึงมัน',
    en: 'The trail drops and swings in toward a low cliff. I smelled wet stone before the light got there.',
  },
  'st.phone': {
    th: 'ตู้โทรศัพท์ฉุกเฉินสนิมกินจนฝาเปิดค้าง ข้างในเหลือแต่ขอเกี่ยว สายหูฟังขาดห้อยลงมาสั้นๆ ปลายสายไม่ได้ถูกตัด แต่ถูกดึงจนยืดแล้วขาด',
    en: 'The emergency box has rusted with its door open. Inside there is only the hook. The handset cord hangs short, and the end was not cut. It was pulled until it stretched and gave.',
  },
  'st.wall.1': {
    th: 'ผนังใต้เพิงหินเต็มไปด้วยรอยมือสีแดง สีแบบเดียวกับดินแดงที่คนโบราณใช้ รอยที่อยู่ลึกเข้าไปจางจนเกือบกลืนกับหิน รอยที่อยู่ใกล้ปากเพิงสีสดกว่า',
    en: 'The wall under the overhang is covered in red handprints, the red of the ochre the old people used. The ones furthest in have faded almost into the stone, and the ones near the mouth are brighter.',
  },
  'st.wall.2': {
    th: 'ระหว่างรอยมือมีรูปคนตัวเล็กๆ วาดเป็นเส้นๆ ยืนเรียงกันเป็นแถว และมีอีกรูปหนึ่งยืนแยกออกมา สูงกว่ารูปอื่นสองเท่า แขนยาวถึงพื้น',
    en: 'Between the hands are small figures drawn in single strokes, standing in a row, and one more standing apart from them, twice their height, with arms that reach the ground.',
  },
  'st.wall.3': {
    th: 'ผมทาบมือตัวเองลงบนรอยที่ใหม่ที่สุด ฝ่ามือกว้างพอๆ กัน แต่นิ้วของมันยาวเลยปลายนิ้วผมออกไปอีกเท่าตัว',
    en: 'I laid my own hand over the freshest one. The palm was about my size, and its fingers ran on past the ends of mine as far again.',
  },
  'st.pile.1': {
    th: 'บนพื้นดินใต้เพิงมีของกองรวมกันอยู่ ส่วนมากเป็นกุญแจรถ หลายสิบพวง มีหมวกแก๊ปสองสามใบ นาฬิกาข้อมือเรือนหนึ่ง กับถุงมือข้างเดียว',
    en: 'There is a heap on the dirt floor under the overhang. Mostly car keys, dozens of rings of them, with two or three caps, a wristwatch and a single glove.',
  },
  'st.pile.2': {
    th: 'กุญแจที่อยู่ข้างล่างสนิมจับจนติดกันเป็นก้อน ยี่ห้อรถบนพวงเป็นรุ่นที่เลิกผลิตไปก่อนผมเกิด ส่วนที่อยู่ข้างบนยังเงาอยู่',
    en: 'The keys at the bottom have rusted into one lump, with makes on their fobs that stopped being built before I was born. The ones on top still shine.',
  },
  'st.pile.3': {
    th: 'ผมหยิบพวงบนสุดขึ้นมา ป้ายหนังห้อยพวงปั๊มตราร้านอาหารสัตว์แห่งหนึ่งในฮาร์โลว์ ผมกำมันใส่กระเป๋าไว้โดยไม่ได้คิดว่าจะเอาไปทำอะไร',
    en: 'I picked up the ring on top. Its leather tag is stamped with the name of a feed store in Harlow. I put it in my pocket without any idea what I meant to do with it.',
  },
  'st.pile.done': {
    th: 'ผมไม่อยากแตะกองนั้นอีก หมวกใบหนึ่งในนั้นเป็นสีเขียวซีดๆ',
    en: 'I do not want to touch the heap again. One of the caps in it is a faded green.',
  },
  'k.leave.1': {
    th: 'โทรศัพท์ใช้ไม่ได้ ก็ไม่มีเหตุผลให้อยู่ตรงนี้ต่อ ผมหันกลับไปทางปากเพิง และตอนนั้นเองที่สังเกตว่าจิ้งหรีดเงียบไปอีกแล้ว',
    en: 'With the phone dead there was no reason to stay. I turned for the mouth of the shelter, and that was when I noticed the crickets had gone again.',
  },
  'k.it.1': {
    th: 'ตรงขอบแสงไฟ ข้างต้นไม้ที่ผมเพิ่งเดินผ่านมา มีอะไรบางอย่างนั่งยองๆ อยู่ ตัวมันดำสนิทและผอมเหมือนลวดที่ขดพันกัน เข่าสองข้างชันขึ้นมาสูงกว่าไหล่ แขนยาวจนนิ้วที่เรียวเหมือนกิ่งไม้กางราบอยู่บนพื้น มีแต่หัวที่ไม่ดำ หัวนั้นใหญ่เกินตัวและซีดจนขาวโพลนในแสงไฟ ไม่มีผม มีแต่ขนแข็งๆ ไม่กี่เส้นชี้ออกมา บนหน้านั้นไม่มีอะไรเลยนอกจากรูกลมสีดำสองรูตรงที่ควรเป็นตา กับรูดำยาวๆ อีกรูหนึ่งที่อ้าค้างอยู่ข้างล่าง',
    en: 'At the edge of the light, by the tree I had just walked past, something was crouching. Its body was solid black and thin as a tangle of wire, both knees up higher than its shoulders, arms so long that fingers like twigs lay spread flat on the ground. Only the head was not black. It was too big for the body and so pale that the light bleached it, hairless but for a few stiff bristles, and there was nothing on the face at all except two round black holes where eyes should be and one long black hole hanging open under them.',
  },
  'k.it.2': {
    th: 'รูสองรูนั้นหันมาทางผม แต่มันไม่ขยับเลย เหมือนกำลังฟังมากกว่ากำลังมอง มือผมที่ถือไฟฉายสั่นจนวงแสงเต้น และวงแสงนั้นกำลังเลื่อนเข้าไปหามันทีละนิด',
    en: 'The two holes were turned my way, and it did not move at all, as if it was listening more than looking. My hand shook the flashlight so the circle of light jumped, and the circle was creeping toward it a little at a time.',
  },
  'k.opt.shine': { th: 'ส่องไฟไปที่มันให้เห็นชัดๆ', en: 'Put the light on it and see it properly' },
  'k.opt.off': { th: 'ดับไฟฉาย แล้วยืนนิ่ง', en: 'Switch the flashlight off and stand still' },
  'k.opt.floor': { th: 'กดไฟลงพื้น ถอยหลังช้าๆ', en: 'Drop the beam to the ground and back away slowly' },
  'k.shine.1': {
    th: 'ผมยกไฟขึ้นส่องเต็มตัวมัน หัวของมันหมุนกลับมาหาแสงทันที เร็วกว่าที่คอของอะไรก็ตามควรจะหมุนได้ แล้วมันก็ยืดตัวขึ้น และยังยืดขึ้นไปอีกเรื่อยๆ',
    en: 'I brought the light up full on it. Its head came round to the beam at once, faster than a neck ought to turn, and then it stood up, and went on standing up.',
  },
  'k.off.1': {
    th: 'ผมกดสวิตช์ดับ ความมืดปิดลงมาทั้งหมด ผมยืนอยู่อย่างนั้นโดยกลั้นหายใจเท่าที่กลั้นได้',
    en: 'I thumbed the switch off and the dark came down whole. I stood in it and held my breath for as long as it would hold.',
  },
  'k.floor.1': {
    th: 'ผมกดไฟลงส่องปลายเท้าตัวเองแล้วถอยไปได้สองก้าว ก็ได้ยินมันขยับตามวงแสงมา ผมเลยดับไฟ',
    en: 'I dropped the beam onto my own boots and got two steps back before I heard it shift toward the light. I switched it off.',
  },
  'k.off.2': {
    th: 'มีเสียงใบไม้ถูกเหยียบเบาๆ เดินผ่านผมไปทางซ้าย ใกล้จนผมรู้สึกถึงลมที่มันพาไป กลิ่นเหมือนถ้ำที่ไม่เคยโดนแดด แล้วเสียงก็ห่างออกไปทางลงเขา พอจิ้งหรีดกลับมาร้อง ผมถึงเปิดไฟอีกครั้ง',
    en: 'Leaves gave softly under something that walked past on my left, close enough that I felt the air it moved, with a smell like a cave the sun has never been in. Then the sound went away downhill. When the crickets came back I turned the light on again.',
  },
  'k.down.1': {
    th: 'ผมเดินกลับออกมาถึงถนนเร็วกว่าขาเข้ามาก พอถึงโค้งก็หยุดตรงช่องระหว่างต้นไม้ เพราะข้างล่างมีแสงไฟ',
    en: 'I was back on the road a good deal faster than I had gone in. At the bend I stopped by the gap in the trees, because there was a light down below.',
  },
  'k.double.1': {
    th: 'ไฟเพดานในรถผมเปิดอยู่ ทั้งที่ผมจำได้ว่าปิดประตูแล้ว และข้างรถมีคนยืนอยู่คนหนึ่ง ใส่แจ็กเก็ตยีนส์ สูงพอๆ กับผม หันหน้าขึ้นมาทางโค้งนี้',
    en: 'The dome light in my car was on, though I remembered shutting the door, and a man stood beside it. Denim jacket, about my height, his face turned up toward this bend.',
  },
  'k.double.2': {
    th: 'เขายกแขนขึ้นโบกช้าๆ เป็นจังหวะเดียวกันทุกครั้ง เหมือนคนที่ดีใจที่เห็นว่ามีใครมาช่วย ผมก้มลงมองแขนเสื้อตัวเอง มันเป็นแจ็กเก็ตยีนส์ตัวเดียวกัน',
    en: 'He raised an arm and waved, slowly, the same beat every time, like someone glad to see help coming. I looked down at my own sleeve. It was the same denim jacket.',
  },
  'k.opt.down': { th: 'เดินลงไปหาเขา อาจเป็นคนมาช่วย', en: 'Walk down to him; it may be help' },
  'k.opt.shout': { th: 'ตะโกนถามว่าใคร', en: 'Shout down to ask who he is' },
  'k.opt.stay': { th: 'ดับไฟ อยู่บนโค้งจนกว่าเขาจะไป', en: 'Kill the light and stay on the bend until he goes' },
  'k.opt.down2': { th: 'เดินลงไปดูให้รู้', en: 'Go down and find out' },
  'k.shout.1': {
    th: 'ผมตะโกนถามลงไปว่าใคร คนข้างล่างไม่ตอบ แต่เอียงคอ แล้วก็โบกมือต่อด้วยจังหวะเดิม และเสียงที่สะท้อนกลับขึ้นมาจากหุบเขาเป็นเสียงผมเองถามว่าใคร ช้ากว่าที่เสียงสะท้อนควรจะเป็น',
    en: 'I shouted down to ask who he was. The man below did not answer. He tipped his head and went on waving to the same beat, and what came back up out of the valley was my own voice asking who, later than an echo ought to be.',
  },
  'k.walk.1': {
    th: 'ผมเดินลงไปตามไหล่ทาง เขาโบกมือให้ตลอดทางจนผมเข้าไปถึงระยะที่แสงไฟเพดานส่องถึงหน้าเขา',
    en: 'I walked down along the shoulder. He waved me in the whole way, until I was near enough for the dome light to reach his face.',
  },
  'k.stay.1': {
    th: 'ผมดับไฟแล้วนั่งลงหลังราวกั้น คนข้างล่างโบกมืออยู่อีกนานโดยไม่มีใครให้โบก จากนั้นไฟเพดานก็ดับ ผมนั่งนับไปถึงห้าร้อยก่อนจะกล้าลุกขึ้น',
    en: 'I switched off and sat down behind the guardrail. The man below went on waving for a long time at no one, and then the dome light went out. I counted to five hundred before I dared get up.',
  },
  'k.after.1': {
    th: 'ตอนที่ผมลงไปถึง ข้างรถไม่มีใครอยู่ ประตูปิดสนิททุกบาน บนกรวดข้างประตูคนขับมีรอยเปียกสองรอย ห่างกันประมาณช่วงขาคน',
    en: 'When I got down there nobody was by the car and every door was shut. On the gravel by the driver’s door were two wet marks, about as far apart as a person stands.',
  },

  // ---- late ----
  'l.wake.1': {
    th: 'ผมเข้าไปนั่งในรถ ล็อกประตูทั้งสี่บาน แล้วนั่งกอดไฟฉายที่ดับอยู่ นาฬิกาบนแผงหน้าปัดหยุดเดินไปพร้อมกับเครื่อง ผมเลยไม่รู้ว่าดึกแค่ไหนแล้ว',
    en: 'I got in the car, locked all four doors and sat holding the dark flashlight. The dash clock had stopped with the engine, so I had no idea how late it was.',
  },
  'l.wake.2': {
    th: 'นานๆ ทีจะมีลมพัดใบไม้มาตกบนหลังคารถ แล้วทุกอย่างก็เงียบไปอีก ผมตั้งใจว่าจะไม่หลับ',
    en: 'Now and then the wind dropped a leaf on the roof, and then everything was quiet again. I meant not to sleep.',
  },
  'l.wait.1': {
    th: 'ผมลงมายืนริมถนนอีกครั้งเพราะนั่งอยู่ในรถแล้วมองไม่เห็นอะไรเลย อากาศเย็นจนเห็นลมหายใจตัวเองในแสงไฟฉาย',
    en: 'I got out to the roadside again, because from inside the car I could see nothing at all. It was cold enough to show my breath in the flashlight.',
  },
  'l.lights.1': {
    th: 'แล้วก็มีแสงไฟขึ้นมา ไฟหน้ารถสองดวงสว่างจ้า โผล่พ้นโค้งข้างล่างขึ้นมาตามถนน ส่องผ่านหมอกเป็นลำสีขาวสองลำ',
    en: 'Then there were lights. Two headlights, bright, coming up round the curve below and along the road, cutting two white bars through the fog.',
  },
  'l.lights.2': {
    th: 'ทั้งคืนนี้เป็นครั้งแรกที่มีอะไรมาทางผมจริงๆ ไฟสองดวงนั้นเลื่อนขึ้นมาอย่างสม่ำเสมอ ไม่เร็วไม่ช้า',
    en: 'It was the first thing all night that was really coming my way. The two lights came on up at an even pace, not fast and not slow.',
  },
  'l.opt.run': { th: 'วิ่งออกไปกลางถนน โบกมือให้รถจอด', en: 'Run out into the road and wave it down' },
  'l.opt.flash': { th: 'ยืนอยู่ที่เดิม กะพริบไฟฉายให้สัญญาณ', en: 'Stay put and signal with the flashlight' },
  'l.opt.hide': { th: 'ดับไฟ ย่อตัวลงหลังรถ', en: 'Kill the light and get down behind the car' },
  'l.run.1': {
    th: 'ผมวิ่งออกไปยืนกลางถนน โบกแขนทั้งสองข้าง ไฟสองดวงนั้นหยุดห่างจากผมไม่ถึงสิบก้าว ใกล้ขนาดนี้ผมควรจะได้ยินเสียงเครื่องยนต์ แต่ไม่มีเสียงอะไรเลย',
    en: 'I ran out into the road waving both arms. The two lights stopped not ten paces off. That close I should have heard an engine, and there was no sound at all.',
  },
  'l.flash.1': {
    th: 'ผมกะพริบไฟฉายสามครั้ง ไฟสองดวงนั้นกะพริบตอบสามครั้งเหมือนกัน แล้วเบนเข้ามาหาผมตรงๆ ใกล้ขนาดนี้ผมควรจะได้ยินเสียงเครื่องยนต์ แต่ไม่มีเสียงอะไรเลย',
    en: 'I blinked the flashlight three times. The two lights blinked three times back and turned straight for me. That close I should have heard an engine, and there was no sound at all.',
  },
  'l.hide.1': {
    th: 'ผมดับไฟแล้วย่อตัวลงหลังกันชนท้าย เพราะสองอย่างที่ไม่เข้ากัน กระบะของเวดมีไฟหน้าดวงเดียว และเขาบอกว่าจะลงมาจากข้างบน ไม่ได้ขึ้นมาจากข้างล่าง',
    en: 'I switched off and got down behind the rear bumper, because of two things that did not fit. Wade’s truck had one headlight, and he had said he would come down from above, not up from below.',
  },
  'l.hide.2': {
    th: 'แสงสองดวงเลื่อนขึ้นมาจนเกือบถึงรถ แล้วหยุด ผมไม่ได้ยินเสียงเครื่องยนต์ ไม่ได้ยินเสียงยางบดกรวด มันค้างอยู่ตรงนั้นพักหนึ่ง จากนั้นก็ดับลงทีละดวง',
    en: 'The two lights came on up almost to the car and stopped. I heard no engine and no tyres on the gravel. They hung there a while, and then they went out, one and then the other.',
  },
  'l.truck.1': {
    th: 'ผมยังย่อตัวอยู่ตรงนั้นตอนที่ได้ยินเสียงเครื่องยนต์จริงๆ เสียงเกียร์ต่ำลากลงมาจากข้างบน ผ่านโค้งที่มีหลักไมล์ลงมา',
    en: 'I was still down there when I heard a real engine, low gear dragging down from above, round the bend with the mile post.',
  },
  'l.truck.2': {
    th: 'กระบะสีน้ำตาลคาดครีมคันเดิม ไฟหน้าดับอยู่ดวงหนึ่งเหมือนเดิม ท้ายรถว่างเปล่า มันชะลอแล้วจอดเทียบข้างผม คนขับเอาแขนซ้ายพาดขอบหน้าต่างออกมาเหมือนเมื่อเย็น',
    en: 'The same brown pickup with the cream stripe, one headlight dark as before, the bed empty. It slowed and stopped beside me, and the driver hung his left arm out of the window as he had that evening.',
  },
  'l.truck.3': { th: 'ขึ้นมาสิ ไอ้หนุ่ม บอกแล้วว่าจะวนกลับมา', en: 'Hop in, bud. Told you I would come back around.' },
  'l.truck.4': {
    th: 'หมวกเขียวใบเดิม เสื้อคลุมผ้าใบตัวเดิม เขายิ้มให้ผมในแสงไฟฉาย เป็นรอยยิ้มที่ค้างอยู่บนหน้าตั้งแต่ก่อนรถจะจอดสนิท และตั้งแต่แสงไฟโดนหน้า เขายังไม่ได้กะพริบตาเลยสักครั้ง ผมยืนห่างจากประตูรถอยู่ช่วงแขนหนึ่ง',
    en: 'The same green cap and the same canvas jacket. He smiled at me in the flashlight, a smile that had been on his face since before the truck stopped, and he had not blinked once since the light touched him. I stood an arm’s length from the door.',
  },
  'l.ask.load': { th: 'ถามเรื่องของท้ายรถ', en: 'Ask about his load' },
  'l.ask.load.me': { th: 'ผมถามว่าของที่บรรทุกมาเมื่อเย็นลงหมดแล้วเหรอ', en: 'I asked whether he had got all of this evening’s load off.' },
  'l.ask.load.r': { th: 'ตู้แช่ไปอยู่บ้านพี่สาวแล้ว อาหารสัตว์ก็เข้ายุ้งเรียบร้อย ท้ายโล่งเลย เห็นไหม', en: "Freezer's at my sister's and the feed's in the barn. Bed's clear, see?" },
  'l.ask.late': { th: 'ถามว่าทำไมมาช้า', en: 'Ask what kept him' },
  'l.ask.late.me': { th: 'ผมบอกว่ารอมาตั้งแต่ก่อนมืด', en: 'I said I had been waiting since before dark.' },
  'l.ask.late.r': { th: 'ยี่สิบนาทีขึ้น ยี่สิบนาทีลง ก็บอกแล้วไง', en: 'Twenty minutes up, twenty minutes down. Like I said.' },
  'l.ask.town': { th: 'ถามเรื่องอู่ซ่อมรถ', en: 'Ask about a garage' },
  'l.ask.town.me': { th: 'ผมถามว่าป่านนี้จะยังมีอู่ที่ไหนเปิดรับรถผมไหม', en: 'I asked if any garage would still be open to take my car at this hour.' },
  'l.ask.town.r': { th: 'อู่ที่ฮาร์โลว์ข้างล่างนั่นเปิดทั้งคืน เดี๋ยวฉันพาลงไปเอง', en: "Garage down in Harlow's open all night. I'll run you down there myself." },
  'l.ask.none': { th: 'ไม่ถามอะไรแล้ว', en: 'Ask nothing more' },
  'l.door.1': { th: 'เอ้า ขึ้นมา หนาวจะตายอยู่แล้ว', en: 'Come on, get in. You’re about froze.' },
  'l.door.2': {
    th: 'เขาเอื้อมไปเปิดประตูฝั่งคนนั่งให้จากข้างใน เบาะว่าง ฮีตเตอร์เป่าลมอุ่นออกมาถึงหน้าผม',
    en: 'He reached across and opened the passenger door from inside. The seat was empty and the heater put warm air against my face.',
  },
  'l.opt.in': { th: 'ขึ้นรถไปกับเขา', en: 'Get in' },
  'l.opt.no': { th: 'บอกว่าจะรออยู่กับรถตัวเอง', en: 'Tell him you will stay with your own car' },
  'l.in.1': {
    th: "ผมขึ้นไปนั่ง ประตูปิดตามหลังเองก่อนที่ผมจะทันเอื้อมไปดึง แล้วกระบะก็ออกตัวลงเขาไปทางที่ผมขับขึ้นมาเมื่อเย็น",
    en: "I climbed in. The door shut behind me before I could reach to pull it, and the truck moved off downhill, the way I had driven up that evening.",
  },
  'ride.1': {
    th: "ในห้องโดยสารอุ่นจนอึดอัด ลมจากฮีตเตอร์มีกลิ่นหินชื้นปนมาด้วย กลิ่นเดียวกับใต้เพิงหิน เขานั่งตัวตรง มือสองข้างจับพวงมาลัยสูงเท่ากันพอดี และยังยิ้มอยู่ ทั้งที่ไม่มีใครให้ยิ้มให้แล้ว",
    en: "The cab was close and too warm, and the air from the heater carried a smell of wet stone, the smell from under the rock shelter. He sat bolt upright with both hands on the wheel at exactly the same height, and he was still smiling, with nobody left to smile at.",
  },
  'ride.2': {
    th: "ถึงโค้งแรก พวงมาลัยหมุนไปเองใต้มือเขา โดยที่มือทั้งสองไม่ได้ขยับตามเลย ผมมองอยู่จนพ้นโค้ง แล้วเขาก็พูดขึ้นมาโดยไม่ได้หันหน้ามา",
    en: "At the first curve the wheel turned by itself under his hands, and neither hand moved with it. I watched until we were through the curve, and then he spoke without turning his head.",
  },
  'ride.3': {
    th: "เป็นประโยคแรกที่เขาพูดกับผมเมื่อตอนเย็น น้ำเสียงเดิม เว้นจังหวะตรงที่เดิม เหมือนเรายังยืนอยู่ข้างถนนตอนที่แดดยังไม่หมด",
    en: "It was the first thing he had said to me that evening, in the same tone, with the pause in the same place, as if we were still standing by the road with the sun not yet down.",
  },
  'ride.opt.ans': { th: "ตอบเขาไปตามเรื่อง", en: "Answer him" },
  'ride.opt.stop': { th: "ขอให้เขาจอดรถ", en: "Ask him to stop the truck" },
  'ride.opt.mute': { th: "ไม่พูดอะไร", en: "Say nothing" },
  'ride.ans': {
    th: "ผมตอบว่าใช่ รถดับ อย่างที่เคยตอบไปแล้วครั้งหนึ่ง เขาพยักหน้าช้าๆ สามที เท่ากับเมื่อเย็นพอดี แล้วก็พูดต่อ",
    en: "I said yes, it quit, as I had already said once. He nodded slowly, three times, exactly as many as that evening, and went on.",
  },
  'ride.stop': {
    th: "ผมบอกว่าขอลงตรงนี้ก็ได้ เดี๋ยวจะเดินกลับไปเอง กระบะไม่ได้ชะลอเลย เขาพยักหน้าช้าๆ สามทีเหมือนคนที่ฟังเข้าใจ แล้วก็พูดต่อ",
    en: "I said he could let me out right here and I would walk back. The truck did not slow at all. He nodded slowly, three times, like a man who has understood, and went on.",
  },
  'ride.mute': {
    th: "ผมไม่ได้ตอบ เขารออยู่นานเท่ากับที่คนเราใช้ตอบคำถามนั้น แล้วพยักหน้าช้าๆ สามทีให้กับคำตอบที่ผมไม่ได้พูด ก่อนจะพูดต่อ",
    en: "I did not answer. He waited as long as a person takes to answer that question, nodded slowly three times at an answer I had not given, and went on.",
  },
  'ride.4': {
    th: "ผมหันไปมองนอกหน้าต่างเพราะไม่อยากมองหน้าเขา ข้างนอกมีแต่ต้นไม้ที่วิ่งผ่านแสงไฟหน้าดวงเดียว จนกระทั่งมีอะไรบางอย่างสะท้อนแสงอยู่บนไหล่ทางข้างหน้า",
    en: "I turned to the window so as not to look at him. Outside there were only trees running through the light of the one headlight, until something on the shoulder ahead gave the light back.",
  },
  'ride.5': {
    th: "เป็นรถเก๋งสีเทาจอดเปิดฝากระโปรงอยู่บนไหล่ทาง รถของผมเอง ทั้งที่เราขับลงเขาจากมันมาได้หลายนาทีแล้ว กระบะแล่นผ่านไปโดยไม่ชะลอ",
    en: "A grey sedan on the shoulder with its hood up. My own car, though we had been driving downhill away from it for some minutes. The truck went by without slowing.",
  },
  'ride.6': {
    th: "อีกสามโค้งถัดมาเราก็ผ่านมันอีกครั้ง ครั้งนี้ไฟเพดานในรถเปิดอยู่ และมีคนนั่งอยู่ที่เบาะคนขับ หันหน้าตามกระบะมาจนสุดคอ",
    en: "Three curves later we passed it again. This time the dome light was on, and someone sat in the driver’s seat, whose head turned after the truck as far as the neck would go.",
  },
  'ride.opt.door': { th: "เปิดประตูกระโดดลง", en: "Open the door and jump" },
  'ride.opt.still': { th: "นั่งนิ่งๆ ไม่ทำอะไร", en: "Sit still and do nothing" },
  'ride.door': {
    th: "ผมเอื้อมไปหาที่เปิดประตู มือลูบเจอแต่แผงประตูเรียบๆ ตรงที่ควรจะมีมือจับไม่มีอะไรอยู่เลย ไม่มีแม้แต่รอยสกรู เหมือนประตูบานนี้ไม่เคยถูกทำมาให้เปิดจากข้างใน",
    en: "I reached for the door handle. My hand found only a smooth panel. Where the handle ought to be there was nothing, not so much as a screw hole, as if this door had never been made to open from the inside.",
  },
  'ride.still': {
    th: "ผมเอามือวางบนเข่าแล้วนั่งนับโค้งไปเรื่อยๆ จนสังเกตว่าเสียงเครื่องยนต์หายไปตั้งแต่เมื่อไรก็ไม่รู้ รถยังแล่นอยู่ แต่ในห้องโดยสารเหลือแค่เสียงเขาหายใจ ซึ่งเข้าออกไม่ตรงกับจังหวะที่หน้าอกเขาขยับ",
    en: "I put my hands on my knees and counted curves, until I noticed the engine had stopped making any sound, I could not say when. The truck was still moving, and all that was left in the cab was his breathing, which went in and out of time with the rise of his chest.",
  },
  'ride.7': {
    th: "ในแสงจากหน้าปัด เขาหันหน้ามาหาผมเต็มๆ เป็นครั้งแรกตั้งแต่ออกรถ รอยยิ้มยังอยู่ที่เดิม แต่กว้างกว่าที่ปากของคนจะกว้างได้ แล้วไฟหน้าดวงที่เหลืออยู่ก็ดับลง",
    en: "In the glow of the dash he turned his face full to me for the first time since we set off. The smile was where it had been, and wider than a person’s mouth goes. Then the one headlight went out.",
  },
  'l.no.1': {
    th: 'ผมบอกว่าขอบคุณ แต่จะรออยู่กับรถจนเช้า รอยยิ้มของเขาไม่เปลี่ยนเลยสักนิด เขานั่งมองผมอยู่อย่างนั้นโดยไม่กะพริบตา แล้วก็พูดอีกครั้ง',
    en: 'I said thanks, but I would wait with the car till morning. His smile did not change at all. He sat looking at me without a blink, and then he said it again.',
  },
  'l.no.2': {
    th: 'ประโยคเดิมทุกคำ ขึ้นเสียงตรงคำเดิม ผมถอยหลังไปจนหลังชนรถตัวเอง กระบะคันนั้นไม่ได้ออกรถ และไม่ได้ดับเครื่อง',
    en: 'The same sentence, word for word, the rise on the same word. I backed up until I hit my own car. The truck did not pull away, and it did not shut off.',
  },

  // ---- items ----
  'it.flashlight': { th: 'ไฟฉาย', en: 'Flashlight' },
  'it.flashlight.d': { th: 'ไฟฉายกระบอกเหล็กจากช่องเก็บของหน้ารถ แสงสีเหลือง ส่องได้ไกลราวสิบก้าว', en: 'A steel flashlight from the glovebox. Yellow light, good for about ten paces.' },
  'it.polaroid': { th: 'รูปโพลารอยด์สี่ใบ', en: 'Four Polaroids' },
  'it.polaroid.d': { th: 'รูปจากรถที่จอดทิ้งไว้ตรงจุดชมวิว ถ่ายลานกรวดจากมุมเดียวกันทั้งสี่ใบ ตั้งแต่แดดยังดีจนมืด', en: 'From the wagon left at the overlook. All four show the gravel lot from the same spot, from good daylight to dark.' },
  'it.flyer': { th: 'ใบประกาศคนหาย', en: 'Missing-person flyer' },
  'it.flyer.d': { th: 'ชายเสื้อลายสก็อต รถเสียบนทางหลวงเคาน์ตี้หมายเลข 9 เขาโทรบอกภรรยาจากตู้ฉุกเฉินว่ามีคนขับรถผ่านมาและจะวนกลับมารับ', en: 'A man in a plaid shirt whose car broke down on County Route 9. He told his wife from the emergency phone that a passing driver was coming back around for him.' },
  'it.logpage': { th: 'หน้าสมุดลงชื่อ', en: 'A page of the trail register' },
  'it.logpage.d': { th: 'ลายมือหลายคน หลายปี คนหนึ่งเขียนว่าถ้าเห็นอะไรยืนอยู่ตอนกลางคืน อย่าส่องไฟใส่ ให้ดับไฟแล้วอยู่เฉยๆ อีกคนเขียนว่ามันเรียกด้วยเสียงของคนสุดท้ายที่คุยกับเรา', en: 'Several hands over many years. One wrote: if you see something standing there at night, keep your light off it, switch off and hold still. Another: it calls in the voice of the last person you talked to.' },
  'it.keys': { th: 'พวงกุญแจรถ', en: 'A ring of car keys' },
  'it.keys.d': { th: 'พวงบนสุดจากกองใต้เพิงหิน ป้ายหนังปั๊มตราร้านอาหารสัตว์ในฮาร์โลว์ กุญแจเป็นของรถกระบะ', en: 'The top ring from the heap under the rock shelter. The leather tag is stamped with a Harlow feed store, and the key is for a pickup truck.' },

  // ---- puzzles ----
  'pz.radio': { th: 'วิทยุ', en: 'The radio' },
  'pz.radio.p': { th: 'ตั้งเลขคลื่น AM สี่หลัก เลขอยู่บนสติกเกอร์ข้างพวงมาลัย', en: 'Set the four figures of the AM station. They are on the sticker beside the wheel.' },
  'pz.radio.1': {
    th: 'เสียงซ่าแหวกออก มีเพลงคันทรีเล่นอยู่ครึ่งท่อน แล้วผู้ชายเสียงแหบๆ ก็เข้ามาอ่านประกาศของเคาน์ตี้ด้วยน้ำเสียงของคนที่อ่านมันทุกเย็น',
    en: 'The static parted on half a verse of a country song, and then a hoarse man came on to read the county notices in the voice of someone who reads them every evening.',
  },
  'pz.radio.2': {
    th: 'สำนักงานนายอำเภอฮาร์โลว์เคาน์ตี้ขอเตือนผู้ใช้ทางหลวงหมายเลข 9 ช่วงเหนือหลักไมล์ 210 ขึ้นไป หลังพระอาทิตย์ตกไม่ควรจอดรับผู้โดยสารข้างทาง และไม่ควรขึ้นรถที่จอดรับ',
    en: 'The Harlow County Sheriff’s Office reminds drivers on Route 9 above mile post 210: after sundown, do not stop for anyone at the roadside, and do not accept a ride from anyone who stops.',
  },
  'pz.radio.3': {
    th: 'หากรถขัดข้อง ให้อยู่ในรถ ล็อกประตู ดับไฟ และรอจนสว่าง เจ้าหน้าที่ทางหลวงจะออกตรวจเส้นทางตอนหกโมงเช้า จากนั้นเพลงก็กลับมา แล้วเสียงซ่าก็กลบไปอีก',
    en: 'If your vehicle fails, stay in it, lock the doors, put out your lights and wait for daylight. The road crew drives the route at six in the morning. Then the song came back, and the static closed over it.',
  },
  'pz.fuse': { th: 'ฟิวส์สตาร์ต', en: 'The starter fuse' },
  'pz.fuse.p': { th: 'เรียงขั้นตอนตามที่คู่มือในช่องเก็บของหน้ารถบอกไว้', en: 'Put the steps in the order the manual in the glovebox gives.' },
  'pz.fuse.a': { th: 'ถอดขั้วลบแบตเตอรี่', en: 'Negative terminal off' },
  'pz.fuse.b': { th: 'ดึงฟิวส์ตัวเก่าออก', en: 'Pull the old fuse' },
  'pz.fuse.c': { th: 'เสียบฟิวส์ตัวใหม่', en: 'Seat the new fuse' },
  'pz.fuse.d': { th: 'ต่อขั้วลบกลับ', en: 'Negative terminal back on' },
  'pz.fuse.1': {
    th: 'ฟิวส์ตัวเก่าดำเป็นตอตะโก ผมเสียบตัวสำรองลงไป ต่อขั้วแบต แล้วเข้าไปบิดกุญแจ เครื่องหมุนได้หนึ่งรอบเต็มๆ จนผมเกือบจะร้องออกมา',
    en: 'The old fuse was burnt black. I seated the spare, put the terminal back and went and turned the key. The engine went round once, a whole turn, and I nearly shouted.',
  },
  'pz.fuse.2': {
    th: 'แล้วมันก็เงียบไป บิดอีกกี่ครั้งก็ได้ยินแค่เสียงคลิกเดียว อย่างน้อยผมก็รู้แล้วว่าไม่ใช่เรื่องที่จะแก้ได้เองริมถนน',
    en: 'Then it quit, and every turn of the key after that got one click. At least I knew now that it was not a thing I could fix at the roadside.',
  },
  'pz.photos': { th: 'รูปโพลารอยด์', en: 'The Polaroids' },
  'pz.photos.p': { th: 'เรียงรูปสี่ใบตามเวลาที่ถ่าย จากสว่างที่สุดไปมืดที่สุด', en: 'Put the four pictures in the order they were taken, brightest first, darkest last.' },
  'pz.photos.a': { th: 'แดดบ่ายเต็มลาน เงาสั้น', en: 'Afternoon sun across the lot, short shadows' },
  'pz.photos.b': { th: 'แดดเย็นสีส้ม เงาต้นไม้ทอดข้ามกรวด', en: 'Orange evening sun, tree shadows across the gravel' },
  'pz.photos.c': { th: 'ฟ้าเหลือแถบส้มแถบเดียว ลานเป็นสีเทา', en: 'One orange band left in the sky, the lot gone grey' },
  'pz.photos.d': { th: 'มืดสนิท มีแต่แสงแฟลช', en: 'Full dark, lit by the flash alone' },
  'pz.photos.1': {
    th: 'พอเรียงตามแสงแล้วถึงเห็นว่าทุกใบมีคนยืนอยู่ตรงแนวต้นไม้ ใบแรกเป็นแค่ขีดสีซีดๆ ไกลๆ ใบถัดมาขยับเข้ามาใกล้ขึ้นทีละหน่อย',
    en: 'In order of the light it shows: someone is standing at the tree line in every one. In the first it is a pale stroke a long way off, and in each one after it has come a little nearer.',
  },
  'pz.photos.2': {
    th: 'ในใบสุดท้ายแสงแฟลชจับได้เต็มตัว มันยืนอยู่ข้างรถสเตชันแวกอน ใส่เสื้อกันลมสีแดง ตัวเดียวกับที่แขนเสื้อโผล่เข้ามาตรงขอบรูปทุกใบ ซึ่งเป็นแขนของคนที่ถือกล้อง',
    en: 'In the last one the flash has all of it. It is standing beside the station wagon in a red windbreaker, the same one whose sleeve shows at the edge of every picture, on the arm of whoever held the camera.',
  },
  'pz.flyer': { th: 'ประกาศที่ถูกฉีก', en: 'The torn notice' },
  'pz.flyer.p': { th: 'สลับชิ้นกระดาษจนประกาศกลับมาเป็นแผ่นเดียว', en: 'Swap the pieces until the notice is one sheet again.' },
  'pz.flyer.1': {
    th: 'เป็นประกาศคนหาย ผู้ชายเสื้อลายสก็อต อายุสี่สิบเอ็ด รถของเขาถูกพบจอดอยู่บนไหล่ทางหลวงหมายเลข 9 ประตูล็อกทุกบาน',
    en: 'It is a missing-person notice. A man in a plaid shirt, forty-one. His car was found on the shoulder of Route 9 with every door locked.',
  },
  'pz.flyer.2': {
    th: 'บรรทัดท้ายสุดบอกว่า ครั้งสุดท้ายเขาโทรหาภรรยาจากโทรศัพท์ฉุกเฉิน เล่าว่ารถเสีย และมีคนขับรถผ่านมาบอกว่าจะวนกลับมารับ ผมพับกระดาษใส่กระเป๋า',
    en: 'The last lines say he called his wife from the emergency phone. He told her the car had broken down and that a passing driver had promised to come back around for him. I folded the sheet into my pocket.',
  },
  'pz.register': { th: 'กล่องสมุดลงชื่อ', en: 'The register box' },
  'pz.register.p': { th: 'รหัสสามหลัก คือเลขบนหลักไมล์ที่ใกล้ที่สุด ซึ่งปักอยู่ตรงโค้งข้างล่าง', en: 'Three figures: the number on the nearest mile post, the one at the bend just below.' },
  'pz.register.1': {
    th: 'ในกล่องมีสมุดปกแข็งบวมน้ำ ครึ่งเล่มแรกเป็นชื่อคนกับวันที่ตามปกติ แต่หน้าหลังๆ ไม่มีใครลงชื่อ มีแต่ข้อความที่คนเขียนทิ้งไว้ให้คนที่มาทีหลัง',
    en: 'The box holds a swollen hardback book. The first half is names and dates, as it should be. Nobody signed the later pages. People used them to leave word for whoever came next.',
  },
  'pz.register.2': {
    th: 'ลายมือดินสอของใครคนหนึ่งเขียนว่า รอรถลากตั้งแต่บ่ายสาม ถ้าเห็นอะไรยืนอยู่ตอนกลางคืน อย่าส่องไฟใส่ ดับไฟแล้วอยู่เฉยๆ มันจะเดินผ่านไปเอง',
    en: 'One hand, in pencil: Waiting on a tow since three. If you see something standing there at night, keep your light off it. Switch off and hold still and it goes on by.',
  },
  'pz.register.3': {
    th: 'ถัดลงมาเป็นปากกาคนละสี คนละลายมือ เขียนว่า มันเรียกด้วยเสียงของคนสุดท้ายที่คุยกับเรา พูดได้แต่คำที่คนนั้นเคยพูด ผมฉีกหน้านั้นเก็บไว้',
    en: 'Under it, another pen and another hand: It calls in the voice of the last person you talked to. It only has the words that person said. I tore the page out and kept it.',
  },

  // ---- game overs: what happened ----
  'over.voice.1': {
    th: 'ทางเดินแคบเกินกว่าที่รถคันไหนจะเข้ามาได้ตั้งแต่แรก คุณเดินตามเสียงเข้าไปราวสี่สิบก้าว แล้วเสียงนั้นก็ดังขึ้นจากข้างหลัง',
    en: 'The trail was too narrow for any truck to begin with. You followed the voice some forty paces in, and then it spoke from behind you.',
  },
  'over.voice.2': {
    th: 'สิ่งที่ใช้เสียงของเวดรออยู่ข้างทางตั้งแต่ก้าวที่สิบ ไฟฉายของคุณถูกพบในอีกสองวันต่อมา ยังเปิดค้างอยู่บนกองใบไม้',
    en: 'What was using Wade’s voice had been beside the path since your tenth step. Your flashlight was found two days later, still switched on in the leaves.',
  },
  'over.shine.1': {
    th: 'คุณส่องไฟใส่มัน มันจึงรู้ว่าคุณอยู่ตรงไหน และรู้ว่าคุณเห็นมันแล้ว',
    en: 'You put the light on it, so it knew where you were, and knew that you had seen it.',
  },
  'over.shine.2': {
    th: 'มันก้าวข้ามระยะสิบก้าวมาถึงตัวคุณในก้าวเดียว กุญแจรถของคุณไปอยู่บนสุดของกองใต้เพิงหิน',
    en: 'It crossed the ten paces to you in one stride. Your car keys went on top of the heap under the rock shelter.',
  },
  'over.double.1': {
    th: 'คนที่ยืนโบกมืออยู่ข้างรถไม่ใช่คนที่มาช่วย มันใส่เสื้อของคุณ สูงเท่าคุณ แต่หน้าของมันยังทำไม่เสร็จ',
    en: 'The one waving beside the car had not come to help. It wore your jacket and stood your height, and its face was not finished.',
  },
  'over.double.2': {
    th: 'คุณเดินลงไปหามันเอง เช้าวันต่อมามีคนเห็นผู้ชายใส่แจ็กเก็ตยีนส์ยืนโบกรถอยู่ริมทางหลวงหมายเลข 9',
    en: 'You walked down to it yourself. The next morning a man in a denim jacket was seen at the side of Route 9, waving at cars.',
  },
  'over.lights.1': {
    th: 'ไฟสองดวงนั้นไม่ได้ติดอยู่กับรถคันไหน ไม่มีเครื่องยนต์ ไม่มีล้อ มีแต่มือสีดำยาวๆ สองข้างที่ถือมันไว้ในระดับเดียวกับไฟหน้ารถ',
    en: 'The two lights were not on any vehicle. There was no engine and there were no wheels, only two long black hands holding them at the height of headlights.',
  },
  'over.lights.2': {
    th: 'กระบะของเวดมีไฟหน้าดวงเดียว และเขาบอกว่าจะลงมาจากข้างบน คุณบอกให้มันรู้เองว่าคุณยืนอยู่ตรงไหน',
    en: 'Wade’s truck had one headlight, and he said he would come down from above. You showed it where you were standing yourself.',
  },
  'over.ride.1': {
    th: 'คนที่ขับกระบะกลับมาไม่ใช่เวด ไฟหน้าดวงที่ดับย้ายจากฝั่งคนขับมาอยู่ฝั่งคนนั่ง และเขาบอกว่าฮาร์โลว์อยู่ข้างล่าง ทั้งที่เมืองนั้นอยู่ข้างบน',
    en: 'The man who drove the truck back was not Wade. The dead headlight had moved from the driver’s side to the passenger’s, and he put Harlow down below, when the town is up top.',
  },
  'over.ride.2': {
    th: 'คุณขึ้นรถไปกับมัน กระบะคันนั้นถูกพบจอดอยู่ที่ปั๊มในฮาร์โลว์ตอนเช้า เบาะคนนั่งมีรอยเปียก ส่วนรถของคุณยังจอดอยู่บนไหล่ทาง',
    en: 'You got in with it. The truck was found at the gas station in Harlow in the morning with a wet mark on the passenger seat, and your car was still on the shoulder.',
  },

  // ---- endings ----
  'end.good.t': { th: 'หกโมงเช้า', en: 'Six in the morning' },
  'end.good.1': {
    th: 'ผมเข้าไปนั่งในรถ ล็อกประตูทั้งสี่บาน ดับไฟฉาย แล้วไม่ทำอะไรอีกเลย ตามที่ผู้ชายในวิทยุอ่านไว้เมื่อตอนเย็น และตามที่ใครหลายคนเขียนทิ้งไว้ในสมุดเล่มนั้น',
    en: 'I got into the car, locked all four doors, put out the flashlight and did nothing else, as the man on the radio had read out that evening and as several people had written in that book.',
  },
  'end.good.2': {
    th: 'กระบะจอดเดินเบาอยู่ข้างรถผมทั้งคืน ไม่มีใครลงมา ไม่มีใครเคาะกระจก พอฟ้าเริ่มเป็นสีเทา มันก็ออกรถลงเขาไปโดยไม่เปิดไฟ',
    en: 'The truck idled beside my car all night. Nobody got out and nobody knocked on the glass. When the sky began to go grey it pulled away downhill with no lights on.',
  },
  'end.good.3': {
    th: 'หกโมงสี่สิบ รถบรรทุกสีส้มของหมวดทางหลวงขึ้นมาจอดข้างหลัง คนขับเคาะกระจกแล้วถามว่าผมขึ้นรถของใครเมื่อคืนหรือเปล่า พอผมส่ายหน้า เขาก็ไม่ถามอะไรอีก',
    en: 'At six forty an orange road crew truck pulled in behind me. The driver knocked on the glass and asked if I had taken a ride from anyone in the night. I shook my head, and he asked nothing more.',
  },
  'end.normal.t': { th: 'เดินถึงฮาร์โลว์', en: 'On foot to Harlow' },
  'end.normal.1': {
    th: 'ผมไม่ได้ขึ้นรถ แต่ก็อยู่ข้างกระบะคันนั้นต่อไปไม่ไหว ผมออกเดินขึ้นเขาไปตามไหล่ทางโดยไม่เปิดไฟฉาย เสียงเครื่องยนต์เดินเบาตามหลังมาห่างๆ อยู่นาน แล้วก็หายไปเอง',
    en: 'I did not get in, and I could not stay beside that truck either. I started up the mountain along the shoulder with the flashlight off. The idling engine followed a long way behind for a long time, and then it was not there.',
  },
  'end.normal.2': {
    th: 'ผมถึงฮาร์โลว์ตอนฟ้าสาง ที่ปั๊มน้ำมันปากทางเข้าเมืองมีกระบะสีน้ำตาลคาดครีมจอดอยู่ข้างหัวจ่าย ตู้แช่กับกระสอบอาหารสัตว์ยังอยู่เต็มท้ายใต้ผ้าใบสีฟ้า',
    en: 'I reached Harlow at first light. At the gas station where the town begins, a brown pickup with a cream stripe stood by the pumps, the freezer and the feed sacks still stacked in the bed under the blue tarp.',
  },
  'end.normal.3': {
    th: 'เด็กปั๊มบอกว่ารถคันนั้นจอดอยู่อย่างนั้นตั้งแต่เย็นวาน ประตูคนขับเปิดค้าง กุญแจไม่อยู่ และยังไม่มีใครเห็นเวดเลยตั้งแต่ตอนนั้น',
    en: 'The attendant said it had stood like that since yesterday evening, the driver’s door open and the key gone, and that nobody had seen Wade since.',
  },
  'end.bad.t': { th: 'รถที่ล็อกจากข้างใน', en: 'Locked from the inside' },
  'end.bad.1': {
    th: 'ผมไม่ได้ขึ้นรถ ผมกลับเข้าไปนั่งในรถตัวเองแล้วเปิดไฟฉายส่องกระบะคันนั้นไว้ทั้งคืน เพราะคิดว่าตราบใดที่ยังมองเห็นมัน มันก็ทำอะไรผมไม่ได้',
    en: 'I did not get in. I went back to my own car and kept the flashlight on that truck all night, thinking that as long as I could see it, it could do nothing to me.',
  },
  'end.bad.2': {
    th: 'ตอนเช้า ตำรวจทางหลวงพบรถเก๋งสีเทาจอดอยู่บนไหล่ทาง ประตูล็อกจากข้างในทั้งสี่บาน กระจกเป็นฝ้าขาวทุกบาน บนเบาะคนขับมีไฟฉายกระบอกหนึ่งที่ถ่านหมดแล้ว และไม่มีใครอยู่ในรถ',
    en: 'In the morning a state trooper found a grey sedan on the shoulder with all four doors locked from the inside and every window fogged white. On the driver’s seat lay a flashlight with dead batteries, and nobody was in the car.',
  },
  'end.over.t': { th: 'เทปหยุดตรงนี้', en: 'The tape stops here' },
  'end.over.1': { th: 'ภาพค้างอยู่อย่างนั้น ส่วนม้วนเทปยังหมุนต่อไป', en: 'The picture stays where it is, and the reel goes on turning.' },
};
