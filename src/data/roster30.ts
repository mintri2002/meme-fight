import type {
  BodySpec,
  FighterDef,
  FighterGroup,
  FighterId,
  FighterPalette,
  HeadSpec,
  MoveDef,
  MoveId,
  ProjectileDef,
  WeaponId,
} from './types.ts';
import {
  makeSkillMove,
  makeSupMove,
  makeUltMove,
  type SkillArch,
  type SupArch,
  type UltArch,
} from './roster50.ts';

type Batch2Id =
  | 'yusuf_dikec'
  | 'ishowspeed'
  | 'pedro_raccoon'
  | 'cappuccino_assassino'
  | 'brr_patapim'
  | 'john_pork'
  | 'banana_cat'
  | 'pesto_penguin'
  | 'capybara'
  | 'polite_cat'
  | 'bongo_cat'
  | 'suspicious_dog'
  | 'smurf_cat'
  | 'el_gato'
  | 'pikachu_surprised'
  | 'cj_gta'
  | 'homer_simpson'
  | 'tom_jerry'
  | 'mr_incredible'
  | 'anya_forger'
  | 'drake'
  | 'leo_dicaprio'
  | 'rick_astley'
  | 'bully_maguire'
  | 'mr_bean'
  | 'walter_white'
  | 'gus_fring'
  | 'gordon_ramsay'
  | 'kevin_james'
  | 'josh_hutcherson';

interface Batch2Spec {
  id: Batch2Id;
  group: FighterGroup;
  name: string;
  weapon: WeaponId;
  hp: number;
  spd: number;
  atk: number;
  banner: string;
  titleVi: string;
  titleEn: string;
  quoteVi: string;
  quoteEn: string;
  proj: {
    nameVi: string;
    nameEn: string;
    shape: ProjectileDef['shape'];
    color: string;
    accent: string;
    word: string;
    speed?: number;
    slow?: number;
  };
  sk6u: { name: string; arch: SkillArch; word: string; descVi: string; descEn: string };
  sk2u: { name: string; arch: SkillArch; word: string; descVi: string; descEn: string };
  sup1: { name: string; arch: SupArch; word: string; descVi: string; descEn: string };
  ult3: { name: string; arch: UltArch; word: string; descVi: string; descEn: string };
  combo: string;
  pal: FighterPalette;
  head: HeadSpec;
  body: BodySpec;
}

