/* =========================================================
   Aurelia Concert Hall — ข้อมูลการแสดง
   แก้ไข/เพิ่มการแสดงได้ที่ไฟล์นี้ไฟล์เดียว
   ========================================================= */

const CATEGORIES = {
  classical: 'คลาสสิก',
  jazz: 'แจ๊ส',
  thai: 'ดนตรีไทย',
  crossover: 'ครอสโอเวอร์',
  family: 'ครอบครัว',
};

const HALLS = {
  main: 'Main Hall',
  chamber: 'Chamber Hall',
};

/* ราคาบัตรแต่ละโซน (บาท) */
const PRICE_PRESETS = {
  gala:     { vip: 6500, premium: 4500, standard: 2800, balcony: 1500 },
  premium:  { vip: 4500, premium: 3200, standard: 1800, balcony: 900 },
  standard: { vip: 3200, premium: 2400, standard: 1400, balcony: 700 },
  chamber:  { vip: 2200, premium: 1600, standard: 1000, balcony: 500 },
  family:   { vip: 1800, premium: 1200, standard: 800,  balcony: 400 },
};

const EVENTS = [
  {
    id: 'chopin-nocturne',
    title: 'โชแปงยามค่ำคืน: เปียโนรีไซทัล',
    performer: 'ธนพร วงศ์ศิลป์ — เปียโน',
    category: 'classical',
    date: '2026-12-06T19:30:00+07:00',
    duration: '1 ชั่วโมง 40 นาที (มีพักครึ่ง)',
    hall: 'chamber',
    art: 3, glyph: '𝄞',
    prices: PRICE_PRESETS.chamber,
    description: 'ค่ำคืนแห่งความละเมียดละไมกับบทเพลงนอคเทิร์นและบัลลาดของเฟรเดริก โชแปง ถ่ายทอดผ่านปลายนิ้วของนักเปียโนไทยผู้คว้ารางวัลจากเวทีนานาชาติ ในห้องแสดงขนาดอบอุ่นที่ให้คุณได้ยินทุกรายละเอียดของเสียง',
    program: [
      'Chopin — Nocturne in E-flat major, Op. 9 No. 2',
      'Chopin — Ballade No. 1 in G minor, Op. 23',
      'Chopin — Fantaisie-Impromptu, Op. 66',
      'Chopin — Piano Sonata No. 2 in B-flat minor, Op. 35',
    ],
  },
  {
    id: 'blue-velvet-jazz',
    title: 'Jazz at Aurelia: Blue Velvet Night',
    performer: 'Aurelia Jazz Collective',
    category: 'jazz',
    date: '2026-12-13T20:00:00+07:00',
    duration: '2 ชั่วโมง',
    hall: 'main',
    art: 2, glyph: '♫',
    prices: PRICE_PRESETS.standard,
    description: 'ปล่อยใจไปกับเสียงแซกโซโฟนนุ่มลึกและจังหวะสวิงสุดคลาสสิก บิ๊กแบนด์ 18 ชิ้นของออเรเลียนำบทเพลงแจ๊สอมตะจากยุคทองมาเรียบเรียงใหม่อย่างมีสไตล์',
    program: [
      'Take the "A" Train',
      'In a Sentimental Mood',
      'Autumn Leaves',
      'Sing, Sing, Sing',
      'บทเพลงไทยเรียบเรียงในสไตล์แจ๊ส',
    ],
  },
  {
    id: 'nutcracker-christmas',
    title: 'The Nutcracker & เพลงคริสต์มาสแห่งความสุข',
    performer: 'Aurelia Philharmonic Orchestra & Aurelia Youth Choir',
    category: 'family',
    date: '2026-12-19T18:00:00+07:00',
    duration: '1 ชั่วโมง 50 นาที (มีพักครึ่ง)',
    hall: 'main',
    art: 1, glyph: '❄',
    prices: PRICE_PRESETS.premium,
    description: 'ต้อนรับเทศกาลแห่งความสุขกับบทเพลงจากบัลเลต์ The Nutcracker ของไชคอฟสกี ต่อด้วยเพลงคริสต์มาสที่ทุกคนร้องตามได้ โดยวงประสานเสียงเยาวชนกว่า 60 ชีวิต เหมาะสำหรับทุกคนในครอบครัว',
    program: [
      'Tchaikovsky — The Nutcracker Suite, Op. 71a',
      'Leroy Anderson — Sleigh Ride',
      'Christmas Carols Sing-Along',
      'Handel — "Hallelujah" Chorus from Messiah',
    ],
  },
  {
    id: 'new-year-gala',
    title: 'New Year\'s Eve Gala: บทเพลงแห่งความปีติ',
    performer: 'Aurelia Philharmonic Orchestra & Chorus',
    category: 'classical',
    date: '2026-12-31T20:00:00+07:00',
    duration: '2 ชั่วโมง 30 นาที',
    hall: 'main',
    art: 5, glyph: '✦',
    prices: PRICE_PRESETS.gala,
    description: 'ส่งท้ายปีเก่าต้อนรับปีใหม่อย่างยิ่งใหญ่ด้วยซิมโฟนีหมายเลข 9 ของเบโธเฟน พร้อมนักร้องประสานเสียงกว่า 120 คน และเคาต์ดาวน์ร่วมกันใต้เพดานพีระมิดของ Main Hall พร้อมแชมเปญต้อนรับสำหรับผู้ถือบัตร VIP',
    program: [
      'Johann Strauss II — Overture to Die Fledermaus',
      'Beethoven — Symphony No. 9 in D minor, Op. 125 "Choral"',
      'Countdown & Auld Lang Syne',
    ],
  },
  {
    id: 'siam-sonority',
    title: 'มหาดุริยางค์ไทย: สยามสำเนียง',
    performer: 'วงดนตรีไทยออเรเลีย ร่วมกับ Aurelia Philharmonic',
    category: 'thai',
    date: '2027-01-16T19:00:00+07:00',
    duration: '2 ชั่วโมง (มีพักครึ่ง)',
    hall: 'main',
    art: 4, glyph: '❀',
    prices: PRICE_PRESETS.premium,
    description: 'การบรรจบกันของวงปี่พาทย์และวงซิมโฟนีออร์เคสตรา นำเพลงไทยเดิมอันทรงคุณค่ามาเรียบเรียงใหม่อย่างวิจิตร สะท้อนเอกลักษณ์ของเสียงสยามบนเวทีระดับโลก',
    program: [
      'โหมโรงมหาราช (เรียบเรียงสำหรับวงซิมโฟนี)',
      'ลาวดวงเดือน',
      'เขมรไทรโยค',
      'ค้างคาวกินกล้วย — เดี่ยวระนาดเอก',
      'สยามานุสสติ — ฟินาเล่',
    ],
  },
  {
    id: 'film-music',
    title: 'Cinema Symphony: มนต์เสน่ห์เพลงภาพยนตร์',
    performer: 'Aurelia Pops Orchestra',
    category: 'crossover',
    date: '2027-01-30T19:30:00+07:00',
    duration: '2 ชั่วโมง (มีพักครึ่ง)',
    hall: 'main',
    art: 2, glyph: '★',
    prices: PRICE_PRESETS.standard,
    description: 'ย้อนรำลึกช่วงเวลาอันน่าจดจำบนจอเงินผ่านบทเพลงประกอบภาพยนตร์ระดับตำนาน บรรเลงสดโดยวงออร์เคสตราเต็มรูปแบบ พร้อมระบบแสงที่ออกแบบพิเศษสำหรับค่ำคืนนี้',
    program: [
      'บทเพลงธีมภาพยนตร์ผจญภัยแห่งอวกาศ',
      'ชุดเพลงภาพยนตร์แฟนตาซีเวทมนตร์',
      'ชุดเพลงจากภาพยนตร์ไทยคลาสสิก',
      'บทเพลงรักจากภาพยนตร์ฮอลลีวูดยุคทอง',
    ],
  },
  {
    id: 'valentine-strings',
    title: 'วาเลนไทน์ ณ ออเรเลีย: Love Songs & Strings',
    performer: 'Aurelia String Ensemble feat. ภัทรา จันทร์เพ็ญ',
    category: 'crossover',
    date: '2027-02-14T19:30:00+07:00',
    duration: '1 ชั่วโมง 45 นาที',
    hall: 'main',
    art: 1, glyph: '♥',
    prices: PRICE_PRESETS.premium,
    description: 'ค่ำคืนแห่งความรักกับบทเพลงรักอมตะทั้งไทยและสากล ขับร้องโดยนักร้องเสียงทรงพลัง พร้อมวงเครื่องสายที่จะทำให้หัวใจคุณพองโต',
    program: [
      'Elgar — Salut d\'Amour',
      'Massenet — Méditation from Thaïs',
      'เพลงรักไทยอมตะ (เรียบเรียงสำหรับเครื่องสาย)',
      'Medley บทเพลงรักสากล',
    ],
  },
  {
    id: 'mahler-5',
    title: 'มาห์เลอร์: ซิมโฟนีหมายเลข 5',
    performer: 'Aurelia Philharmonic Orchestra',
    category: 'classical',
    date: '2027-02-27T19:30:00+07:00',
    duration: '1 ชั่วโมง 50 นาที (มีพักครึ่ง)',
    hall: 'main',
    art: 5, glyph: '𝄞',
    prices: PRICE_PRESETS.premium,
    description: 'จากเสียงทรัมเป็ตแห่งการไว้อาลัย สู่ท่อน Adagietto อันลือลั่น และฟินาเล่ที่เปี่ยมด้วยความหวัง ซิมโฟนีบทนี้คือการเดินทางทางอารมณ์ที่ทรงพลังที่สุดบทหนึ่งในประวัติศาสตร์ดนตรี',
    program: [
      'Mozart — Piano Concerto No. 23 in A major, K. 488',
      'Mahler — Symphony No. 5 in C-sharp minor',
    ],
  },
  {
    id: 'peter-wolf',
    title: 'นิทานดนตรี: ปีเตอร์กับหมาป่า',
    performer: 'Aurelia Philharmonic Orchestra — คอนเสิร์ตครอบครัว',
    category: 'family',
    date: '2027-03-13T14:00:00+07:00',
    duration: '1 ชั่วโมง 10 นาที',
    hall: 'main',
    art: 3, glyph: '♪',
    prices: PRICE_PRESETS.family,
    description: 'พาเด็ก ๆ ทำความรู้จักเครื่องดนตรีแต่ละชนิดผ่านนิทานดนตรีสุดคลาสสิกของโปรโคเฟียฟ เล่าเรื่องเป็นภาษาไทย พร้อมกิจกรรมทดลองเล่นเครื่องดนตรีที่โถงต้อนรับก่อนการแสดง',
    program: [
      'Prokofiev — Peter and the Wolf, Op. 67 (บรรยายภาษาไทย)',
      'Britten — The Young Person\'s Guide to the Orchestra',
    ],
  },
  {
    id: 'afternoon-quartet',
    title: 'สตริงควอร์เต็ตยามบ่าย',
    performer: 'Aurelia String Quartet',
    category: 'classical',
    date: '2027-03-27T15:00:00+07:00',
    duration: '1 ชั่วโมง 30 นาที',
    hall: 'chamber',
    art: 4, glyph: '♩',
    prices: PRICE_PRESETS.chamber,
    description: 'บ่ายวันเสาร์อันผ่อนคลายกับดนตรีเชมเบอร์ชั้นเยี่ยม พร้อมชาและขนมยามบ่ายจาก The Gilded Lounge สำหรับผู้ถือบัตรทุกท่าน',
    program: [
      'Haydn — String Quartet Op. 76 No. 3 "Emperor"',
      'Debussy — String Quartet in G minor, Op. 10',
      'Dvořák — String Quartet No. 12 "American"',
    ],
  },
];

/* โซนที่นั่ง: แถว และจำนวนที่นั่งต่อบล็อก (ซ้าย / กลาง / ขวา) */
const ZONES = {
  vip:      { name: 'VIP',          color: '#D4AF37' },
  premium:  { name: 'พรีเมียม',      color: '#d98b5b' },
  standard: { name: 'มาตรฐาน',       color: '#b8a993' },
  balcony:  { name: 'ระเบียงชั้นบน',  color: '#8fa59a' },
};

const SEAT_LAYOUT = [
  { zone: 'vip',      rows: ['A', 'B', 'C', 'D'],          blocks: [3, 10, 3] },
  { zone: 'premium',  rows: ['E', 'F', 'G', 'H', 'J'],     blocks: [4, 12, 4] },
  { zone: 'standard', rows: ['K', 'L', 'M', 'N', 'P'],     blocks: [5, 12, 5] },
  { zone: 'balcony',  rows: ['AA', 'BB', 'CC'],            blocks: [5, 14, 5] },
];

const SERVICE_FEE = 30;   // ค่าธรรมเนียมต่อใบ (บาท)
const MAX_SEATS = 8;      // จองได้สูงสุดต่อครั้ง