const BATCH2_SPECS: Batch2Spec[] = [
  // === HOT TREND (+8) ===
  {
    id: 'yusuf_dikec', group: 'hot_trend', name: 'YUSUF DIKEÇ', weapon: 'umad_scepter',
    hp: 225, spd: 6.0, atk: 1.12, banner: '#EF4444',
    titleVi: 'Xạ Thủ Một Tay Đút Túi', titleEn: 'Casual Olympic Shooter',
    quoteVi: 'Không cần kính ngắm. Vẫn trúng tâm.', quoteEn: 'No gear needed. Easy bullseye.',
    proj: { nameVi: 'Đạn 10 Điểm', nameEn: 'Bullseye Shot', shape: 'bullet', color: '#FACC15', accent: '#EF4444', word: '10.9!', speed: 19 },
    sk6u: { name: 'Casual Step Shot', arch: 'warp_oh', word: 'CLEAN!', descVi: 'Bước ra sau bắn thẳng không cần ngắm.', descEn: 'Casually warps behind with a clean shot.' },
    sk2u: { name: 'Anti-Air Snipe', arch: 'launch', word: 'PING!', descVi: 'Bắn chếch hất tung đối thủ.', descEn: 'Precision upward shot launcher.' },
    sup1: { name: 'Triple Bullseye', arch: 'barrage', word: '10-10-10!', descVi: '3 phát đạn chính xác tuyệt đối.', descEn: '3-round pinpoint barrage.' },
    ult3: { name: 'OLYMPIC OUTPLAY', arch: 'aura_end', word: 'GOLD!', descVi: 'Một tay đút túi kết liễu cực ngầu.', descEn: 'Hand-in-pocket ultimate finisher.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#F1D4C0', skinShade: '#C9A58C', outfitMain: '#F8FAFC', outfitShade: '#CBD5E1', outfitAccent: '#EF4444', belt: '#1E293B', aura: '#EF4444', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'balding_grey', eyeStyle: 'glasses_thick', mouthStyle: 'chill', prop: 'pistol_chill', tail: 'none', hairColor: '#CBD5E1' },
    body: { shape: 'athletic', outfit: 'olympic_tee', emblemColor: '#EF4444' },
  },
  {
    id: 'ishowspeed', group: 'hot_trend', name: 'ISHOWSPEED', weapon: 'mewing_gauntlets',
    hp: 215, spd: 7.0, atk: 1.06, banner: '#EF4444',
    titleVi: 'Streamer Cố Nhịn Cười', titleEn: 'Trying Not To Laugh',
    quoteVi: 'SPEED ĐANG CỐ NHỊN CƯỜI! *sủa*', quoteEn: 'MY MOM IS KINDA HOMELESS!',
    proj: { nameVi: 'Mic Hét', nameEn: 'Screaming Mic', shape: 'mic', color: '#1E293B', accent: '#EF4444', word: 'SIUU!', speed: 15.5 },
    sk6u: { name: 'SIUUU Backflip', arch: 'rush_wb', word: 'SIUU!', descVi: 'Bật nhảy lao tới húc bật tường.', descEn: 'Hyper SIUU dash with Wall Bounce.' },
    sk2u: { name: 'Bark Uppercut', arch: 'upper_spin', word: 'WOOF!', descVi: 'Nhảy xoay sủa vang chống không.', descEn: 'Spinning anti-air frenzy.' },
    sup1: { name: 'Hold Laugh Flurry', arch: 'flurry', word: 'PFFT!', descVi: '4 đòn nín cười bùng nổ.', descEn: '4-hit uncontrollable flurry.' },
    ult3: { name: 'SEWEY OVERDRIVE', arch: 'tornado', word: 'SIUUU!!', descVi: 'Cơn lốc 8 hit hét vang phòng stream.', descEn: 'Unblockable 8-hit stream storm.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#7C4F2B', skinShade: '#523218', outfitMain: '#DC2626', outfitShade: '#991B1B', outfitAccent: '#22C55E', belt: '#18181B', aura: '#EF4444', shoe: '#FFFFFF' },
    head: { baseShape: 'round', hairOrHat: 'dreads', eyeStyle: 'wide_stare', mouthStyle: 'awkward', prop: 'gold_chain', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'athletic', outfit: 'hoodie_drip', emblemColor: '#22C55E' },
  },
  {
    id: 'pedro_raccoon', group: 'hot_trend', name: 'PEDRO', weapon: 'neon_chakram',
    hp: 205, spd: 6.9, atk: 1.0, banner: '#22D3EE',
    titleVi: 'Gấu Mèo Xoay Vòng', titleEn: 'Spinning Raccoon',
    quoteVi: 'Pedro Pedro Pedro Pedro Pe!', quoteEn: 'Pedro Pedro Pedro Pe!',
    proj: { nameVi: 'Vòng Xoay Pedro', nameEn: 'Spin Ring', shape: 'ring', color: '#22D3EE', accent: '#FFFFFF', word: 'PEDRO!', speed: 15.5 },
    sk6u: { name: 'Raccoon Spin Rush', arch: 'spin_rush', word: 'PEDRO!', descVi: 'Xoay vòng tròn lao 3 hit.', descEn: '3-hit spinning raccoon rush.' },
    sk2u: { name: 'Orbit Spin Rise', arch: 'vortex_up', word: 'PE!', descVi: 'Hút vào vòng xoay hất tung.', descEn: 'Vortex pull & launch.' },
    sup1: { name: 'Disco Spin Loop', arch: 'spin_loop', word: 'PEDRO!', descVi: '5 hit xoay liên tục theo nhạc.', descEn: '5-hit nonstop spin loop.' },
    ult3: { name: 'INFINITE PEDRO', arch: 'tornado', word: 'PEDRO!!', descVi: 'Lốc gấu mèo 8 hit bất tận.', descEn: 'Unblockable 8-hit raccoon storm.' },
    combo: 'J → J → K → 2U → O',
    pal: { skin: '#94A3B8', skinShade: '#475569', outfitMain: '#334155', outfitShade: '#1E293B', outfitAccent: '#22D3EE', belt: '#18181B', aura: '#22D3EE', shoe: '#0F172A' },
    head: { baseShape: 'raccoon', hairOrHat: 'none', eyeStyle: 'sparkle', mouthStyle: 'pop_o', prop: 'none', tail: 'raccoon' },
    body: { shape: 'compact', outfit: 'animal_fur', limbMult: 0.92, heightScale: 0.92 },
  },
  {
    id: 'cappuccino_assassino', group: 'hot_trend', name: 'ASSASSINO', weapon: 'lotus_blades',
    hp: 215, spd: 7.0, atk: 1.1, banner: '#F97316',
    titleVi: 'Ninja Cà Phê Song Kiếm', titleEn: 'Coffee Ninja Assassin',
    quoteVi: 'Cappuccino Assassino! Chém trong im lặng!', quoteEn: 'Silent double-shot blade!',
    proj: { nameVi: 'Tách Espresso', nameEn: 'Dark Shot', shape: 'cup', color: '#18181B', accent: '#F97316', word: 'SLASH!', speed: 17 },
    sk6u: { name: 'Shadow Espresso', arch: 'warp_oh', word: 'SHING!', descVi: 'Biến sau lưng chém song kiếm.', descEn: 'Warps behind with twin-blade cut.' },
    sk2u: { name: 'Steam Cyclone', arch: 'upper_spin', word: 'SLASH!', descVi: 'Xoay song kiếm chém chống nhảy.', descEn: 'Spinning ninja anti-air.' },
    sup1: { name: 'Twin Blade Cut', arch: 'warp_punch', word: 'KO!', descVi: 'Dịch chuyển kết liễu bật tường.', descEn: 'Warp-behind Wall Bounce strike.' },
    ult3: { name: 'ESPRESSO EXECUTION', arch: 'flurry', word: 'DEAD!', descVi: '4 nhát ninja tốc độ ánh sáng.', descEn: 'Unblockable 4-hit ninja blitz.' },
    combo: 'J → K → 6U → 4I → O',
    pal: { skin: '#FEF3C7', skinShade: '#D6B89C', outfitMain: '#09090B', outfitShade: '#18181B', outfitAccent: '#F97316', belt: '#EF4444', aura: '#F97316', shoe: '#09090B' },
    head: { baseShape: 'cup', hairOrHat: 'ninja_wrap', eyeStyle: 'red_laser', mouthStyle: 'smirk', prop: 'twin_katana', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'slim', outfit: 'ninja_shinobi', limbMult: 0.94, emblemColor: '#F97316' },
  },
  {
    id: 'brr_patapim', group: 'hot_trend', name: 'PATAPIM', weapon: 'tung_club',
    hp: 265, spd: 5.1, atk: 1.12, banner: '#4D7C0F',
    titleVi: 'Thần Rừng Mũi Dài Siêu Thực', titleEn: 'Surreal Forest Stump',
    quoteVi: 'Brr Brr Patapim! Trả lại rừng đây!', quoteEn: 'Brr Brr Patapim!',
    proj: { nameVi: 'Nấm Rừng', nameEn: 'Forest Shroom', shape: 'mushroom', color: '#84CC16', accent: '#78350F', word: 'BRR!', speed: 12.5 },
    sk6u: { name: 'Stump Stomp Ram', arch: 'armor_charge', word: 'STOMP!', descVi: 'Húc thân cây giáp siêu cứng.', descEn: 'Armored tree-trunk charge.' },
    sk2u: { name: 'Root Eruption', arch: 'quake_wave', word: 'PATAPIM!', descVi: 'Đập rễ tạo sóng chấn động thấp.', descEn: 'Root quake low shockwave.' },
    sup1: { name: 'Triple Root Beat', arch: 'triple_wave', word: 'BRR x3!', descVi: '3 cú nện rung rừng + sóng.', descEn: '3-beat root tremor wave.' },
    ult3: { name: 'ANCIENT TREE WRATH', arch: 'giant_slam', word: 'BRR!!', descVi: 'Hóa đại thụ giáng đòn hủy diệt.', descEn: 'Colossal forest slam.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#78350F', skinShade: '#451A03', outfitMain: '#5C3A21', outfitShade: '#3B2314', outfitAccent: '#65A30D', belt: '#65A30D', aura: '#84CC16', shoe: '#365314' },
    head: { baseShape: 'tree', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'frown', prop: 'none', tail: 'none' },
    body: { shape: 'tree_stump', outfit: 'animal_fur', limbMult: 1.24, emblemColor: '#84CC16' },
  },
  {
    id: 'john_pork', group: 'hot_trend', name: 'JOHN PORK', weapon: 'umad_scepter',
    hp: 235, spd: 5.8, atk: 1.06, banner: '#22C55E',
    titleVi: 'Người Heo Gọi Điện Bí Ẩn', titleEn: 'Mystery Calling Pig',
    quoteVi: 'Alo? John Pork đang gọi đấy...', quoteEn: 'John Pork is calling...',
    proj: { nameVi: 'Điện Thoại Đổ Chuông', nameEn: 'Calling Phone', shape: 'phone', color: '#22C55E', accent: '#FFFFFF', word: 'RING!', speed: 14.5 },
    sk6u: { name: 'Unknown Caller Dash', arch: 'warp_oh', word: 'ANSWER!', descVi: 'Dịch chuyển ra sau úp sọt.', descEn: 'Warps behind while calling.' },
    sk2u: { name: 'Signal Spike', arch: 'launch', word: 'BEEP!', descVi: 'Sóng gọi hất tung lên trời.', descEn: 'Signal wave launcher.' },
    sup1: { name: 'Spam Call Barrage', arch: 'barrage', word: 'CALL!', descVi: 'Ném 3 điện thoại liên hoàn.', descEn: '3-phone spam barrage.' },
    ult3: { name: 'DO NOT DECLINE', arch: 'aura_end', word: 'CALLING', descVi: 'Cuộc gọi bí ẩn hút kết liễu.', descEn: 'Unblockable mystery finisher.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FDA4AF', skinShade: '#E11D48', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#22C55E', belt: '#18181B', aura: '#22C55E', shoe: '#09090B' },
    head: { baseShape: 'pig', hairOrHat: 'none', eyeStyle: 'deadpan', mouthStyle: 'pig_snout', prop: 'phone_call', tail: 'none' },
    body: { shape: 'buff', outfit: 'business_suit', limbMult: 1.15, emblemColor: '#22C55E' },
  },
  {
    id: 'banana_cat', group: 'hot_trend', name: 'BANANA CAT', weapon: 'bamboo_staff',
    hp: 205, spd: 6.4, atk: 1.0, banner: '#FACC15',
    titleVi: 'Mèo Chuối Khóc & Mèo Vui', titleEn: 'Crying Banana Cat',
    quoteVi: 'Hu hu... *nhảy tưng tưng HAPPY!*', quoteEn: '*sobs* ... HAPPY HAPPY HAPPY!',
    proj: { nameVi: 'Quả Chuối', nameEn: 'Banana', shape: 'banana', color: '#FACC15', accent: '#78350F', word: 'SLIP!', speed: 14.5 },
    sk6u: { name: 'Banana Slip Dash', arch: 'multi_rush', word: 'WHOA!', descVi: 'Trượt vỏ chuối lao 2 hit.', descEn: 'Slipping 2-hit banana rush.' },
    sk2u: { name: 'Happy Jump Flip', arch: 'upper_spin', word: 'HAPPY!', descVi: 'Đổi sang nhảy mừng chống không.', descEn: 'Happy spinning anti-air.' },
    sup1: { name: 'Crying Storm', arch: 'barrage', word: 'WAAH!', descVi: 'Xả 3 quả chuối liên hoàn.', descEn: '3-banana crying volley.' },
    ult3: { name: 'HAPPY HAPPY HAPPY', arch: 'golden', word: 'HAPPY!', descVi: 'Bất tử nhảy mừng 5 hit.', descEn: 'Golden 5-hit happy dance.' },
    combo: 'J → J → K → 2U → O',
    pal: { skin: '#F8FAFC', skinShade: '#CBD5E1', outfitMain: '#FACC15', outfitShade: '#CA8A04', outfitAccent: '#FEF08A', belt: '#A16207', aura: '#FACC15', shoe: '#78350F' },
    head: { baseShape: 'banana_head', hairOrHat: 'none', eyeStyle: 'teary_big', mouthStyle: 'frown', prop: 'none', tail: 'cat' },
    body: { shape: 'banana', outfit: 'animal_fur', limbMult: 0.92, heightScale: 0.96 },
  },
  {
    id: 'pesto_penguin', group: 'hot_trend', name: 'PESTO', weapon: 'bonk_bat',
    hp: 280, spd: 4.8, atk: 1.12, banner: '#A16207',
    titleVi: 'Chim Cánh Cụt Bông Khổng Lồ', titleEn: 'Giant Fluffy Chick',
    quoteVi: 'Tôi chỉ là em bé nặng 22 ký thôi!', quoteEn: 'Just a giant fluffy baby!',
    proj: { nameVi: 'Cá Mập Nhỏ', nameEn: 'Fish Snack', shape: 'brick', color: '#38BDF8', accent: '#FFFFFF', word: 'GULP!', speed: 12.5 },
    sk6u: { name: 'Belly Flop Charge', arch: 'armor_charge', word: 'THUD!', descVi: 'Bụng bự húc giáp cứng bật tường.', descEn: 'Huge fluffy armored charge.' },
    sk2u: { name: 'Giant Bounce', arch: 'quake_wave', word: 'BOUNCE!', descVi: 'Dậm đất sóng rung toàn sàn.', descEn: 'Heavy chick ground quake.' },
    sup1: { name: 'Fluffy Slam x2', arch: 'double_wb', word: 'SQUISH!', descVi: '2 cú đè nặng ký bật tường.', descEn: '2-hit heavy belly bounce.' },
    ult3: { name: 'MEGA PESTO STOMP', arch: 'giant_slam', word: 'BIG!!', descVi: 'Hóa siêu bự dậm bẹp đấu trường.', descEn: 'Colossal fluffy slam.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#78350F', skinShade: '#451A03', outfitMain: '#92400E', outfitShade: '#451A03', outfitAccent: '#FDE68A', belt: '#78350F', aura: '#FBBF24', shoe: '#1C1917' },
    head: { baseShape: 'penguin', hairOrHat: 'none', eyeStyle: 'sparkle', mouthStyle: 'beak', prop: 'none', tail: 'none' },
    body: { shape: 'penguin_oval', outfit: 'animal_fur', limbMult: 1.32, emblemColor: '#FDE68A' },
  },

  // === ANIMALS (+6) ===
  {
    id: 'capybara', group: 'animals', name: 'CAPYBARA', weapon: 'bamboo_staff',
    hp: 255, spd: 5.2, atk: 1.04, banner: '#F97316',
    titleVi: 'Thần Bình Tĩnh Đội Quýt', titleEn: 'Unbothered Yuzu Master',
    quoteVi: 'Capybara~ Ok I pull up.', quoteEn: 'Okay I pull up!',
    proj: { nameVi: 'Quả Quýt Vàng', nameEn: 'Yuzu Citrus', shape: 'yuzu', color: '#FB923C', accent: '#22C55E', word: 'ZEN', speed: 12.5, slow: 110 },
    sk6u: { name: 'Pull Up Charge', arch: 'armor_charge', word: 'CHILL', descVi: 'Đi bình thản giáp cứng bật tường.', descEn: 'Armored unbothered march.' },
    sk2u: { name: 'Onsen Steam Wave', arch: 'quake_wave', word: 'RELAX', descVi: 'Sóng suối nước nóng hất nhẹ.', descEn: 'Calm hot-spring ground wave.' },
    sup1: { name: 'Yuzu Barrage', arch: 'barrage', word: 'PULL UP', descVi: 'Ném 3 quả quýt thư giãn.', descEn: '3-yuzu calm barrage.' },
    ult3: { name: 'AFTER PARTY CHILL', arch: 'golden', word: 'ZEN!!', descVi: 'Bất tử 5 hit giữa suối nước nóng.', descEn: 'Golden 5-hit onsen aura.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#A16207', skinShade: '#713F12', outfitMain: '#B45309', outfitShade: '#78350F', outfitAccent: '#FB923C', belt: '#22C55E', aura: '#FB923C', shoe: '#451A03' },
    head: { baseShape: 'capybara', hairOrHat: 'yuzu_orange', eyeStyle: 'closed_chill', mouthStyle: 'chill', prop: 'none', tail: 'none' },
    body: { shape: 'chubby', outfit: 'zen_robe', limbMult: 1.18, emblemColor: '#FB923C' },
  },
  {
    id: 'polite_cat', group: 'animals', name: 'POLITE CAT', weapon: 'bamboo_staff',
    hp: 215, spd: 6.2, atk: 1.0, banner: '#CBD5E1',
    titleVi: 'Mèo Cười Lịch Sự', titleEn: 'Polite Ollie Cat',
    quoteVi: 'Xin lỗi nhưng tôi xin phép đánh trúng bạn.', quoteEn: 'Excuse me, polite smack.',
    proj: { nameVi: 'Lời Xin Lỗi', nameEn: 'Polite Note', shape: 'sign', color: '#E2E8F0', accent: '#1E293B', word: 'SORRY', speed: 14 },
    sk6u: { name: 'Excuse Me Dash', arch: 'rush_wb', word: 'OH!', descVi: 'Lướt lịch sự đẩy bật tường.', descEn: 'Polite Wall Bounce dash.' },
    sk2u: { name: 'Awkward Bow Rise', arch: 'upper_spin', word: 'OOPS', descVi: 'Cúi chào xoay chống nhảy.', descEn: 'Gentle bow anti-air.' },
    sup1: { name: 'Very Polite Combo', arch: 'flurry', word: 'THANKS!', descVi: '4 đòn nhẹ nhàng liên tiếp.', descEn: '4-hit polite flurry.' },
    ult3: { name: 'SORRY NOT SORRY', arch: 'golden', word: 'POLITE!', descVi: 'Cười mỉm 5 hit bất tử.', descEn: 'Golden polite 5-hit burst.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#F8FAFC', skinShade: '#CBD5E1', outfitMain: '#334155', outfitShade: '#1E293B', outfitAccent: '#94A3B8', belt: '#1E293B', aura: '#CBD5E1', shoe: '#0F172A' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'dot', mouthStyle: 'polite_wide', prop: 'bowtie', tail: 'cat' },
    body: { shape: 'athletic', outfit: 'business_suit', emblemColor: '#94A3B8' },
  },
  {
    id: 'bongo_cat', group: 'animals', name: 'BONGO CAT', weapon: 'tung_club',
    hp: 210, spd: 6.7, atk: 1.04, banner: '#38BDF8',
    titleVi: 'Mèo Gõ Trống Bongo', titleEn: 'Rhythm Bongo Cat',
    quoteVi: 'Bap bap bap bap! Đúng nhịp chưa?', quoteEn: 'Bap bap bap bap!',
    proj: { nameVi: 'Trống Bongo', nameEn: 'Bongo Drum', shape: 'bongo', color: '#D97706', accent: '#FEF3C7', word: 'BAP!', speed: 15 },
    sk6u: { name: 'Double Bap Rush', arch: 'multi_rush', word: 'BAP!', descVi: 'Gõ liên thanh lao 2 hit.', descEn: '2-hit rhythm bongo rush.' },
    sk2u: { name: 'Tempo Flip', arch: 'upper_spin', word: 'BEAT!', descVi: 'Nhảy gõ nhịp chống không.', descEn: 'Upbeat spinning anti-air.' },
    sup1: { name: 'Solo Drumroll', arch: 'spin_loop', word: 'DRUM!', descVi: '5 hit trống bongo tốc độ cao.', descEn: '5-hit drumroll blitz.' },
    ult3: { name: 'MEGA BONGO CONCERT', arch: 'tornado', word: 'BAP!!', descVi: 'Cơn lốc 8 nhịp trống không đỡ.', descEn: 'Unblockable 8-hit drum storm.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFFFFF', skinShade: '#E2E8F0', outfitMain: '#38BDF8', outfitShade: '#0284C7', outfitAccent: '#FDE047', belt: '#78350F', aura: '#38BDF8', shoe: '#0284C7' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'dot', mouthStyle: 'cat_3', prop: 'bongo_waist', tail: 'cat' },
    body: { shape: 'compact', outfit: 'hoodie_drip', limbMult: 0.94, heightScale: 0.92 },
  },
  {
    id: 'suspicious_dog', group: 'animals', name: 'SUS DOG', weapon: 'bonk_bat',
    hp: 230, spd: 5.9, atk: 1.06, banner: '#F59E0B',
    titleVi: 'Chó Liếc Xéo Nghi Ngờ', titleEn: 'Side-Eye Sus Dog',
    quoteVi: 'Tao biết mày đang giấu gì đó...', quoteEn: 'I know what you are...',
    proj: { nameVi: 'Ánh Nhìn Sus', nameEn: 'Sus Stare', shape: 'stare', color: '#F59E0B', accent: '#141026', word: 'SUS!', speed: 15 },
    sk6u: { name: 'Side-Eye Sneak', arch: 'warp_oh', word: 'SUS!', descVi: 'Lén ra sau lưng gõ cảnh cáo.', descEn: 'Sneaks behind with sus tap.' },
    sk2u: { name: 'Expose Upper', arch: 'launch', word: 'CAUGHT!', descVi: 'Vạch trần hất tung lên trời.', descEn: 'Caught-you launcher.' },
    sup1: { name: 'Interrogation x2', arch: 'double_wb', word: 'LIAR!', descVi: '2 cú phán xét bật tường.', descEn: '2-hit judgment Wall Bounce.' },
    ult3: { name: 'I KNOW WHAT YOU DID', arch: 'aura_end', word: 'BUSTED!', descVi: 'Hút vào kết liễu đầy nghi ngờ.', descEn: 'Unblockable exposed finisher.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#D97706', skinShade: '#92400E', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#F59E0B', belt: '#F59E0B', aura: '#F59E0B', shoe: '#451A03' },
    head: { baseShape: 'dog', hairOrHat: 'none', eyeStyle: 'side_eye', mouthStyle: 'awkward', prop: 'none', tail: 'shiba' },
    body: { shape: 'athletic', outfit: 'trench_coat', emblemColor: '#F59E0B' },
  },
  {
    id: 'smurf_cat', group: 'animals', name: 'SMURF CAT', weapon: 'bamboo_staff',
    hp: 205, spd: 6.6, atk: 1.04, banner: '#3B82F6',
    titleVi: 'Mèo Xanh Nấm Shailushai', titleEn: 'Shailushai Mushroom Cat',
    quoteVi: 'We live, we love, we lie...', quoteEn: 'We live, we love, we lie.',
    proj: { nameVi: 'Nấm Xanh', nameEn: 'Magic Shroom', shape: 'mushroom', color: '#3B82F6', accent: '#FFFFFF', word: 'LIE!', speed: 14.5 },
    sk6u: { name: 'Forest Glide', arch: 'rush_wb', word: 'LIVE!', descVi: 'Lướt rừng xanh gây bật tường.', descEn: 'Mystic Wall Bounce glide.' },
    sk2u: { name: 'Spore Vortex', arch: 'vortex_up', word: 'LOVE!', descVi: 'Bào tử hút địch hất tung.', descEn: 'Spore vortex pull & launch.' },
    sup1: { name: 'We Live We Lie', arch: 'barrage', word: 'SHROOM!', descVi: '3 cây nấm phép liên tiếp.', descEn: '3-mushroom mystic barrage.' },
    ult3: { name: 'SHAILUSHAI SYMPHONY', arch: 'golden', word: 'BLUE!', descVi: 'Hào quang xanh 5 hit bất tử.', descEn: 'Invulnerable 5-hit forest aura.' },
    combo: 'J → K → 2U → I → O',
    pal: { skin: '#3B82F6', skinShade: '#1D4ED8', outfitMain: '#2563EB', outfitShade: '#1E3A8A', outfitAccent: '#FFFFFF', belt: '#78350F', aura: '#60A5FA', shoe: '#FFFFFF' },
    head: { baseShape: 'cat', hairOrHat: 'mushroom_cap', eyeStyle: 'teary_big', mouthStyle: 'frown', prop: 'none', tail: 'none', hairColor: '#FFFFFF' },
    body: { shape: 'compact', outfit: 'mushroom_tunic', limbMult: 0.9, heightScale: 0.9, emblemColor: '#FFFFFF' },
  },
  {
    id: 'el_gato', group: 'animals', name: 'EL GATO', weapon: 'lotus_blades',
    hp: 210, spd: 6.4, atk: 1.04, banner: '#F97316',
    titleVi: 'Mèo Poncho Ngây Thơ', titleEn: 'Innocent Poncho Cat',
    quoteVi: 'El Gato không làm gì sai hết.', quoteEn: 'El Gato is innocent.',
    proj: { nameVi: 'Bánh Taco', nameEn: 'Hot Taco', shape: 'banana', color: '#FACC15', accent: '#EF4444', word: 'OLE!', speed: 14.5 },
    sk6u: { name: 'Fiesta Dash', arch: 'multi_rush', word: 'OLE!', descVi: 'Lướt poncho chém 2 hit nhanh.', descEn: '2-hit poncho fiesta rush.' },
    sk2u: { name: 'Sombrero Spin', arch: 'upper_spin', word: 'GATO!', descVi: 'Xoay nón lớn chống không.', descEn: 'Spinning sombrero anti-air.' },
    sup1: { name: 'Taco Rain', arch: 'barrage', word: 'SPICY!', descVi: 'Tung 3 quả cầu cay liên tiếp.', descEn: '3-projectile spicy volley.' },
    ult3: { name: 'EL GATO SUPREMO', arch: 'flurry', word: 'GATO!!', descVi: '4 đòn bất ngờ không thể đỡ.', descEn: 'Unblockable 4-hit fiesta combo.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#94A3B8', skinShade: '#64748B', outfitMain: '#DC2626', outfitShade: '#7F1D1D', outfitAccent: '#FACC15', belt: '#22C55E', aura: '#F97316', shoe: '#451A03' },
    head: { baseShape: 'cat', hairOrHat: 'sombrero', eyeStyle: 'wide_stare', mouthStyle: 'cat_3', prop: 'none', tail: 'cat', hairColor: '#FACC15' },
    body: { shape: 'compact', outfit: 'poncho', limbMult: 0.92, heightScale: 0.91, emblemColor: '#FACC15' },
  },

  // === ICONS & CARTOONS (+6) ===
  {
    id: 'pikachu_surprised', group: 'icons', name: 'PIKACHU', weapon: 'neon_chakram',
    hp: 205, spd: 6.9, atk: 1.06, banner: '#FACC15',
    titleVi: 'Chuột Điện Há Mồm Bất Ngờ', titleEn: 'Surprised Electric Rat',
    quoteVi: 'Pika?! Sao tự nhiên đấm đau vậy?!', quoteEn: 'Pika?! *shocked face*',
    proj: { nameVi: 'Tia Sét Vàng', nameEn: 'Volt Bolt', shape: 'lightning', color: '#FACC15', accent: '#FFFFFF', word: 'ZAP!', speed: 17 },
    sk6u: { name: 'Quick Volt Dash', arch: 'spin_rush', word: 'PIKA!', descVi: 'Lướt sét vàng đánh 3 hit.', descEn: '3-hit electric volt rush.' },
    sk2u: { name: 'Shock Flip', arch: 'upper_spin', word: 'CHU!', descVi: 'Xoay đuôi sét chống nhảy.', descEn: 'Electric spinning anti-air.' },
    sup1: { name: 'Volt Barrage', arch: 'barrage', word: 'ZAP x3!', descVi: 'Phóng 3 tia sét liên tiếp.', descEn: '3-bolt thunder volley.' },
    ult3: { name: 'SURPRISED THUNDER!', arch: 'tornado', word: 'VOLT!!', descVi: 'Lốc sấm sét 8 hit không đỡ.', descEn: 'Unblockable 8-hit thunder storm.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FACC15', skinShade: '#CA8A04', outfitMain: '#FACC15', outfitShade: '#CA8A04', outfitAccent: '#EF4444', belt: '#78350F', aura: '#FDE047', shoe: '#CA8A04' },
    head: { baseShape: 'pikachu', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'surprised_o', prop: 'none', tail: 'lightning' },
    body: { shape: 'compact', outfit: 'animal_fur', limbMult: 0.92, heightScale: 0.9, emblemColor: '#78350F' },
  },
  {
    id: 'cj_gta', group: 'icons', name: 'CJ (GTA)', weapon: 'bonk_bat',
    hp: 240, spd: 6.1, atk: 1.1, banner: '#22C55E',
    titleVi: 'Ah Shit Here We Go Again', titleEn: 'Grove Street Legend',
    quoteVi: 'Ah shit, here we go again...', quoteEn: 'Ah shit, here we go again.',
    proj: { nameVi: 'Gạch Grove St', nameEn: 'Grove Brick', shape: 'brick', color: '#22C55E', accent: '#FFFFFF', word: 'GROVE!', speed: 14.5 },
    sk6u: { name: 'Bike Ram Dash', arch: 'rush_wb', word: 'AGAIN!', descVi: 'Lao gậy bóng chày bật tường.', descEn: 'Classic bat rush Wall Bounce.' },
    sk2u: { name: 'Street Upper', arch: 'launch', word: 'YO!', descVi: 'Móc hàm đường phố hất tung.', descEn: 'Street uppercut launcher.' },
    sup1: { name: 'All You Had To Do', arch: 'double_wb', word: 'TRAIN!', descVi: '2 cú phang gậy bật tường.', descEn: '2-hit heavy Wall Bounce.' },
    ult3: { name: 'FOLLOW THE DAMN TRAIN', arch: 'flurry', word: 'GROVE!', descVi: '4 đòn Grove Street không đỡ được.', descEn: 'Unblockable 4-hit street combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#6F4E37', skinShade: '#4A3121', outfitMain: '#F8FAFC', outfitShade: '#CBD5E1', outfitAccent: '#2563EB', belt: '#1E293B', aura: '#22C55E', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'deadpan', mouthStyle: 'frown', prop: 'none', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'athletic', outfit: 'tank_top', limbMult: 1.08, emblemColor: '#22C55E' },
  },
  {
    id: 'homer_simpson', group: 'icons', name: 'HOMER', weapon: 'bonk_bat',
    hp: 265, spd: 5.0, atk: 1.1, banner: '#F472B6',
    titleVi: 'Bố Vàng Lùi Vào Bụi Cây', titleEn: 'Bush-Backing Yellow Dad',
    quoteVi: 'D’oh! Thôi chuồn vào bụi cây cho lành!', quoteEn: "D'oh! Backing into the bush!",
    proj: { nameVi: 'Bánh Donut Hồng', nameEn: 'Pink Donut', shape: 'donut', color: '#F472B6', accent: '#FEF08A', word: 'DONUT!', speed: 13.5 },
    sk6u: { name: 'Bush Escape Warp', arch: 'warp_oh', word: "D'OH!", descVi: 'Chui bụi cây biến ra sau lưng.', descEn: 'Vanishes behind via bush hedge.' },
    sk2u: { name: 'Belly Bump Quake', arch: 'quake_wave', word: 'OOF!', descVi: 'Nện bụng bự sóng chấn động.', descEn: 'Belly-slam shockwave.' },
    sup1: { name: 'Donut Frenzy', arch: 'barrage', word: 'MMM!', descVi: 'Ném 3 bánh donut hồng liên tiếp.', descEn: '3-donut hungry barrage.' },
    ult3: { name: 'MEGA DOH SLAM', arch: 'giant_slam', word: "D'OH!!", descVi: 'Hóa bự giáng đòn toàn sàn.', descEn: 'Giant yellow slam finish.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FACC15', skinShade: '#CA8A04', outfitMain: '#FFFFFF', outfitShade: '#CBD5E1', outfitAccent: '#3B82F6', belt: '#1E293B', aura: '#F472B6', shoe: '#334155' },
    head: { baseShape: 'homer', hairOrHat: 'homer_squiggles', eyeStyle: 'wide_stare', mouthStyle: 'homer_muzzle', prop: 'bush_hide', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'chubby', outfit: 'polo_shirt', limbMult: 1.22, emblemColor: '#3B82F6' },
  },
  {
    id: 'tom_jerry', group: 'icons', name: 'TOM & JERRY', weapon: 'bonk_bat',
    hp: 235, spd: 6.4, atk: 1.08, banner: '#FACC15',
    titleVi: 'Cặp Đôi Mèo Chuột Kinh Điển', titleEn: 'Classic Cat & Mouse Duo',
    quoteVi: 'Đừng tưởng ngồi trên đầu tao mà thoát!', quoteEn: 'Wait till I catch that mouse!',
    proj: { nameVi: 'Miếng Phô Mai', nameEn: 'Cheese Wedge', shape: 'cheese', color: '#FACC15', accent: '#D97706', word: 'CHEESE!', speed: 15 },
    sk6u: { name: 'Frying Pan Rush', arch: 'rush_wb', word: 'CLANG!', descVi: 'Tom vung chảo bật tường.', descEn: 'Tom swings heavy pan Wall Bounce.' },
    sk2u: { name: 'Jerry Trap Launch', arch: 'launch', word: 'SNAP!', descVi: 'Jerry đặt bẫy hất tung địch.', descEn: 'Jerry triggers trap launcher.' },
    sup1: { name: 'Cheese Volley', arch: 'barrage', word: 'TRAP!', descVi: 'Ném 3 miếng phô mai liên tiếp.', descEn: '3-cheese prank barrage.' },
    ult3: { name: 'CARTOON CHAOS', arch: 'flurry', word: 'YOWCH!', descVi: '4 đòn mèo chuột không đỡ được.', descEn: 'Unblockable 4-hit duo chaos.' },
    combo: 'J → K → 2U → I → O',
    pal: { skin: '#64748B', skinShade: '#475569', outfitMain: '#64748B', outfitShade: '#475569', outfitAccent: '#F8FAFC', belt: '#FACC15', aura: '#FACC15', shoe: '#F8FAFC' },
    head: { baseShape: 'cat', hairOrHat: 'jerry_buddy', eyeStyle: 'grumpy', mouthStyle: 'smirk', prop: 'none', tail: 'cat' },
    body: { shape: 'athletic', outfit: 'animal_fur', limbMult: 1.02, emblemColor: '#F8FAFC' },
  },
  {
    id: 'mr_incredible', group: 'icons', name: 'INCREDIBLE', weapon: 'mewing_gauntlets',
    hp: 280, spd: 5.5, atk: 1.16, banner: '#EF4444',
    titleVi: 'Siêu Anh Hùng Hóa U Ám', titleEn: 'Becoming Uncanny Hero',
    quoteVi: 'Lúc đầu còn vui... sau đó tối sầm mặt.', quoteEn: 'Those who know...',
    proj: { nameVi: 'Đấm Xung Lực', nameEn: 'Hero Fist', shape: 'fist', color: '#EF4444', accent: '#FACC15', word: 'POW!', speed: 15.5 },
    sk6u: { name: 'Heroic Ram', arch: 'armor_charge', word: 'SMASH!', descVi: 'Vai bự húc giáp cứng bật tường.', descEn: 'Heavy hero armored charge.' },
    sk2u: { name: 'Uncanny Ground Slam', arch: 'quake_wave', word: 'DARK!', descVi: 'Đấm xuống đất sóng u ám.', descEn: 'Dark eerie shockwave slam.' },
    sup1: { name: 'Super Punch x2', arch: 'double_wb', word: 'BAM!', descVi: '2 cú đấm siêu nhân bật tường.', descEn: '2-hit powerhouse Wall Bounce.' },
    ult3: { name: 'BECOMING UNCANNY', arch: 'aura_end', word: 'UNCANNY', descVi: 'Hóa đen trắng ám ảnh kết liễu.', descEn: 'Terrifying uncanny finisher.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#DC2626', outfitShade: '#991B1B', outfitAccent: '#FACC15', belt: '#09090B', aura: '#EF4444', shoe: '#09090B' },
    head: { baseShape: 'jaw', hairOrHat: 'short_blonde', eyeStyle: 'dot', mouthStyle: 'teeth_big', prop: 'incredible_i', tail: 'none', hairColor: '#FACC15', uncannyMode: true },
    body: { shape: 'buff', outfit: 'superhero', limbMult: 1.32, emblemColor: '#FACC15' },
  },
  {
    id: 'anya_forger', group: 'icons', name: 'ANYA', weapon: 'bamboo_staff',
    hp: 205, spd: 6.7, atk: 1.02, banner: '#F472B6',
    titleVi: 'Siêu Điệp Viên Mặt "Heh"', titleEn: 'Heh-Face Telepath',
    quoteVi: 'Heh. Anya biết trước chiêu của ngươi rồi.', quoteEn: 'Heh. Anya likes peanuts.',
    proj: { nameVi: 'Hạt Đậu Phộng', nameEn: 'Peanut', shape: 'peanut', color: '#D97706', accent: '#FEF3C7', word: 'PEANUT!', speed: 15 },
    sk6u: { name: 'Heh Smug Dash', arch: 'warp_oh', word: 'HEH.', descVi: 'Đọc suy nghĩ biến ra sau lưng.', descEn: 'Reads mind & warps behind.' },
    sk2u: { name: 'Waku Waku Flip', arch: 'upper_spin', word: 'WAKU!', descVi: 'Nhảy hớn hở chống không.', descEn: 'Excited spinning anti-air.' },
    sup1: { name: 'Peanut Barrage', arch: 'barrage', word: 'HEH x3!', descVi: 'Ném 3 hạt đậu phộng liên hoàn.', descEn: '3-peanut volley barrage.' },
    ult3: { name: 'STELLA STAR PUNCH', arch: 'flurry', word: 'HEH!!', descVi: '4 đòn siêu sao không thể đỡ.', descEn: 'Unblockable 4-hit Stella combo.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFE8DC', skinShade: '#E0C0B0', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#FACC15', belt: '#EF4444', aura: '#F472B6', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'anya_cones', eyeStyle: 'squint_smug', mouthStyle: 'heh_smug', prop: 'none', tail: 'none', hairColor: '#F472B6' },
    body: { shape: 'compact', outfit: 'school_dress', limbMult: 0.9, heightScale: 0.9, emblemColor: '#FACC15' },
  },

  // === REAL & MOVIES (+10) ===
  {
    id: 'drake', group: 'real_movies', name: 'DRAKE', weapon: 'bamboo_staff',
    hp: 230, spd: 6.0, atk: 1.04, banner: '#F97316',
    titleVi: 'Thánh Từ Chối / Đồng Ý', titleEn: 'Hotline Bling Decider',
    quoteVi: 'Chiêu đó? Không nha. Chiêu này? Chuẩn!', quoteEn: 'Nah... Yeah, that one!',
    proj: { nameVi: 'Đĩa Nhạc Vàng', nameEn: 'Gold Record', shape: 'ring', color: '#F97316', accent: '#FEF08A', word: 'NOPE/YEP', speed: 14.5 },
    sk6u: { name: 'Reject & Approve', arch: 'multi_rush', word: 'YEP!', descVi: 'Chặn rồi vung 2 đòn cực chuẩn.', descEn: '2-hit approve-then-smack rush.' },
    sk2u: { name: 'Hotline Upper', arch: 'launch', word: 'BLING!', descVi: 'Móc tay lên hất tung đối thủ.', descEn: 'Hotline rising launcher.' },
    sup1: { name: 'Certified Combo', arch: 'flurry', word: 'HIT!', descVi: '4 đòn bắt nhịp cực mượt.', descEn: '4-hit certified flurry.' },
    ult3: { name: 'HOTLINE FINALE', arch: 'golden', word: 'BLING!!', descVi: 'Bất tử 5 hit vàng rực rỡ.', descEn: 'Golden 5-hit chart topper.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#A67C52', skinShade: '#7A5430', outfitMain: '#EA580C', outfitShade: '#9A3412', outfitAccent: '#F8FAFC', belt: '#18181B', aura: '#FB923C', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'none', tail: 'none', hairColor: '#18181B' },
    body: { shape: 'buff', outfit: 'hoodie_drip', limbMult: 1.12, emblemColor: '#FFFFFF' },
  },
  {
    id: 'leo_dicaprio', group: 'real_movies', name: 'LEONARDO', weapon: 'umad_scepter',
    hp: 225, spd: 6.1, atk: 1.06, banner: '#FACC15',
    titleVi: 'Chỉ Tay & Cụng Ly Cười Khẩy', titleEn: 'Cheers & Pointing Icon',
    quoteVi: 'À há! Tao nhận ra chiêu đó rồi nha!', quoteEn: 'Cheers! I saw that coming!',
    proj: { nameVi: 'Ly Rượu Vang', nameEn: 'Wine Glass', shape: 'wine', color: '#E11D48', accent: '#FFFFFF', word: 'CHEERS!', speed: 14.5 },
    sk6u: { name: 'Pointing Counter', arch: 'rush_wb', word: 'AHA!', descVi: 'Chỉ tay lao tới bật tường.', descEn: 'Pointing dash Wall Bounce.' },
    sk2u: { name: 'Gatsby Toast', arch: 'upper_spin', word: 'SALUTE!', descVi: 'Nâng ly xoay hất tung.', descEn: 'Spinning toast anti-air.' },
    sup1: { name: 'Champagne Volley', arch: 'barrage', word: 'CHEERS!', descVi: 'Ném 3 ly rượu liên tiếp.', descEn: '3-glass celebration volley.' },
    ult3: { name: 'GREATEST TOAST', arch: 'golden', word: 'OSCAR!', descVi: 'Bất tử 5 hit đầy đẳng cấp.', descEn: 'Golden 5-hit Gatsby combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#18181B', outfitShade: '#09090B', outfitAccent: '#FACC15', belt: '#FACC15', aura: '#FACC15', shoe: '#09090B' },
    head: { baseShape: 'jaw', hairOrHat: 'pompadour', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'wine_glass', tail: 'none', hairColor: '#78350F' },
    body: { shape: 'athletic', outfit: 'business_suit', emblemColor: '#FACC15' },
  },
  {
    id: 'rick_astley', group: 'real_movies', name: 'RICK ASTLEY', weapon: 'bamboo_staff',
    hp: 225, spd: 6.4, atk: 1.04, banner: '#F97316',
    titleVi: 'Thánh Rickroll Bất Diệt', titleEn: 'Rickroll Legend',
    quoteVi: 'Never gonna give you up!', quoteEn: 'Never gonna give you up!',
    proj: { nameVi: 'Micro Cổ Điển', nameEn: 'Retro Mic', shape: 'mic', color: '#CBD5E1', accent: '#F97316', word: 'ROLL!', speed: 15 },
    sk6u: { name: 'Never Give Up Dash', arch: 'warp_oh', word: 'GOTCHA!', descVi: 'Bị Rickroll bất ngờ sau lưng.', descEn: 'Surprise behind-warp rickroll.' },
    sk2u: { name: 'Desert You Flip', arch: 'upper_spin', word: 'OH YEAH', descVi: 'Xoay micro hát chống không.', descEn: 'Spinning vocal anti-air.' },
    sup1: { name: 'Let You Down!', arch: 'flurry', word: 'RICK!', descVi: '4 đòn vũ đạo 1987 cực bén.', descEn: '4-hit classic dance flurry.' },
    ult3: { name: 'ULTIMATE RICKROLL', arch: 'tornado', word: 'ROLLED!', descVi: 'Lốc xoáy giai điệu 8 hit bất tử.', descEn: 'Unblockable 8-hit rickroll loop.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#D6B89C', outfitShade: '#A8896C', outfitAccent: '#1E293B', belt: '#78350F', aura: '#F97316', shoe: '#451A03' },
    head: { baseShape: 'round', hairOrHat: 'pompadour', eyeStyle: 'sparkle', mouthStyle: 'smirk', prop: 'none', tail: 'none', hairColor: '#EA580C' },
    body: { shape: 'slim', outfit: 'trench_coat', emblemColor: '#F97316' },
  },
  {
    id: 'bully_maguire', group: 'real_movies', name: 'BULLY MAGUIRE', weapon: 'mewing_gauntlets',
    hp: 235, spd: 6.7, atk: 1.1, banner: '#A855F7',
    titleVi: 'Vũ Điệu Emo Cà Khịa', titleEn: 'Emo Strut Menace',
    quoteVi: 'Tao sẽ bỏ tí bụi vào mắt mày.', quoteEn: "I'm gonna put some dirt in your eye.",
    proj: { nameVi: 'Bụi Đen', nameEn: 'Eye Dirt', shape: 'brick', color: '#18181B', accent: '#A855F7', word: 'DIRT!', speed: 16 },
    sk6u: { name: 'Emo Dance Rush', arch: 'spin_rush', word: 'COOL!', descVi: 'Nhảy cà khịa lao 3 hit.', descEn: '3-hit strut dance rush.' },
    sk2u: { name: 'Cry About It Upper', arch: 'launch', word: 'CRY?', descVi: 'Móc hàm hất tung đầy kiêu ngạo.', descEn: 'Gonna-cry rising launcher.' },
    sup1: { name: 'Dirt In Your Eye', arch: 'warp_punch', word: 'PIZZA!', descVi: 'Biến sau lưng tung đấm bật tường.', descEn: 'Warp-behind Wall Bounce punch.' },
    ult3: { name: 'NOW DIG ON THIS', arch: 'aura_end', word: 'SYMBIOTE', descVi: 'Hút vào kết liễu kiểu Emo tối thượng.', descEn: 'Black-suit ultimate finisher.' },
    combo: 'J → K → 6U → 4I → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#09090B', outfitShade: '#18181B', outfitAccent: '#A855F7', belt: '#27272A', aura: '#A855F7', shoe: '#09090B' },
    head: { baseShape: 'round', hairOrHat: 'emo_swoop', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'none', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'slim', outfit: 'business_suit', emblemColor: '#A855F7' },
  },
  {
    id: 'mr_bean', group: 'real_movies', name: 'MR. BEAN', weapon: 'bamboo_staff',
    hp: 215, spd: 6.2, atk: 1.0, banner: '#4ADE80',
    titleVi: 'Thánh Hài Nhướng Mày', titleEn: 'Silent Comedy Icon',
    quoteVi: 'Hừm... nếu bạn hiểu ý tôi.', quoteEn: 'If you know what I mean...',
    proj: { nameVi: 'Gấu Teddy', nameEn: 'Teddy Plush', shape: 'fist', color: '#92400E', accent: '#FDE047', word: 'TEDDY!', speed: 13.5 },
    sk6u: { name: 'Goofy Stumble', arch: 'multi_rush', word: 'OOPS!', descVi: 'Vấp ngã vô tình đánh 2 hit.', descEn: '2-hit lucky comedy stumble.' },
    sk2u: { name: 'Eyebrow Trick', arch: 'upper_spin', word: 'BEAN!', descVi: 'Xoay né tránh đòn kiểu Bean.', descEn: 'Wacky spinning anti-air.' },
    sup1: { name: 'Mini Car Crash', arch: 'double_wb', word: 'CRASH!', descVi: '2 cú va chạm hài hước bật tường.', descEn: '2-hit comedy Wall Bounce.' },
    ult3: { name: 'IF YOU KNOW WHAT I MEAN', arch: 'golden', word: 'MAGIC!', descVi: 'Bất tử 5 hit tấu hài không lời.', descEn: 'Golden 5-hit silent slapstick.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#78716C', outfitShade: '#44403C', outfitAccent: '#DC2626', belt: '#292524', aura: '#4ADE80', shoe: '#1C1917' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'wide_stare', mouthStyle: 'smirk', prop: 'red_tie', tail: 'none', hairColor: '#292524' },
    body: { shape: 'slim', outfit: 'business_suit', emblemColor: '#DC2626' },
  },
  {
    id: 'walter_white', group: 'real_movies', name: 'WALTER WHITE', weapon: 'umad_scepter',
    hp: 230, spd: 5.7, atk: 1.12, banner: '#22D3EE',
    titleVi: 'Giáo Sư Hóa Học Heisenberg', titleEn: 'The One Who Knocks',
    quoteVi: 'Tao chính là kẻ gõ cửa.', quoteEn: 'I am the one who knocks.',
    proj: { nameVi: 'Bình Hóa Học', nameEn: 'Blue Flask', shape: 'flask', color: '#22D3EE', accent: '#FFFFFF', word: 'PURE!', speed: 15, slow: 100 },
    sk6u: { name: 'Knock On Door', arch: 'rush_wb', word: 'KNOCK!', descVi: 'Gõ cửa cực mạnh bật tường.', descEn: 'Heavy Wall Bounce strike.' },
    sk2u: { name: 'Chemical Launch', arch: 'quake_wave', word: 'BOOM!', descVi: 'Phản ứng hóa học tạo sóng xanh.', descEn: 'Blue crystal low shockwave.' },
    sup1: { name: '99.1% Purity', arch: 'barrage', word: 'SCIENCE!', descVi: 'Ném 3 bình hóa chất xanh.', descEn: '3-flask purity barrage.' },
    ult3: { name: 'SAY MY NAME', arch: 'aura_end', word: 'HEISENBERG', descVi: 'Hút vào kết liễu đầy uy lực.', descEn: 'Colossal chemistry finisher.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#FACC15', outfitShade: '#CA8A04', outfitAccent: '#22D3EE', belt: '#18181B', aura: '#22D3EE', shoe: '#09090B' },
    head: { baseShape: 'round', hairOrHat: 'heisenberg_hat', eyeStyle: 'glasses_thick', mouthStyle: 'awkward', prop: 'none', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'athletic', outfit: 'hazmat_suit', limbMult: 1.05, emblemColor: '#22D3EE' },
  },
  {
    id: 'gus_fring', group: 'real_movies', name: 'GUS FRING', weapon: 'lotus_blades',
    hp: 235, spd: 6.2, atk: 1.1, banner: '#FACC15',
    titleVi: 'Ông Trùm Gà Rán Lạnh Lùng', titleEn: 'We Are Not The Same',
    quoteVi: 'Chúng ta không ở cùng đẳng cấp.', quoteEn: 'We are not the same.',
    proj: { nameVi: 'Cà Vạt Vàng', nameEn: 'Clean Cut', shape: 'stare', color: '#FACC15', accent: '#1E293B', word: 'CLASS!', speed: 16.5 },
    sk6u: { name: 'Fix Tie Strike', arch: 'warp_oh', word: 'POISE!', descVi: 'Chỉnh cà vạt biến ra sau chém.', descEn: 'Warps behind with clean cut.' },
    sk2u: { name: 'Box Cutter Rise', arch: 'launch', word: 'SHARP!', descVi: 'Nhát chém gọn gàng hất tung.', descEn: 'Precision rising launcher.' },
    sup1: { name: 'Pollos Precision', arch: 'flurry', word: 'CLEAN!', descVi: '4 nhát chém chuẩn chỉnh.', descEn: '4-hit calculated flurry.' },
    ult3: { name: 'WE ARE NOT THE SAME', arch: 'aura_end', word: 'SUPERIOR', descVi: 'Hút vào kết liễu đầy lạnh lùng.', descEn: 'Cold executive finisher.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#7C4F2B', skinShade: '#523218', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#FACC15', belt: '#09090B', aura: '#FACC15', shoe: '#09090B' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'glasses_thick', mouthStyle: 'smirk', prop: 'red_tie', tail: 'none', hairColor: '#09090B' },
    body: { shape: 'slim', outfit: 'business_suit', emblemColor: '#FACC15' },
  },
  {
    id: 'gordon_ramsay', group: 'real_movies', name: 'GORDON RAMSAY', weapon: 'lotus_blades',
    hp: 240, spd: 6.3, atk: 1.12, banner: '#EF4444',
    titleVi: 'Bếp Trưởng Quát Tháo', titleEn: 'Idiot Sandwich Chef',
    quoteVi: 'CÁI NÀY CÒN SỐNG NHA! RAW!!', quoteEn: "IT'S RAW! Idiot sandwich!",
    proj: { nameVi: 'Bánh Mì Kẹp', nameEn: 'Idiot Sandwich', shape: 'sandwich', color: '#FDE68A', accent: '#EF4444', word: 'RAW!!', speed: 15.5 },
    sk6u: { name: 'Knife Rage Rush', arch: 'multi_rush', word: 'RAW!', descVi: 'Lao dao bếp chém 2 nhát gắt.', descEn: '2-hit furious chef rush.' },
    sk2u: { name: 'Pan Flip Launch', arch: 'launch', word: 'FIRE!', descVi: 'Hất chảo tung đối thủ lên.', descEn: 'Wok-flip rising launcher.' },
    sup1: { name: 'Idiot Sandwich!', arch: 'double_wb', word: 'IDIOT!', descVi: '2 cú kẹp bánh bật tường.', descEn: '2-hit sandwich Wall Bounce.' },
    ult3: { name: 'HELLS KITCHEN FURY', arch: 'giant_3hit', word: 'RAW!!', descVi: '3 cú nện bếp trưởng rực lửa.', descEn: '3-hit raging kitchen slam.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#FFFFFF', outfitShade: '#CBD5E1', outfitAccent: '#EF4444', belt: '#18181B', aura: '#EF4444', shoe: '#0F172A' },
    head: { baseShape: 'jaw', hairOrHat: 'short_blonde', eyeStyle: 'grumpy', mouthStyle: 'teeth_big', prop: 'chef_bread', tail: 'none', hairColor: '#FDE047' },
    body: { shape: 'athletic', outfit: 'chef_coat', limbMult: 1.08, emblemColor: '#EF4444' },
  },
  {
    id: 'kevin_james', group: 'real_movies', name: 'KEVIN JAMES', weapon: 'bamboo_staff',
    hp: 250, spd: 5.4, atk: 1.04, banner: '#94A3B8',
    titleVi: 'Gã Nhún Vai Bất Lực', titleEn: 'Shrugging King Meme',
    quoteVi: 'Ờ thì... chuyện nó đã vậy rồi biết sao giờ.', quoteEn: '*shrugs awkwardly*',
    proj: { nameVi: 'Dấu Chấm Hỏi', nameEn: 'Shrug Sign', shape: 'sign', color: '#CBD5E1', accent: '#1E293B', word: 'WELP', speed: 13 },
    sk6u: { name: 'Shrug Bump', arch: 'armor_charge', word: 'IDK!', descVi: 'Nhún vai húc bụng giáp cứng.', descEn: 'Armored shrugging belly bump.' },
    sk2u: { name: 'Oh Well Bounce', arch: 'quake_wave', word: 'WELP!', descVi: 'Nhún vai dậm sóng thấp.', descEn: 'Casual belly quake wave.' },
    sup1: { name: 'Oops My Bad', arch: 'double_wb', word: 'SORRY!', descVi: '2 cú va chạm bật tường.', descEn: '2-hit shrug Wall Bounce.' },
    ult3: { name: 'ULTIMATE SHRUG', arch: 'golden', word: 'SHRUG!', descVi: 'Bất tử 5 hit chẳng biết làm gì.', descEn: 'Golden 5-hit shrug combo.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#334155', outfitShade: '#1E293B', outfitAccent: '#94A3B8', belt: '#0F172A', aura: '#CBD5E1', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'dot', mouthStyle: 'awkward', prop: 'palms_up', tail: 'none', hairColor: '#292524' },
    body: { shape: 'chubby', outfit: 'plaid_vest', limbMult: 1.24, emblemColor: '#94A3B8' },
  },
  {
    id: 'josh_hutcherson', group: 'real_movies', name: 'HUTCHERSON', weapon: 'neon_chakram',
    hp: 215, spd: 6.5, atk: 1.04, banner: '#22D3EE',
    titleVi: 'Gã Huýt Sáo Gen Z', titleEn: 'Whistle Edit Icon',
    quoteVi: 'Can you blow my whistle baby~', quoteEn: '*whistle edit jumpscare*',
    proj: { nameVi: 'Nốt Nhạc Sáo', nameEn: 'Whistle Ring', shape: 'ring', color: '#22D3EE', accent: '#FFFFFF', word: 'WHISTLE', speed: 15.5 },
    sk6u: { name: 'Jumpscare Edit', arch: 'warp_oh', word: 'BOOM!', descVi: 'Biến bất ngờ như edit TikTok.', descEn: 'Sudden edit-warp strike.' },
    sk2u: { name: 'Whistle Wave', arch: 'vortex_up', word: 'TWEET!', descVi: 'Sóng huýt sáo hút hất tung.', descEn: 'Melody vortex pull & launch.' },
    sup1: { name: 'Flash Edit Loop', arch: 'spin_loop', word: 'EDIT!', descVi: '5 hit nhấp nháy theo nhịp.', descEn: '5-hit flash-edit spin.' },
    ult3: { name: 'WHISTLE JUMPSCARE', arch: 'tornado', word: 'BLOW!', descVi: 'Lốc 8 hit huýt sáo toàn cầu.', descEn: 'Unblockable 8-hit whistle storm.' },
    combo: 'J → K → 2U → I → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#22D3EE', belt: '#38BDF8', aura: '#22D3EE', shoe: '#09090B' },
    head: { baseShape: 'round', hairOrHat: 'pompadour', eyeStyle: 'sparkle', mouthStyle: 'smirk', prop: 'none', tail: 'none', hairColor: '#78350F' },
    body: { shape: 'athletic', outfit: 'hoodie_drip', emblemColor: '#22D3EE' },
  },
];

export const BATCH2_FIGHTERS: Record<Batch2Id, FighterDef> = Object.fromEntries(
  BATCH2_SPECS.map((s) => {
    const sk6uId = `sk_${s.id}_6u` as MoveId;
    const sk2uId = `sk_${s.id}_2u` as MoveId;
    const sup1Id = `sup_${s.id}_lv1` as MoveId;
    const ult3Id = `ult_${s.id}` as MoveId;
    const def: FighterDef = {
      id: s.id,
      group: s.group,
      name: s.name,
      title: s.titleVi,
      quote: s.quoteVi,
      defaultWeapon: s.weapon,
      maxHp: s.hp,
      moveSpeed: s.spd,
      attackScale: s.atk,
      ultMoveId: ult3Id,
      ultName: s.ult3.name,
      ultBannerColor: s.banner,
      headSpec: s.head,
      body: s.body,
      skills: {
        skillForwardId: sk6uId,
        skillForwardName: s.sk6u.name,
        skillForwardDesc: s.sk6u.descVi,
        skillDownId: sk2uId,
        skillDownName: s.sk2u.name,
        skillDownDesc: s.sk2u.descVi,
        superLv1Id: sup1Id,
        superLv1Name: s.sup1.name,
        superLv1Desc: s.sup1.descVi,
        ultMoveId: ult3Id,
        ultName: s.ult3.name,
        ultDesc: s.ult3.descVi,
        sampleCombo: s.combo,
      },
      projectile: {
        name: s.proj.nameVi,
        speed: s.proj.speed ?? 14.5,
        radius: 20,
        damage: 11,
        guardDamage: 15,
        shape: s.proj.shape,
        color: s.proj.color,
        accent: s.proj.accent,
        slowFrames: s.proj.slow,
        comicWord: s.proj.word,
      },
      palette: s.pal,
      ai: {
        aggression: 0.62,
        blockChance: 0.44,
        rollChance: 0.34,
        lowMixChance: 0.36,
        rangedPreference: 0.36,
        throwPreference: 0.28,
      },
      i18n: {
        vi: {
          title: s.titleVi,
          quote: s.quoteVi,
          projectileName: s.proj.nameVi,
          skillForwardDesc: s.sk6u.descVi,
          skillDownDesc: s.sk2u.descVi,
          superLv1Desc: s.sup1.descVi,
          ultDesc: s.ult3.descVi,
        },
        en: {
          title: s.titleEn,
          quote: s.quoteEn,
          projectileName: s.proj.nameEn,
          skillForwardDesc: s.sk6u.descEn,
          skillDownDesc: s.sk2u.descEn,
          superLv1Desc: s.sup1.descEn,
          ultDesc: s.ult3.descEn,
        },
      },
    };
    return [s.id, def];
  })
) as Record<Batch2Id, FighterDef>;

export function buildBatch2Moves(): Record<string, MoveDef> {
  const out: Record<string, MoveDef> = {};
  for (const s of BATCH2_SPECS) {
    const sk6 = `sk_${s.id}_6u` as MoveId;
    const sk2 = `sk_${s.id}_2u` as MoveId;
    const sup = `sup_${s.id}_lv1` as MoveId;
    const ult = `ult_${s.id}` as MoveId;
    out[sk6] = makeSkillMove(sk6, s.sk6u.name, s.sk6u.arch, s.sk6u.word);
    out[sk2] = makeSkillMove(sk2, s.sk2u.name, s.sk2u.arch, s.sk2u.word);
    out[sup] = makeSupMove(sup, s.sup1.name, s.sup1.arch, s.sup1.word);
    out[ult] = makeUltMove(ult, s.ult3.name, s.ult3.arch, s.ult3.word);
  }
  return out;
}

export const BATCH2_FIGHTER_ORDER: FighterId[] = BATCH2_SPECS.map((s) => s.id);
