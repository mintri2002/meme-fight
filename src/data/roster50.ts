import type {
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

type ExtraFighterId = Exclude<
  FighterId,
  'nooby' | 'trollo' | 'pepo' | 'cheemso' | 'oiia_cat' | 'sahuron' | 'chad_x'
>;

export type SkillArch =
  | 'rush_wb'
  | 'warp_oh'
  | 'multi_rush'
  | 'armor_charge'
  | 'spin_rush'
  | 'launch'
  | 'upper_spin'
  | 'quake_wave'
  | 'vortex_up'
  | 'armor_up';

export type SupArch = 'flurry' | 'barrage' | 'double_wb' | 'spin_loop' | 'triple_wave' | 'warp_punch';
export type UltArch = 'flurry' | 'lift' | 'golden' | 'giant_slam' | 'tornado' | 'giant_3hit' | 'aura_end';

interface ExtraSpec {
  id: ExtraFighterId;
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
    boom?: boolean;
    ground?: boolean;
  };
  sk6u: { name: string; arch: SkillArch; word: string; descVi: string; descEn: string };
  sk2u: { name: string; arch: SkillArch; word: string; descVi: string; descEn: string };
  sup1: { name: string; arch: SupArch; word: string; descVi: string; descEn: string };
  ult3: { name: string; arch: UltArch; word: string; descVi: string; descEn: string };
  combo: string;
  pal: FighterPalette;
  head: HeadSpec;
  agg?: number;
  blk?: number;
}

const EXTRA_SPECS: ExtraSpec[] = [
  // ================= HOT TREND (2024–2026) — +11 =================
  {
    id: 'punch_monkey', group: 'hot_trend', name: 'PUNCH MONKEY', weapon: 'bamboo_staff',
    hp: 215, spd: 6.4, atk: 0.98, banner: '#F97316',
    titleVi: 'Khỉ Con Ôm Thú Bông', titleEn: 'Plushie-Hugging Monkey',
    quoteVi: 'Đừng chạm vào gấu bông của tôi!', quoteEn: 'Hands off my plushie!',
    proj: { nameVi: 'Chuối Vàng', nameEn: 'Banana', shape: 'carrot', color: '#FACC15', accent: '#78350F', word: 'BONK!', speed: 14 },
    sk6u: { name: 'Plushie Rush', arch: 'multi_rush', word: 'HUG!', descVi: 'Ôm gấu lao tới tát 2 phát.', descEn: 'Dashes in hugging plushie for 2 slaps.' },
    sk2u: { name: 'Sad Monkey Leap', arch: 'upper_spin', word: 'WAAH!', descVi: 'Nhảy xoay tránh đòn & hất tung.', descEn: 'Spinning anti-air leap.' },
    sup1: { name: 'Comfort Tantrum', arch: 'flurry', word: 'MINE!', descVi: 'Vung tay 4 hit liên hoàn (50 Rizz).', descEn: '4-hit tantrum flurry (50 Rizz).' },
    ult3: { name: 'NO STEAL PLUSHIE!', arch: 'flurry', word: 'RAGE!', descVi: 'Hóa điên combo 4 đòn không đỡ được.', descEn: 'Unblockable 4-hit rage combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#A16207', skinShade: '#713F12', outfitMain: '#EA580C', outfitShade: '#9A3412', outfitAccent: '#FDE047', belt: '#78350F', aura: '#FB923C', shoe: '#451A03' },
    head: { baseShape: 'round', hairOrHat: 'plush_ears', eyeStyle: 'teary_big', mouthStyle: 'frown', prop: 'plush_monkey', tail: 'monkey', hairColor: '#78350F' },
  },
  {
    id: 'chill_guy', group: 'hot_trend', name: 'CHILL GUY', weapon: 'bamboo_staff',
    hp: 230, spd: 5.5, atk: 1.0, banner: '#94A3B8',
    titleVi: 'Gã Thư Giãn Mặc Kệ Đời', titleEn: 'Lowkey Chill Guy',
    quoteVi: 'Tôi chỉ là một anh chàng chill thôi.', quoteEn: "I'm just a chill guy.",
    proj: { nameVi: 'Cốc Cà Phê', nameEn: 'Iced Coffee', shape: 'cup', color: '#D6D3D1', accent: '#78350F', word: 'CHILL', speed: 12, slow: 90 },
    sk6u: { name: 'Pocket Stroll', arch: 'warp_oh', word: 'WHOA', descVi: 'Đi chill ra sau lưng rồi gõ nhẹ.', descEn: 'Strolls behind with an overhead tap.' },
    sk2u: { name: 'Unbothered Upper', arch: 'armor_up', word: 'COOL', descVi: 'Giáp siêu cứng hất nhẹ đối thủ.', descEn: 'Armored calm rising strike.' },
    sup1: { name: 'Lowkey Combo', arch: 'double_wb', word: 'CHILL!', descVi: '2 đòn thư giãn bật tường (50 Rizz).', descEn: 'Calm 2-hit Wall Bounce (50 Rizz).' },
    ult3: { name: 'JUST A CHILL GUY', arch: 'golden', word: 'VIBE!', descVi: 'Bất tử 5 hit mặc kệ sát thương.', descEn: 'Invulnerable 5-hit chill barrage.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#C49A6C', skinShade: '#9A7248', outfitMain: '#64748B', outfitShade: '#475569', outfitAccent: '#CBD5E1', belt: '#1E293B', aura: '#94A3B8', shoe: '#DC2626' },
    head: { baseShape: 'dog', hairOrHat: 'none', eyeStyle: 'closed_chill', mouthStyle: 'chill', prop: 'none', tail: 'none' },
  },
  {
    id: 'tralalero', group: 'hot_trend', name: 'TRALALERO', weapon: 'neon_chakram',
    hp: 225, spd: 6.7, atk: 1.06, banner: '#0284C7',
    titleVi: 'Cá Mập Giày Thể Thao', titleEn: 'Sneaker Shark Legend',
    quoteVi: 'Tralalero Tralala! Giày mới cáu!', quoteEn: 'Tralalero Tralala! Fresh kicks!',
    proj: { nameVi: 'Giày Bay', nameEn: 'Flying Sneaker', shape: 'shoe', color: '#38BDF8', accent: '#FFFFFF', word: 'DRIP!', speed: 15.5 },
    sk6u: { name: 'Drip Shark Dash', arch: 'rush_wb', word: 'ZOOM!', descVi: 'Lướt sóng đạp giày bật tường.', descEn: 'Surfing sneaker rush with Wall Bounce.' },
    sk2u: { name: 'Fin Flip Kick', arch: 'launch', word: 'SPLASH!', descVi: 'Đá vây hất tung lên trời.', descEn: 'Shark-fin rising launcher.' },
    sup1: { name: 'Triple Drip Kick', arch: 'flurry', word: 'SHARK!', descVi: '3 cú đá giày chớp nhoáng (50 Rizz).', descEn: 'Fast 3-hit sneaker barrage (50 Rizz).' },
    ult3: { name: 'OCEAN DRIP TSUNAMI', arch: 'tornado', word: 'TRALALA!', descVi: 'Lốc xoáy cá mập 8 hit không đỡ.', descEn: 'Unblockable 8-hit shark vortex.' },
    combo: 'J → K → 2L → I → j.K → O',
    pal: { skin: '#38BDF8', skinShade: '#0284C7', outfitMain: '#0369A1', outfitShade: '#075985', outfitAccent: '#FFFFFF', belt: '#F8FAFC', aura: '#38BDF8', shoe: '#0EA5E9' },
    head: { baseShape: 'shark', hairOrHat: 'none', eyeStyle: 'dot', mouthStyle: 'shark_teeth', prop: 'nike_shoes', tail: 'shark' },
  },
  {
    id: 'bombardiro', group: 'hot_trend', name: 'BOMBARDIRO', weapon: 'tung_club',
    hp: 260, spd: 5.2, atk: 1.12, banner: '#4D7C0F',
    titleVi: 'Cá Sấu Oanh Tạc', titleEn: 'Bomber Crocodile',
    quoteVi: 'Bombardiro Crocodilo! Dội bom!', quoteEn: 'Bombardiro Crocodilo! Bombs away!',
    proj: { nameVi: 'Bom Cá Sấu', nameEn: 'Croc Bomb', shape: 'bomb', color: '#1E293B', accent: '#EF4444', word: 'BOOM!', speed: 13.5 },
    sk6u: { name: 'Air Raid Ram', arch: 'armor_charge', word: 'BRRR!', descVi: 'Bật cánh lao ủi giáp cứng bật tường.', descEn: 'Armored wing-charge with Wall Bounce.' },
    sk2u: { name: 'Carpet Drop', arch: 'quake_wave', word: 'KABOOM!', descVi: 'Nện bom xuống đất tạo sóng lửa.', descEn: 'Ground slam launching a blast wave.' },
    sup1: { name: 'Bomb Volley', arch: 'barrage', word: 'BOOM x3!', descVi: 'Xả 3 quả bom cùng lúc (50 Rizz).', descEn: 'Launches 3 bombs barrage (50 Rizz).' },
    ult3: { name: 'APOCALYPSE AIRSTRIKE', arch: 'giant_slam', word: 'NUKE!', descVi: 'Hóa lớn thả bom toàn màn hình.', descEn: 'Giant unblockable bomber slam.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#4D7C0F', skinShade: '#365314', outfitMain: '#3F6212', outfitShade: '#1A2E05', outfitAccent: '#F59E0B', belt: '#1E293B', aura: '#84CC16', shoe: '#1C1917' },
    head: { baseShape: 'croc', hairOrHat: 'none', eyeStyle: 'grumpy', mouthStyle: 'shark_teeth', prop: 'wings', tail: 'croc' },
  },
  {
    id: 'ballerina_cap', group: 'hot_trend', name: 'CAPPUCCINA', weapon: 'lotus_blades',
    hp: 205, spd: 6.8, atk: 1.0, banner: '#F472B6',
    titleVi: 'Vũ Công Cà Phê Sữa', titleEn: 'Coffee Cup Ballerina',
    quoteVi: 'Cappuccina xoay điệu nghệ lắm nha!', quoteEn: 'Graceful latte pirouette!',
    proj: { nameVi: 'Tách Cappuccino', nameEn: 'Latte Cup', shape: 'cup', color: '#FDE68A', accent: '#78350F', word: 'SIP!', speed: 14.5 },
    sk6u: { name: 'Pirouette Rush', arch: 'spin_rush', word: 'TWIRL!', descVi: 'Xoay váy hồng lao chém 3 hit.', descEn: '3-hit spinning ballet rush.' },
    sk2u: { name: 'Espresso Vortex', arch: 'vortex_up', word: 'SWIRL!', descVi: 'Hút đối thủ vào vòng xoay bọt sữa.', descEn: 'Foam vortex pull & launcher.' },
    sup1: { name: 'Grand Ballet Loop', arch: 'spin_loop', word: 'ENCORE!', descVi: 'Xoay 5 hit hoa lệ (50 Rizz).', descEn: '5-hit spinning ballet loop (50 Rizz).' },
    ult3: { name: 'OPERA LATTE 9000', arch: 'tornado', word: 'BRAVO!', descVi: 'Cơn lốc 8 hit không thể đỡ.', descEn: 'Unblockable 8-hit latte tornado.' },
    combo: 'J → J → K → 2U → I → j.K → O',
    pal: { skin: '#FEF3C7', skinShade: '#D6B89C', outfitMain: '#F472B6', outfitShade: '#BE185D', outfitAccent: '#FFFFFF', belt: '#FDE047', aura: '#F472B6', shoe: '#EC4899' },
    head: { baseShape: 'cup', hairOrHat: 'tutu_bun', eyeStyle: 'sparkle', mouthStyle: 'smirk', prop: 'tutu', tail: 'none', hairColor: '#78350F' },
  },
  {
    id: 'nihilist_penguin', group: 'hot_trend', name: 'PENGUIN', weapon: 'bamboo_staff',
    hp: 225, spd: 5.0, atk: 1.02, banner: '#64748B',
    titleVi: 'Chim Cánh Cụt Bất Cần', titleEn: 'Nihilist Penguin',
    quoteVi: 'Đi về phía ngọn núi thôi... không quan tâm.', quoteEn: 'Just walking to the mountains.',
    proj: { nameVi: 'Tảng Băng', nameEn: 'Ice Cube', shape: 'brick', color: '#BAE6FD', accent: '#FFFFFF', word: 'MEH', speed: 12, slow: 110 },
    sk6u: { name: 'Mountain March', arch: 'armor_charge', word: 'BYE.', descVi: 'Bước chậm bất khuất có giáp cứng.', descEn: 'Unstoppable deadpan march.' },
    sk2u: { name: 'Existential Slide', arch: 'quake_wave', word: 'VOID', descVi: 'Trượt bụng tạo sóng băng thấp.', descEn: 'Belly slide sending a cold wave.' },
    sup1: { name: 'Nothing Matters', arch: 'double_wb', word: 'NOPE.', descVi: '2 cú vả lạnh lùng bật tường.', descEn: 'Cold 2-hit Wall Bounce.' },
    ult3: { name: 'WALK TO THE ABYSS', arch: 'aura_end', word: 'EMPTY.', descVi: 'Hút vào khoảng không kết liễu.', descEn: 'Draws foe in for a stark finisher.' },
    combo: '2K → L → 6U → O',
    pal: { skin: '#1E293B', skinShade: '#0F172A', outfitMain: '#0F172A', outfitShade: '#020617', outfitAccent: '#F8FAFC', belt: '#F59E0B', aura: '#BAE6FD', shoe: '#F97316' },
    head: { baseShape: 'penguin', hairOrHat: 'none', eyeStyle: 'deadpan', mouthStyle: 'beak', prop: 'none', tail: 'none' },
  },
  {
    id: 'malfoid', group: 'hot_trend', name: 'MALFOID', weapon: 'umad_scepter',
    hp: 205, spd: 6.3, atk: 1.04, banner: '#10B981',
    titleVi: 'Phù Thủy Kiêu Ngạo', titleEn: 'Smug Anime Malfoy',
    quoteVi: 'Hmph! Đừng nghĩ ngươi xứng đấu với ta!', quoteEn: "Hmph! Don't think you're worthy!",
    proj: { nameVi: 'Bùa Lục Bảo', nameEn: 'Hex Spark', shape: 'stare', color: '#10B981', accent: '#FEF08A', word: 'HM!', speed: 15.5 },
    sk6u: { name: 'Tsundere Dash', arch: 'warp_oh', word: 'BAKA!', descVi: 'Lướt ra sau lưng vả đũa phép.', descEn: 'Warps behind with a wand smack.' },
    sk2u: { name: 'Slytherin Ascend', arch: 'launch', word: 'HEX!', descVi: 'Phép thuật lục hất tung lên trời.', descEn: 'Emerald magic launcher.' },
    sup1: { name: 'Pureblood Barrage', arch: 'barrage', word: 'FOOL!', descVi: 'Phóng 3 tia phép liên tiếp.', descEn: 'Fires 3 magic bolts at once.' },
    ult3: { name: 'MY FATHER HEARD', arch: 'lift', word: 'DOOMED!', descVi: 'Đảo trọng lực dập 3 phát phép.', descEn: 'Zero-gravity 3-hit spell slam.' },
    combo: 'J → K → 2U → I → j.K → O',
    pal: { skin: '#FFE4D6', skinShade: '#E2C0B0', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#10B981', belt: '#10B981', aura: '#34D399', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'blonde_slick', eyeStyle: 'side_eye', mouthStyle: 'smirk', prop: 'scarf_green', tail: 'none', hairColor: '#FEF08A' },
  },
  {
    id: 'gucci_morty', group: 'hot_trend', name: 'GUCCI MORTY', weapon: 'mewing_gauntlets',
    hp: 215, spd: 6.2, atk: 1.05, banner: '#FACC15',
    titleVi: 'Cậu Bé Hàng Hiệu', titleEn: 'Designer Drip Boy',
    quoteVi: 'Ôi trời ơi Rick, áo này 5000 đô đó!', quoteEn: 'Aw jeez, this jacket cost 5K!',
    proj: { nameVi: 'Xu Vàng Gucci', nameEn: 'Gold Coin', shape: 'coin', color: '#FACC15', accent: '#FFFFFF', word: 'FLEX!', speed: 15 },
    sk6u: { name: 'Chain Flex Dash', arch: 'rush_wb', word: 'BLING!', descVi: 'Đấm dây chuyền vàng bật tường.', descEn: 'Bling punch causing Wall Bounce.' },
    sk2u: { name: 'Money Rain Upper', arch: 'vortex_up', word: 'CASH!', descVi: 'Tạo xoáy tiền hút địch hất tung.', descEn: 'Cash vortex pull & launch.' },
    sup1: { name: 'Pay-To-Win Blitz', arch: 'barrage', word: 'RICH!', descVi: 'Ném 3 đồng xu vàng + 3 hit.', descEn: 'Throws 3 coins + 3-hit combo.' },
    ult3: { name: 'INFINITE DRIP ERA', arch: 'golden', word: 'LUXURY!', descVi: 'Hóa hoàng kim 5 hit bất tử.', descEn: 'Golden invulnerable 5-hit flex.' },
    combo: 'J → K → L → 6U → O',
    pal: { skin: '#FFE0C2', skinShade: '#DFB693', outfitMain: '#15803D', outfitShade: '#14532D', outfitAccent: '#DC2626', belt: '#FACC15', aura: '#FACC15', shoe: '#FACC15' },
    head: { baseShape: 'round', hairOrHat: 'morty_curl', eyeStyle: 'shades', mouthStyle: 'smirk', prop: 'gold_chain', tail: 'none', hairColor: '#78350F' },
  },
  {
    id: 'moo_deng', group: 'hot_trend', name: 'MOO DENG', weapon: 'bonk_bat',
    hp: 245, spd: 5.9, atk: 1.08, banner: '#F472B6',
    titleVi: 'Hà Mã Lùn Tăng Động', titleEn: 'Chaotic Pygmy Hippo',
    quoteVi: 'NGOẠM! Đừng đụng vô cái gối của tao!', quoteEn: 'CHOMP! Bite every knee!',
    proj: { nameVi: 'Bọt Nước', nameEn: 'Water Splash', shape: 'bubble', color: '#38BDF8', accent: '#FFFFFF', word: 'SPLASH!', speed: 13 },
    sk6u: { name: 'Knee-Bite Charge', arch: 'armor_charge', word: 'CHOMP!', descVi: 'Há mồm húc thẳng bật tường.', descEn: 'Open-mouth armored bite charge.' },
    sk2u: { name: 'Tantrum Splash', arch: 'quake_wave', word: 'REEE!', descVi: 'Dậm chân tung sóng nước thấp.', descEn: 'Stomping low splash shockwave.' },
    sup1: { name: 'Double Chomp!', arch: 'double_wb', word: 'BITE!', descVi: '2 cú ngoạm siêu cứng bật tường.', descEn: 'Armored double bite Wall Bounce.' },
    ult3: { name: 'MEGA HIPPO STAMPEDE', arch: 'giant_slam', word: 'CHOMP!', descVi: 'Hóa khổng lồ cắn trời giáng.', descEn: 'Colossal leaping hippo slam.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#A8A29E', skinShade: '#78716C', outfitMain: '#F472B6', outfitShade: '#BE185D', outfitAccent: '#FDE047', belt: '#78716C', aura: '#F472B6', shoe: '#57534E' },
    head: { baseShape: 'hippo', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'hippo_chomp', prop: 'none', tail: 'none' },
  },
  {
    id: 'scorsese', group: 'hot_trend', name: 'SCORSESE', weapon: 'bamboo_staff',
    hp: 220, spd: 5.3, atk: 1.06, banner: '#E2E8F0',
    titleVi: 'Đạo Diễn "Absolute Cinema"', titleEn: 'Absolute Cinema Master',
    quoteVi: 'Cảnh đánh nhau này... thật tuyệt đối điện ảnh.', quoteEn: 'This fight is... Absolute Cinema.',
    proj: { nameVi: 'Bảng Clapperboard', nameEn: 'Clapperboard', shape: 'clapper', color: '#18181B', accent: '#FFFFFF', word: 'CUT!', speed: 14 },
    sk6u: { name: 'Director Cut Dash', arch: 'rush_wb', word: 'ACTION!', descVi: 'Chỉ đạo lao tới gây bật tường.', descEn: 'Dramatic dash causing Wall Bounce.' },
    sk2u: { name: 'Plot Twist Rise', arch: 'launch', word: 'TWIST!', descVi: 'Cú bẻ lái hất tung lên không.', descEn: 'Plot-twist rising launcher.' },
    sup1: { name: 'Oscar Sweep', arch: 'triple_wave', word: 'ACTION!', descVi: '3 cú đánh điện ảnh + sóng.', descEn: '3-hit cinema beat + wave.' },
    ult3: { name: 'ABSOLUTE CINEMA', arch: 'aura_end', word: 'CINEMA!', descVi: 'Hút vào khung hình kết liễu.', descEn: 'Absolute masterpiece finisher.' },
    combo: 'J → K → 2L → I → j.L → O',
    pal: { skin: '#F1D4C0', skinShade: '#C9A58C', outfitMain: '#18181B', outfitShade: '#09090B', outfitAccent: '#FFFFFF', belt: '#27272A', aura: '#E2E8F0', shoe: '#09090B' },
    head: { baseShape: 'round', hairOrHat: 'balding_grey', eyeStyle: 'glasses_thick', mouthStyle: 'smirk', prop: 'cinema_hands', tail: 'none', hairColor: '#E2E8F0', monoComic: true },
  },
  {
    id: 'dictator_mbappe', group: 'hot_trend', name: 'MBAPPÉ', weapon: 'mewing_gauntlets',
    hp: 250, spd: 6.7, atk: 1.14, banner: '#FACC15',
    titleVi: 'Chủ Tịch Quyền Lực', titleEn: 'Final Boss Chairman',
    quoteVi: 'Ở đây, luật lệ do ta quyết định.', quoteEn: 'I make the rules here.',
    proj: { nameVi: 'Vương Miện', nameEn: 'Golden Crown', shape: 'crown', color: '#FACC15', accent: '#EF4444', word: 'RULE!', speed: 16 },
    sk6u: { name: 'Boardroom Blitz', arch: 'warp_oh', word: 'FIRED!', descVi: 'Dịch chuyển ra sau đánh úp.', descEn: 'Warps behind with executive strike.' },
    sk2u: { name: 'Power Decree', arch: 'vortex_up', word: 'OBEY!', descVi: 'Hút đối thủ bằng quyền lực tối cao.', descEn: 'Vortex pull into rising launch.' },
    sup1: { name: 'Executive Decision', arch: 'warp_punch', word: 'BANNED!', descVi: 'Biến ra sau tung đấm bật tường.', descEn: 'Behind-warp Wall Bounce punch.' },
    ult3: { name: 'SUPREME DICTATOR', arch: 'aura_end', word: 'EMPIRE!', descVi: 'Hút vào kết liễu uy lực tối thượng.', descEn: 'Colossal supreme finisher.' },
    combo: 'J → K → 6U → 4I → O',
    pal: { skin: '#8D5524', skinShade: '#5C3310', outfitMain: '#1E3A8A', outfitShade: '#172554', outfitAccent: '#FACC15', belt: '#FACC15', aura: '#FACC15', shoe: '#111827' },
    head: { baseShape: 'round', hairOrHat: 'crown_cap', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'red_tie', tail: 'none' },
  },

  // ================= ĐỘNG VẬT HUYỀN THOẠI — +10 =================
  {
    id: 'doge', group: 'animals', name: 'DOGE', weapon: 'bonk_bat',
    hp: 235, spd: 5.9, atk: 1.06, banner: '#FBBF24',
    titleVi: 'Shiba Huyền Thoại', titleEn: 'Original Shiba Legend',
    quoteVi: 'Wow. Nhiều võ công. Rất mạnh.', quoteEn: 'Wow. Such fight. Very power.',
    proj: { nameVi: 'Đồng DogeCoin', nameEn: 'DogeCoin', shape: 'coin', color: '#FBBF24', accent: '#FEF08A', word: 'WOW!', speed: 14.5 },
    sk6u: { name: 'Such Dash', arch: 'rush_wb', word: 'MUCH!', descVi: 'Lao tới đẩy văng bật tường.', descEn: 'Golden dash with Wall Bounce.' },
    sk2u: { name: 'Very Uppercut', arch: 'launch', word: 'WOW!', descVi: 'Đòn móc Shiba hất tung.', descEn: 'Shiba rising launcher.' },
    sup1: { name: 'To The Moon!', arch: 'double_wb', word: 'MOON!', descVi: '2 cú đấm vàng bật tường.', descEn: '2-hit lunar Wall Bounce.' },
    ult3: { name: 'VERY LEGENDARY WOW', arch: 'golden', word: 'DOGE!', descVi: 'Hóa hoàng kim 5 hit bất tử.', descEn: 'Golden invulnerable 5-hit combo.' },
    combo: 'J → K → 2L → I → j.K → O',
    pal: { skin: '#FBBF24', skinShade: '#D97706', outfitMain: '#B45309', outfitShade: '#78350F', outfitAccent: '#FEF08A', belt: '#FEF3C7', aura: '#FBBF24', shoe: '#451A03' },
    head: { baseShape: 'dog', hairOrHat: 'none', eyeStyle: 'side_eye', mouthStyle: 'smirk', prop: 'gold_chain', tail: 'shiba' },
  },
  {
    id: 'smudge_cat', group: 'animals', name: 'SMUDGE CAT', weapon: 'bamboo_staff',
    hp: 210, spd: 6.1, atk: 1.0, banner: '#E2E8F0',
    titleVi: 'Mèo Trắng Ăn Salad', titleEn: 'Salad Table Cat',
    quoteVi: 'Tôi chỉ ngồi ăn rau thôi mà sao mắng tôi?', quoteEn: "I didn't do anything!",
    proj: { nameVi: 'Đĩa Salad', nameEn: 'Salad Bowl', shape: 'salad', color: '#4ADE80', accent: '#F8FAFC', word: 'NOPE!', speed: 13 },
    sk6u: { name: 'Table Escape', arch: 'warp_oh', word: 'HUH?', descVi: 'Nhảy ra sau lưng vả vô tội.', descEn: 'Hops behind with innocent slap.' },
    sk2u: { name: 'Salad Toss', arch: 'launch', word: 'YUCK!', descVi: 'Hất đĩa salad tung đối thủ.', descEn: 'Launches foe with salad flip.' },
    sup1: { name: 'Innocent Fury', arch: 'barrage', word: 'MEOW!', descVi: 'Hất 3 đĩa salad liên hoàn.', descEn: '3-plate salad volley.' },
    ult3: { name: 'I HATE VEGETABLES', arch: 'flurry', word: 'HISS!', descVi: '4 hit cào dữ dội không đỡ được.', descEn: 'Unblockable 4-hit hiss combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#F8FAFC', skinShade: '#CBD5E1', outfitMain: '#22C55E', outfitShade: '#15803D', outfitAccent: '#F8FAFC', belt: '#15803D', aura: '#86EFAC', shoe: '#1E293B' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'grumpy', mouthStyle: 'frown', prop: 'salad_bowl', tail: 'cat' },
  },
  {
    id: 'sad_hamster', group: 'animals', name: 'SAD HAMSTER', weapon: 'lotus_blades',
    hp: 200, spd: 6.3, atk: 0.98, banner: '#FDA4AF',
    titleVi: 'Chuột Hamster Kéo Violin', titleEn: 'Tiny Violin Hamster',
    quoteVi: 'Em xin lỗi... nhưng vẫn phải đánh thôi.', quoteEn: '*sad violin intensifies*',
    proj: { nameVi: 'Cây Violin Buồn', nameEn: 'Sad Violin', shape: 'violin', color: '#D97706', accent: '#FDA4AF', word: 'SOB!', speed: 12.5, slow: 110 },
    sk6u: { name: 'Sympathy Dash', arch: 'multi_rush', word: 'SORRY!', descVi: 'Lao khóc nhè đâm 2 hit.', descEn: 'Tearful 2-hit dash strike.' },
    sk2u: { name: 'Crescendo Rise', arch: 'upper_spin', word: '♪ ♪', descVi: 'Kéo đàn xoáy lên chống nhảy.', descEn: 'Spinning violin anti-air.' },
    sup1: { name: 'Tragic Sonata', arch: 'flurry', word: 'WEEPS!', descVi: '4 hit buồn bã tốc độ cao.', descEn: '4-hit sorrowful flurry.' },
    ult3: { name: 'WORLD SMALLEST VIOLIN', arch: 'golden', word: 'TEARS!', descVi: 'Bất tử 5 hit tiếng đàn xé lòng.', descEn: 'Invulnerable 5-hit sad symphony.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FED7AA', skinShade: '#D6A47C', outfitMain: '#EC4899', outfitShade: '#9D174D', outfitAccent: '#FFFFFF', belt: '#FDE047', aura: '#FDA4AF', shoe: '#831843' },
    head: { baseShape: 'round', hairOrHat: 'plush_ears', eyeStyle: 'teary_big', mouthStyle: 'frown', prop: 'violin', tail: 'none', hairColor: '#D97706' },
  },
  {
    id: 'huh_cat', group: 'animals', name: 'HUH CAT', weapon: 'umad_scepter',
    hp: 215, spd: 6.0, atk: 1.0, banner: '#FDE047',
    titleVi: 'Mèo "Hả?" Ngơ Ngác', titleEn: 'Confused Huh? Cat',
    quoteVi: 'Hả? Gì vậy? Tự nhiên đánh nhau hả?', quoteEn: 'Huh? Wait what?',
    proj: { nameVi: 'Dấu Chấm Hỏi', nameEn: 'Huh? Sign', shape: 'sign', color: '#FDE047', accent: '#141026', word: 'HUH?', speed: 14 },
    sk6u: { name: 'Confused Bump', arch: 'rush_wb', word: 'HUH?', descVi: 'Lơ ngơ húc mạnh bật tường.', descEn: 'Accidental Wall Bounce bump.' },
    sk2u: { name: 'Wait What Upper', arch: 'launch', word: 'EH?!', descVi: 'Ngơ ngác hất tung lên trời.', descEn: 'Surprised rising launcher.' },
    sup1: { name: 'Huh? Huh? Huh?', arch: 'barrage', word: 'HUH?!', descVi: 'Bắn 3 dấu "?" liên tiếp.', descEn: 'Fires 3 "?" signs barrage.' },
    ult3: { name: 'TOTAL CONFUSION', arch: 'lift', word: 'WHAT?!', descVi: 'Đảo trọng lực 3 cú ngáo ngơ.', descEn: 'Zero-gravity 3-hit confusion slam.' },
    combo: 'J → K → 2L → I → O',
    pal: { skin: '#CBD5E1', skinShade: '#94A3B8', outfitMain: '#475569', outfitShade: '#334155', outfitAccent: '#FDE047', belt: '#FDE047', aura: '#FDE047', shoe: '#1E293B' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'pop_o', prop: 'none', tail: 'cat' },
  },
  {
    id: 'pop_cat', group: 'animals', name: 'POP CAT', weapon: 'mewing_gauntlets',
    hp: 210, spd: 6.5, atk: 1.04, banner: '#F97316',
    titleVi: 'Mèo Há Mồm *POP*', titleEn: 'Oatmeal Pop Cat',
    quoteVi: 'POP! POP! POP! POP!', quoteEn: 'POP! POP! POP! POP!',
    proj: { nameVi: 'Sóng Pop!', nameEn: 'Pop Ring', shape: 'ring', color: '#FB923C', accent: '#FFFFFF', word: 'POP!', speed: 15.5 },
    sk6u: { name: 'Rapid Pop Dash', arch: 'multi_rush', word: 'POP!', descVi: 'Lao tới táp 2 tiếng POP!', descEn: '2-hit rapid pop dash.' },
    sk2u: { name: 'Mega Pop Upper', arch: 'launch', word: 'POOP!', descVi: 'Há mồm siêu to hất tung.', descEn: 'Giant-mouth launcher.' },
    sup1: { name: '1000 Clicks Pop', arch: 'spin_loop', word: 'POP x5!', descVi: '5 hit nhịp POP siêu nhanh.', descEn: '5-hit hyper click blitz.' },
    ult3: { name: 'GLOBAL POP RECORD', arch: 'tornado', word: 'POP!!', descVi: 'Cơn lốc 8 tiếng POP không đỡ.', descEn: 'Unblockable 8-hit pop storm.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FEF3C7', skinShade: '#D6B89C', outfitMain: '#EA580C', outfitShade: '#9A3412', outfitAccent: '#FFFFFF', belt: '#FDE047', aura: '#FB923C', shoe: '#451A03' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'pop_o', prop: 'none', tail: 'cat' },
  },
  {
    id: 'maxwell_cat', group: 'animals', name: 'MAXWELL', weapon: 'neon_chakram',
    hp: 220, spd: 6.4, atk: 1.02, banner: '#38BDF8',
    titleVi: 'Mèo Tuxedo Xoay 3D', titleEn: 'Spinning Tuxedo Cat',
    quoteVi: 'Meow (nhạc synth xoay vòng vui nhộn).', quoteEn: '*happy spinning synth music*',
    proj: { nameVi: 'Đĩa Synth', nameEn: 'Spin Disc', shape: 'ring', color: '#38BDF8', accent: '#FFFFFF', word: 'SPIN!', speed: 14.5 },
    sk6u: { name: 'Tuxedo Spin Dash', arch: 'spin_rush', word: 'VIBE!', descVi: 'Xoay 3D lao chém 3 hit.', descEn: '3D-spin 3-hit dash.' },
    sk2u: { name: 'Orbit Float', arch: 'vortex_up', word: 'FLOAT!', descVi: 'Hút đối thủ xoay bay lên.', descEn: 'Vortex spin launcher.' },
    sup1: { name: 'Maxwell Theme', arch: 'spin_loop', word: 'MEOW!', descVi: 'Xoay 5 hit theo điệu nhạc.', descEn: '5-hit musical spin loop.' },
    ult3: { name: 'INFINITE 3D SPIN', arch: 'tornado', word: 'MAX!', descVi: 'Lốc tuxedo 8 hit không đỡ.', descEn: 'Unblockable 8-hit spin vortex.' },
    combo: 'J → K → 2U → I → O',
    pal: { skin: '#18181B', skinShade: '#09090B', outfitMain: '#18181B', outfitShade: '#09090B', outfitAccent: '#FFFFFF', belt: '#FFFFFF', aura: '#38BDF8', shoe: '#FFFFFF' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'dot', mouthStyle: 'cat_3', prop: 'bowtie', tail: 'cat' },
  },
  {
    id: 'crying_cat', group: 'animals', name: 'CRYING CAT', weapon: 'bamboo_staff',
    hp: 215, spd: 5.8, atk: 1.02, banner: '#60A5FA',
    titleVi: 'Mèo Khóc Giơ Ngón Cái', titleEn: 'Thumbs-Up Crying Cat',
    quoteVi: 'Tôi ổn mà... thật sự ổn... *hức*', quoteEn: "I'm fine really... *sniff*",
    proj: { nameVi: 'Nước Mắt', nameEn: 'Tear Drop', shape: 'bubble', color: '#60A5FA', accent: '#FFFFFF', word: 'FINE!', speed: 12.5, slow: 100 },
    sk6u: { name: 'Painful Dash', arch: 'rush_wb', word: 'OKEY!', descVi: 'Vừa khóc vừa lao bật tường.', descEn: 'Tearful Wall Bounce dash.' },
    sk2u: { name: 'Emotional Upper', arch: 'armor_up', word: 'SNIFF!', descVi: 'Giáp cứng hất tung khi buồn.', descEn: 'Armored emotional uppercut.' },
    sup1: { name: 'It Is What It Is', arch: 'flurry', word: 'GOOD!', descVi: '4 đòn giơ ngón cái đầy nước mắt.', descEn: '4-hit thumbs-up flurry.' },
    ult3: { name: 'ABSOLUTELY FINE!!', arch: 'golden', word: 'FINE!!', descVi: 'Bất tử 5 hit giữa cơn mưa nước mắt.', descEn: 'Invulnerable 5-hit tear burst.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#CBD5E1', skinShade: '#94A3B8', outfitMain: '#2563EB', outfitShade: '#1D4ED8', outfitAccent: '#DBEAFE', belt: '#1E3A8A', aura: '#60A5FA', shoe: '#1E293B' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'teary_big', mouthStyle: 'frown', prop: 'thumbs_up', tail: 'cat' },
  },
  {
    id: 'grumpy_cat', group: 'animals', name: 'GRUMPY CAT', weapon: 'lotus_blades',
    hp: 225, spd: 5.7, atk: 1.08, banner: '#A8A29E',
    titleVi: 'Mèo Cau Có Huyền Thoại', titleEn: 'The Original Grump',
    quoteVi: 'Tôi từng vui một lần. Ghét lắm.', quoteEn: 'I had fun once. It was awful.',
    proj: { nameVi: 'Lời Chửi "NO."', nameEn: 'Big "NO."', shape: 'brick', color: '#57534E', accent: '#FFFFFF', word: 'NO.', speed: 14 },
    sk6u: { name: 'Cranky Slash', arch: 'rush_wb', word: 'NO.', descVi: 'Cào khó chịu gây bật tường.', descEn: 'Grumpy Wall Bounce slash.' },
    sk2u: { name: 'Hate Everything', arch: 'quake_wave', word: 'HMPH!', descVi: 'Đập đất sóng xám cực khó chịu.', descEn: 'Cranky ground shockwave.' },
    sup1: { name: 'Triple NO!', arch: 'double_wb', word: 'NO!', descVi: '2 nhát cào phá thủ bật tường.', descEn: '2-hit angry Wall Bounce.' },
    ult3: { name: 'GOOD. I HATE IT.', arch: 'aura_end', word: 'GO AWAY', descVi: 'Hút vào tát thẳng mặt siêu đau.', descEn: 'Grumpy colossal finisher.' },
    combo: 'J → K → L → O',
    pal: { skin: '#E7E5E4', skinShade: '#A8A29E', outfitMain: '#44403C', outfitShade: '#292524', outfitAccent: '#F59E0B', belt: '#292524', aura: '#A8A29E', shoe: '#1C1917' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'grumpy', mouthStyle: 'frown', prop: 'none', tail: 'cat' },
  },
  {
    id: 'nyan_cat', group: 'animals', name: 'NYAN CAT', weapon: 'neon_chakram',
    hp: 205, spd: 7.0, atk: 1.02, banner: '#EC4899',
    titleVi: 'Mèo Bánh Cầu Vồng', titleEn: 'Rainbow Pop-Tart Cat',
    quoteVi: 'Nyan nyan nyan nyan nyan!', quoteEn: 'Nyan nyan nyan nyan nyan!',
    proj: { nameVi: 'Cầu Vồng Pixel', nameEn: 'Rainbow Beam', shape: 'rainbow', color: '#EC4899', accent: '#22D3EE', word: 'NYAN!', speed: 16 },
    sk6u: { name: 'Rainbow Dash', arch: 'spin_rush', word: 'NYAN!', descVi: 'Bay cầu vồng lao 3 hit.', descEn: '3-hit rainbow comet rush.' },
    sk2u: { name: 'Star Burst Flip', arch: 'upper_spin', word: 'SPARK!', descVi: 'Xoay sao hồng chống nhảy.', descEn: 'Starry spinning anti-air.' },
    sup1: { name: 'Nyan Highway', arch: 'spin_loop', word: 'NYAN!', descVi: '5 hit cầu vồng siêu tốc.', descEn: '5-hit hyper rainbow loop.' },
    ult3: { name: '10-HOUR NYAN LOOP', arch: 'tornado', word: 'NYAN!!', descVi: 'Lốc cầu vồng 8 hit bất tận.', descEn: 'Unblockable 8-hit nyan storm.' },
    combo: 'J → J → K → 6U → I → O',
    pal: { skin: '#94A3B8', skinShade: '#64748B', outfitMain: '#F472B6', outfitShade: '#DB2777', outfitAccent: '#22D3EE', belt: '#FDE047', aura: '#EC4899', shoe: '#22D3EE' },
    head: { baseShape: 'cat', hairOrHat: 'none', eyeStyle: 'sparkle', mouthStyle: 'cat_3', prop: 'rainbow_poptart', tail: 'cat' },
  },
  {
    id: 'big_floppa', group: 'animals', name: 'BIG FLOPPA', weapon: 'mewing_gauntlets',
    hp: 265, spd: 5.5, atk: 1.12, banner: '#D97706',
    titleVi: 'Linh Miêu Tai Nhọn', titleEn: 'Big Caracal Boss',
    quoteVi: 'Đừng bao giờ động vào xi măng của tao.', quoteEn: 'Respect the ears.',
    proj: { nameVi: 'Gạch Xi Măng', nameEn: 'Cement Block', shape: 'brick', color: '#94A3B8', accent: '#1E293B', word: 'FLOP!', speed: 13.5 },
    sk6u: { name: 'Floppa Ram', arch: 'armor_charge', word: 'HEAVY!', descVi: 'Húc vai giáp siêu cứng bật tường.', descEn: 'Armored caracal charge.' },
    sk2u: { name: 'Ear-Flick Launch', arch: 'launch', word: 'SMACK!', descVi: 'Quật tai hất tung lên trời.', descEn: 'Heavy rising launcher.' },
    sup1: { name: 'Heavy Flop', arch: 'double_wb', word: 'BOOM!', descVi: '2 cú đập hạng nặng bật tường.', descEn: '2-hit heavy Wall Bounce.' },
    ult3: { name: 'FANTER OVERDRIVE', arch: 'giant_slam', word: 'FLOPPA!', descVi: 'Hóa to đè bẹp đấu trường.', descEn: 'Giant leaping caracal slam.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#D9A066', skinShade: '#9A6B3A', outfitMain: '#78350F', outfitShade: '#451A03', outfitAccent: '#FDE047', belt: '#1C1917', aura: '#F59E0B', shoe: '#292524' },
    head: { baseShape: 'cat', hairOrHat: 'tuft_ears', eyeStyle: 'deadpan', mouthStyle: 'smirk', prop: 'gold_chain', tail: 'cat', hairColor: '#1C1917' },
  },

  // ================= VẼ TAY, HOẠT HÌNH & INTERNET ICONS — +10 =================
  {
    id: 'panda_baozou', group: 'icons', name: 'PANDA MEME', weapon: 'bonk_bat',
    hp: 225, spd: 6.0, atk: 1.06, banner: '#F8FAFC',
    titleVi: 'Gấu Trúc Cà Khịa Baozou', titleEn: 'Reaction Panda Icon',
    quoteVi: 'Đánh thế này cũng gọi là combo à?', quoteEn: 'You call that a combo?',
    proj: { nameVi: 'Gạch Cà Khịa', nameEn: 'Roast Brick', shape: 'brick', color: '#E2E8F0', accent: '#141026', word: 'RATIO!', speed: 14.5 },
    sk6u: { name: 'Comment Section', arch: 'rush_wb', word: 'ROAST!', descVi: 'Bình luận dạo đẩy văng bật tường.', descEn: 'Savage dash causing Wall Bounce.' },
    sk2u: { name: 'Smug Counter', arch: 'armor_up', word: 'LMAO', descVi: 'Giáp cứng cười khẩy hất tung.', descEn: 'Armored smug counter launch.' },
    sup1: { name: 'Keyboard Storm', arch: 'barrage', word: 'SPAM!', descVi: 'Xả 3 gạch chữ liên thanh.', descEn: '3-projectile spam barrage.' },
    ult3: { name: 'EMOTIONAL ROAST', arch: 'flurry', word: 'SAVAGE!', descVi: '4 hit cà khịa không đỡ được.', descEn: 'Unblockable 4-hit roast flurry.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFFFFF', skinShade: '#D4D4D8', outfitMain: '#18181B', outfitShade: '#09090B', outfitAccent: '#FFFFFF', belt: '#FFFFFF', aura: '#E2E8F0', shoe: '#09090B' },
    head: { baseShape: 'panda', hairOrHat: 'none', eyeStyle: 'squint_smug', mouthStyle: 'yao_laugh', prop: 'none', tail: 'none', monoComic: true },
  },
  {
    id: 'stonks_man', group: 'icons', name: 'STONKS MAN', weapon: 'umad_scepter',
    hp: 220, spd: 5.9, atk: 1.06, banner: '#22C55E',
    titleVi: 'Meme Man Đầu Tư Đỉnh Cao', titleEn: 'Stonks 3D Icon',
    quoteVi: 'Đấm hụt? Không sao. STONKS!', quoteEn: 'Whiffed combo? Still STONKS.',
    proj: { nameVi: 'Mũi Tên Xanh', nameEn: 'Stonks Arrow', shape: 'arrow', color: '#22C55E', accent: '#FEF08A', word: 'STONKS!', speed: 15 },
    sk6u: { name: 'Bull Run Dash', arch: 'rush_wb', word: 'PUMP!', descVi: 'Mũi tên tăng vọt bật tường.', descEn: 'Green candle dash Wall Bounce.' },
    sk2u: { name: 'Chart Breakout', arch: 'launch', word: 'MOON!', descVi: 'Biểu đồ phóng thẳng lên trời.', descEn: 'Rising chart launcher.' },
    sup1: { name: 'Market Surge', arch: 'barrage', word: 'UP!', descVi: 'Bắn 3 mũi tên xanh liên tiếp.', descEn: '3-arrow market rally.' },
    ult3: { name: 'INFINITE STONKS', arch: 'golden', word: 'STONKS!', descVi: 'Lãi kép bất tử 5 hit liên hoàn.', descEn: 'Golden 5-hit bull market.' },
    combo: 'J → K → 2L → I → O',
    pal: { skin: '#C7D2FE', skinShade: '#818CF8', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#22C55E', belt: '#22C55E', aura: '#4ADE80', shoe: '#0F172A' },
    head: { baseShape: 'mannequin', hairOrHat: 'none', eyeStyle: 'deadpan', mouthStyle: 'smirk', prop: 'stonks_arrow', tail: 'none' },
  },
  {
    id: 'skibidi_toilet', group: 'icons', name: 'SKIBIDI', weapon: 'tung_club',
    hp: 255, spd: 5.8, atk: 1.08, banner: '#38BDF8',
    titleVi: 'Bồn Cầu Gen Alpha', titleEn: 'Singing Toilet Boss',
    quoteVi: 'Brrr Skibidi Dop Dop Yes Yes!', quoteEn: 'Skibidi Dop Dop Yes Yes!',
    proj: { nameVi: 'Bọt Nước Xoáy', nameEn: 'Flush Ring', shape: 'ring', color: '#38BDF8', accent: '#FFFFFF', word: 'FLUSH!', speed: 14.5 },
    sk6u: { name: 'Plunger Charge', arch: 'armor_charge', word: 'DOP!', descVi: 'Lao cả bồn cầu giáp cứng.', descEn: 'Armored porcelain charge.' },
    sk2u: { name: 'Geyser Flush', arch: 'vortex_up', word: 'YES!', descVi: 'Nước xoáy hút địch hất tung.', descEn: 'Swirling flush vortex launcher.' },
    sup1: { name: 'Dop Dop Beat', arch: 'spin_loop', word: 'SKIBIDI!', descVi: '5 hit xoay bồn cầu hỗn loạn.', descEn: '5-hit chaotic flush spin.' },
    ult3: { name: 'ULTIMATE MEGA FLUSH', arch: 'giant_slam', word: 'FLUSH!!', descVi: 'Hóa khổng lồ dội nước toàn sàn.', descEn: 'Giant toilet slam finish.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FFE0C2', skinShade: '#D6A984', outfitMain: '#F8FAFC', outfitShade: '#CBD5E1', outfitAccent: '#38BDF8', belt: '#94A3B8', aura: '#38BDF8', shoe: '#475569' },
    head: { baseShape: 'toilet', hairOrHat: 'balding_dark', eyeStyle: 'wide_stare', mouthStyle: 'teeth_big', prop: 'toilet_collar', tail: 'none', hairColor: '#1E293B' },
  },
  {
    id: 'kermit', group: 'icons', name: 'KERMIT', weapon: 'bamboo_staff',
    hp: 215, spd: 6.1, atk: 1.0, banner: '#4ADE80',
    titleVi: 'Ếch Xanh Uống Trà', titleEn: 'Tea-Sipping Frog',
    quoteVi: 'Đó không phải việc của tôi... *uống trà*', quoteEn: "But that's none of my business.",
    proj: { nameVi: 'Tách Trà Nóng', nameEn: 'Drama Tea', shape: 'cup', color: '#4ADE80', accent: '#FEF08A', word: 'TEA!', speed: 14, slow: 90 },
    sk6u: { name: 'Spill The Tea', arch: 'warp_oh', word: 'SIP!', descVi: 'Biến ra sau lưng hắt trà nóng.', descEn: 'Warps behind to spill the tea.' },
    sk2u: { name: 'Evil Kermit Leap', arch: 'upper_spin', word: 'DO IT!', descVi: 'Xoay bật nhảy chống không.', descEn: 'Spinning leap anti-air.' },
    sup1: { name: 'Drama Storm', arch: 'barrage', word: 'GOSSIP!', descVi: 'Tạt 3 tách trà liên tiếp.', descEn: '3-cup drama tea volley.' },
    ult3: { name: 'NONE OF MY BUSINESS', arch: 'flurry', word: 'SIP!!', descVi: '4 hit ung dung không thể đỡ.', descEn: 'Unblockable 4-hit calm combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#65A30D', skinShade: '#4D7C0F', outfitMain: '#16A34A', outfitShade: '#15803D', outfitAccent: '#BEF264', belt: '#BEF264', aura: '#4ADE80', shoe: '#365314' },
    head: { baseShape: 'frog', hairOrHat: 'none', eyeStyle: 'dot', mouthStyle: 'smirk', prop: 'teacup', tail: 'none' },
  },
  {
    id: 'spongebob', group: 'icons', name: 'SPONGEBOB', weapon: 'umad_scepter',
    hp: 215, spd: 6.4, atk: 1.02, banner: '#FDE047',
    titleVi: 'Bọt Biển Nhại Giọng', titleEn: 'Mocking Sponge Parody',
    quoteVi: 'mAy cÓ bIếT cOmBo kHôNg vẬy?', quoteEn: 'dO yOu eVeN cOmBo?',
    proj: { nameVi: 'Bong Bóng Xà Phòng', nameEn: 'Bubble', shape: 'bubble', color: '#38BDF8', accent: '#FEF08A', word: 'BUBBLE!', speed: 13.5 },
    sk6u: { name: 'Mocking Rush', arch: 'multi_rush', word: 'HAHA!', descVi: 'Lao tới nhại giọng đánh 2 hit.', descEn: '2-hit mocking dash combo.' },
    sk2u: { name: 'Karate Spatula', arch: 'launch', word: 'HIYA!', descVi: 'Xẻng lật hất tung lên trời.', descEn: 'Spatula rising launcher.' },
    sup1: { name: 'Imagination!', arch: 'spin_loop', word: 'MAGIC!', descVi: 'Xoay 5 hit đầy trí tưởng tượng.', descEn: '5-hit rainbow imagination spin.' },
    ult3: { name: 'READY!! PROMOTION!', arch: 'golden', word: 'READY!', descVi: 'Hóa vàng bất tử 5 hit siêu vui.', descEn: 'Golden 5-hit bubble frenzy.' },
    combo: 'J → J → K → 2U → I → O',
    pal: { skin: '#FDE047', skinShade: '#EAB308', outfitMain: '#FFFFFF', outfitShade: '#CBD5E1', outfitAccent: '#EF4444', belt: '#78350F', aura: '#FDE047', shoe: '#09090B' },
    head: { baseShape: 'sponge', hairOrHat: 'none', eyeStyle: 'wide_stare', mouthStyle: 'buck_teeth', prop: 'red_tie', tail: 'none' },
  },
  {
    id: 'shrek', group: 'icons', name: 'SHREK', weapon: 'tung_club',
    hp: 270, spd: 5.1, atk: 1.14, banner: '#65A30D',
    titleVi: 'Chằn Tinh Đầm Lầy', titleEn: 'Swamp Ogre Legend',
    quoteVi: 'Cút khỏi đầm lầy của ta ngay!', quoteEn: 'Get out of my swamp!',
    proj: { nameVi: 'Củ Hành Tây', nameEn: 'Onion', shape: 'bubble', color: '#FEF3C7', accent: '#A855F7', word: 'LAYERS!', speed: 12.5 },
    sk6u: { name: 'Swamp Tackle', arch: 'armor_charge', word: 'ROAR!', descVi: 'Húc giáp siêu cứng đẩy bật tường.', descEn: 'Armored ogre Wall Bounce.' },
    sk2u: { name: 'Ogre Earthquake', arch: 'quake_wave', word: 'STOMP!', descVi: 'Dậm đất sóng bùn hất tung.', descEn: 'Swamp quake low wave.' },
    sup1: { name: 'Onion Smash', arch: 'double_wb', word: 'SMASH!', descVi: '2 cú nện hạng nặng bật tường.', descEn: '2-hit ogre Wall Bounce.' },
    ult3: { name: 'MY SWAMP!!', arch: 'giant_slam', word: 'OGRE!!', descVi: 'Hóa khổng lồ giáng trời giáng đất.', descEn: 'Colossal swamp slam finish.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#84CC16', skinShade: '#4D7C0F', outfitMain: '#E7E5E4', outfitShade: '#A8A29E', outfitAccent: '#78350F', belt: '#451A03', aura: '#84CC16', shoe: '#451A03' },
    head: { baseShape: 'ogre', hairOrHat: 'none', eyeStyle: 'grumpy', mouthStyle: 'smirk', prop: 'none', tail: 'none' },
  },
  {
    id: 'tho_bay_mau', group: 'icons', name: 'THỎ BẢY MÀU', weapon: 'bonk_bat',
    hp: 215, spd: 6.7, atk: 1.05, banner: '#F472B6',
    titleVi: 'Thỏ Trắng Lầy Lội', titleEn: 'Sassy White Bunny',
    quoteVi: 'Nghe lời anh đi, ăn đòn không trượt phát nào.', quoteEn: 'Trust me bro, take this bonk.',
    proj: { nameVi: 'Củ Cà Rốt', nameEn: 'Carrot', shape: 'carrot', color: '#FB923C', accent: '#22C55E', word: 'BONK!', speed: 15.5 },
    sk6u: { name: 'Cà Khịa Dash', arch: 'warp_oh', word: 'GÌ ZẬY!', descVi: 'Lướt ra sau lưng vả cực lầy.', descEn: 'Warps behind with sassy smack.' },
    sk2u: { name: 'Cú Đá Lầy', arch: 'launch', word: 'BAY NÈ!', descVi: 'Đá hất tung lên trời.', descEn: 'Cheeky bunny launcher.' },
    sup1: { name: 'Bão Cà Rốt', arch: 'barrage', word: 'CHẠY ĐI!', descVi: 'Xả 3 củ cà rốt + 3 hit.', descEn: '3-carrot volley barrage.' },
    ult3: { name: 'TUYỆT KỸ BẢY MÀU', arch: 'flurry', word: 'ĐAU CHƯA!', descVi: '4 hit lầy lội không đỡ được.', descEn: 'Unblockable 4-hit rainbow bonk.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFFFFF', skinShade: '#E2E8F0', outfitMain: '#F8FAFC', outfitShade: '#CBD5E1', outfitAccent: '#EC4899', belt: '#22D3EE', aura: '#F472B6', shoe: '#EC4899' },
    head: { baseShape: 'bunny', hairOrHat: 'none', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'none', tail: 'bunny' },
  },
  {
    id: 'quynh_aka', group: 'icons', name: 'QUỲNH AKA', weapon: 'umad_scepter',
    hp: 210, spd: 6.4, atk: 1.04, banner: '#EC4899',
    titleVi: 'Thánh Phát Ngôn Cà Khịa', titleEn: 'Sassy Roaster Icon',
    quoteVi: 'Ủa alo? Đánh nhau kiểu gì mắc cười vậy?', quoteEn: 'Excuse me? What was that move?',
    proj: { nameVi: 'Lời Nói Gắt', nameEn: 'Sassy Note', shape: 'sign', color: '#F472B6', accent: '#FFFFFF', word: 'ỦA ALO?', speed: 15 },
    sk6u: { name: 'Xéo Xắt Dash', arch: 'rush_wb', word: 'CHUẨN!', descVi: 'Lướt tới vả bật tường.', descEn: 'Sharp dash causing Wall Bounce.' },
    sk2u: { name: 'Cãi Cùn Upper', arch: 'upper_spin', word: 'GÌ ĐÓ?', descVi: 'Xoay phản công chống nhảy.', descEn: 'Spinning sassy anti-air.' },
    sup1: { name: 'Phát Ngôn Gắt', arch: 'barrage', word: 'ĐÚNG RỒI!', descVi: 'Bắn 3 biển chữ liên thanh.', descEn: '3-sign roast volley.' },
    ult3: { name: 'BÀ HOÀNG CÀ KHỊA', arch: 'flurry', word: 'HẾT CÃI!', descVi: '4 hit dồn sát thương cực gắt.', descEn: 'Unblockable 4-hit sass combo.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#EC4899', outfitShade: '#BE185D', outfitAccent: '#FDE047', belt: '#1E293B', aura: '#F472B6', shoe: '#BE185D' },
    head: { baseShape: 'round', hairOrHat: 'bob_clip', eyeStyle: 'side_eye', mouthStyle: 'smirk', prop: 'none', tail: 'none', hairColor: '#1E1B4B' },
  },
  {
    id: 'fine_dog', group: 'icons', name: 'FINE DOG', weapon: 'bamboo_staff',
    hp: 235, spd: 5.5, atk: 1.04, banner: '#F97316',
    titleVi: 'Chó Uống Cà Phê Giữa Lửa', titleEn: 'This Is Fine Dog',
    quoteVi: 'Mọi thứ vẫn ổn... hoàn toàn ổn.', quoteEn: 'This is fine.',
    proj: { nameVi: 'Cầu Lửa', nameEn: 'Room Fire', shape: 'fire', color: '#F97316', accent: '#FEF08A', word: 'FINE!', speed: 13.5 },
    sk6u: { name: 'Calm In Fire', arch: 'armor_charge', word: 'FINE.', descVi: 'Đi xuyên lửa có giáp cứng.', descEn: 'Armored fiery stroll charge.' },
    sk2u: { name: 'Coffee Flare', arch: 'quake_wave', word: 'HOT!', descVi: 'Sóng lửa thấp từ tách cà phê.', descEn: 'Low flame wave burst.' },
    sup1: { name: 'Burning Room', arch: 'barrage', word: 'FINE x3!', descVi: 'Phóng 3 quả cầu lửa.', descEn: '3-fireball calm volley.' },
    ult3: { name: 'I AM OKAY WITH THIS', arch: 'golden', word: 'FINE!!', descVi: 'Bất tử 5 hit giữa biển lửa.', descEn: 'Invulnerable 5-hit inferno.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FBBF24', skinShade: '#D97706', outfitMain: '#EA580C', outfitShade: '#9A3412', outfitAccent: '#FEF08A', belt: '#78350F', aura: '#F97316', shoe: '#451A03' },
    head: { baseShape: 'dog', hairOrHat: 'bowler_hat', eyeStyle: 'wide_stare', mouthStyle: 'awkward', prop: 'fire_aura', tail: 'shiba', hairColor: '#292524' },
  },
  {
    id: 'dr_livesey', group: 'icons', name: 'DR. LIVESEY', weapon: 'lotus_blades',
    hp: 255, spd: 6.4, atk: 1.12, banner: '#F59E0B',
    titleVi: 'Bác Sĩ Phonk Walk', titleEn: 'Phonk Strut Doctor',
    quoteVi: 'Rượu và Cái Chết đều có nghĩa là một!', quoteEn: 'Rum and Death mean the same!',
    proj: { nameVi: 'Bùa Năng Lượng', nameEn: 'Phonk Wave', shape: 'stare', color: '#F59E0B', accent: '#FFFFFF', word: 'CHAD!', speed: 16 },
    sk6u: { name: 'Phonk Walk Dash', arch: 'armor_charge', word: 'HA HA!', descVi: 'Bước hiên ngang giáp cứng bật tường.', descEn: 'Armored phonk strut charge.' },
    sk2u: { name: 'Alpha Saber Spin', arch: 'upper_spin', word: 'SWAG!', descVi: 'Chém xoay kiếm chống nhảy.', descEn: 'Spinning saber anti-air.' },
    sup1: { name: 'Doctor Orders', arch: 'flurry', word: 'BOOM!', descVi: '4 nhát kiếm dũng mãnh.', descEn: '4-hit heroic saber flurry.' },
    ult3: { name: 'ULTIMATE PHONK WALK', arch: 'golden', word: 'LEGEND!', descVi: 'Bất tử hiên ngang 5 hit tối thượng.', descEn: 'Invulnerable 5-hit phonk march.' },
    combo: 'J → K → 2U → I → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#FACC15', belt: '#FACC15', aura: '#FBBF24', shoe: '#09090B' },
    head: { baseShape: 'jaw', hairOrHat: 'white_wig', eyeStyle: 'dot', mouthStyle: 'teeth_big', prop: 'bowtie', tail: 'none', hairColor: '#FFFFFF' },
  },

  // ================= NGƯỜI THẬT & PHIM ẢNH — +12 =================
  {
    id: 'harold', group: 'real_movies', name: 'HAROLD', weapon: 'bamboo_staff',
    hp: 220, spd: 5.5, atk: 1.02, banner: '#60A5FA',
    titleVi: 'Ông Lão Cười Gượng', titleEn: 'Hide The Pain Harold',
    quoteVi: 'Bên trong đau lắm... nhưng vẫn cười tươi.', quoteEn: 'Inside it hurts... *smiles*',
    proj: { nameVi: 'Cốc Trà Gượng', nameEn: 'Coffee Mug', shape: 'cup', color: '#FFFFFF', accent: '#3B82F6', word: 'PAIN', speed: 13 },
    sk6u: { name: 'Awkward Lunge', arch: 'rush_wb', word: 'FINE!', descVi: 'Cười gượng lao tới bật tường.', descEn: 'Forced-smile Wall Bounce dash.' },
    sk2u: { name: 'Hidden Pain Rise', arch: 'armor_up', word: 'OW...', descVi: 'Giáp cứng chịu đau phản công.', descEn: 'Armored pain-tank uppercut.' },
    sup1: { name: 'Stock Photo Fury', arch: 'double_wb', word: 'SMILE!', descVi: '2 cú đập đầy nỗi đau bật tường.', descEn: '2-hit stock-photo Wall Bounce.' },
    ult3: { name: 'HIDE THE PAIN!!', arch: 'golden', word: 'PAIN!!', descVi: 'Nén đau hóa bất tử 5 hit.', descEn: 'Invulnerable 5-hit hidden pain.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#F1D4C0', skinShade: '#C9A58C', outfitMain: '#3B82F6', outfitShade: '#1D4ED8', outfitAccent: '#DBEAFE', belt: '#1E293B', aura: '#60A5FA', shoe: '#334155' },
    head: { baseShape: 'round', hairOrHat: 'balding_grey', eyeStyle: 'white_brows', mouthStyle: 'awkward', prop: 'coffee_mug', tail: 'none', hairColor: '#E2E8F0' },
  },
  {
    id: 'cricket_uncle', group: 'real_movies', name: 'CHÚ CHỐNG NẠNH', weapon: 'bonk_bat',
    hp: 245, spd: 5.3, atk: 1.08, banner: '#BE123C',
    titleVi: 'Ông Chú Thất Vọng Toàn Tập', titleEn: 'Disappointed Cricket Fan',
    quoteVi: 'Đánh đấm gì thế này... cạn lời luôn.', quoteEn: 'Not even mad. Just disappointed.',
    proj: { nameVi: 'Ánh Nhìn Cạn Lời', nameEn: 'Stare Wave', shape: 'stare', color: '#E11D48', accent: '#FEF08A', word: 'SIGH', speed: 14 },
    sk6u: { name: 'Hands-On-Hips Ram', arch: 'armor_charge', word: 'REALLY?', descVi: 'Chống nạnh húc giáp cứng bật tường.', descEn: 'Disappointed armored tackle.' },
    sk2u: { name: 'Heavy Sigh Quake', arch: 'quake_wave', word: 'SIGH...', descVi: 'Thở dài dậm chân sóng chấn động.', descEn: 'Disappointed ground shockwave.' },
    sup1: { name: 'Zero Expectations', arch: 'double_wb', word: 'SHAME!', descVi: '2 cú phán xét nặng đô bật tường.', descEn: '2-hit heavy judgment slam.' },
    ult3: { name: 'TOTAL DISAPPOINTMENT', arch: 'aura_end', word: 'NO HOPE', descVi: 'Hút vào kết liễu cạn lời.', descEn: 'Ultimate sighing finisher.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#C68642', skinShade: '#8D5524', outfitMain: '#9F1239', outfitShade: '#4C0519', outfitAccent: '#93C5FD', belt: '#1E293B', aura: '#FB7185', shoe: '#1C1917' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'deadpan', mouthStyle: 'frown', prop: 'vest_cricket', tail: 'none', hairColor: '#1E293B' },
  },
  {
    id: 'khaby_lame', group: 'real_movies', name: 'KHABY LAME', weapon: 'bamboo_staff',
    hp: 225, spd: 6.3, atk: 1.04, banner: '#E2E8F0',
    titleVi: 'Thánh Chìa Tay Đơn Giản', titleEn: 'Simple Solution King',
    quoteVi: 'Làm đơn giản thôi... có gì khó đâu?', quoteEn: 'Just keep it simple.',
    proj: { nameVi: 'Cử Chỉ Đơn Giản', nameEn: 'Simple Palm', shape: 'fist', color: '#E2E8F0', accent: '#38BDF8', word: 'EASY!', speed: 15 },
    sk6u: { name: 'Simple Counter', arch: 'warp_oh', word: 'DUH!', descVi: 'Lướt ra sau chỉ tay quá đơn giản.', descEn: 'Effortlessly warps behind foe.' },
    sk2u: { name: 'Two-Hands Flip', arch: 'launch', word: 'BOOM!', descVi: 'Chìa hai tay hất tung đối thủ.', descEn: 'Simple rising launch.' },
    sup1: { name: 'Just Do This', arch: 'flurry', word: 'SIMPLE!', descVi: '4 hit cực gọn gàng (50 Rizz).', descEn: 'Clean 4-hit simple combo.' },
    ult3: { name: 'MOST SIMPLE COMBO', arch: 'flurry', word: 'EASY!!', descVi: 'Combo đơn giản nhất không đỡ được.', descEn: 'Unblockable 4-hit simple finish.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#6F4E37', skinShade: '#4A3121', outfitMain: '#1E293B', outfitShade: '#0F172A', outfitAccent: '#38BDF8', belt: '#475569', aura: '#E2E8F0', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'beanie', eyeStyle: 'deadpan', mouthStyle: 'smirk', prop: 'palms_up', tail: 'none', hairColor: '#0F172A' },
  },
  {
    id: 'roll_safe', group: 'real_movies', name: 'ROLL SAFE', weapon: 'umad_scepter',
    hp: 220, spd: 6.1, atk: 1.06, banner: '#F59E0B',
    titleVi: 'Thánh Chỉ Thái Dương', titleEn: 'Big Brain Logic Guy',
    quoteVi: 'Không thể thua nếu ngươi không bấm chơi.', quoteEn: "Can't lose if you think smart.",
    proj: { nameVi: 'Bóng Đèn Ý Tưởng', nameEn: 'Smart Idea', shape: 'coin', color: '#FDE047', accent: '#FFFFFF', word: 'IQ 999!', speed: 14.5 },
    sk6u: { name: 'Big Brain Dash', arch: 'warp_oh', word: 'SMART!', descVi: 'Suy luận bước ra sau đầu địch.', descEn: 'Outsmarts & warps behind.' },
    sk2u: { name: 'Loophole Launch', arch: 'launch', word: 'GENIUS!', descVi: 'Lách luật hất tung lên trời.', descEn: 'Logic-loophole launcher.' },
    sup1: { name: '4D Chess Play', arch: 'barrage', word: 'IQ++!', descVi: 'Phóng 3 tia suy luận sắc bén.', descEn: '3-hit big brain barrage.' },
    ult3: { name: 'OUTSMARTED FOREVER', arch: 'lift', word: 'BIG BRAIN', descVi: 'Đảo trọng lực bằng logic cùn.', descEn: 'Zero-gravity IQ finisher.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#7C4F2B', skinShade: '#523218', outfitMain: '#1E3A8A', outfitShade: '#172554', outfitAccent: '#FACC15', belt: '#1E293B', aura: '#F59E0B', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'balding_dark', eyeStyle: 'squint_smug', mouthStyle: 'smirk', prop: 'finger_temple', tail: 'none', hairColor: '#0F172A' },
  },
  {
    id: 'disaster_girl', group: 'real_movies', name: 'DISASTER GIRL', weapon: 'lotus_blades',
    hp: 205, spd: 6.4, atk: 1.06, banner: '#EF4444',
    titleVi: 'Cô Bé Cười Trước Đám Cháy', titleEn: 'Chaotic Fire Smirk',
    quoteVi: 'Ôi nhà cháy kìa... *cười nham hiểm*', quoteEn: 'Oops... did I do that?',
    proj: { nameVi: 'Cầu Lửa Nhỏ', nameEn: 'Fireball', shape: 'fire', color: '#EF4444', accent: '#FDE047', word: 'BURN!', speed: 14.5 },
    sk6u: { name: 'Arson Dash', arch: 'rush_wb', word: 'OOPS!', descVi: 'Lướt lửa chém bật tường.', descEn: 'Fiery dash causing Wall Bounce.' },
    sk2u: { name: 'Flame Pillar', arch: 'quake_wave', word: 'FIRE!', descVi: 'Bùng sóng lửa thấp mặt đất.', descEn: 'Ground-hugging flame wave.' },
    sup1: { name: 'Wildfire Volley', arch: 'barrage', word: 'HA HA!', descVi: 'Xả 3 quả cầu lửa liên hoàn.', descEn: '3-fireball chaos volley.' },
    ult3: { name: 'WATCH IT ALL BURN', arch: 'giant_3hit', word: 'INFERNO!', descVi: '3 cú bùng nổ lửa trời giáng.', descEn: '3-hit colossal inferno slam.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#7F1D1D', outfitShade: '#450A0A', outfitAccent: '#F97316', belt: '#FDE047', aura: '#EF4444', shoe: '#450A0A' },
    head: { baseShape: 'round', hairOrHat: 'brown_bangs', eyeStyle: 'side_eye', mouthStyle: 'smirk', prop: 'fire_aura', tail: 'none', hairColor: '#78350F' },
  },
  {
    id: 'chloe_sideeye', group: 'real_movies', name: 'CHLOE', weapon: 'bamboo_staff',
    hp: 205, spd: 6.3, atk: 1.0, banner: '#FDE047',
    titleVi: 'Cô Bé Liếc Xéo Phán Xét', titleEn: 'Side-Eyeing Judge',
    quoteVi: 'Ủa... thực sự luôn hả?', quoteEn: 'Seriously? Really now?',
    proj: { nameVi: 'Ánh Mắt Liếc', nameEn: 'Side Eye', shape: 'stare', color: '#FACC15', accent: '#141026', word: 'JUDGED!', speed: 15 },
    sk6u: { name: 'Judge Step', arch: 'warp_oh', word: 'RLY?', descVi: 'Bước ra sau lưng liếc xéo gõ.', descEn: 'Warps behind with judging tap.' },
    sk2u: { name: 'Nope Flip', arch: 'upper_spin', word: 'EXCUSE ME', descVi: 'Xoay phản đòn khó chịu.', descEn: 'Spinning judging anti-air.' },
    sup1: { name: 'Maximum Side-Eye', arch: 'barrage', word: 'CRINGE!', descVi: 'Bắn 3 tia phán xét liên tiếp.', descEn: '3-beam side-eye volley.' },
    ult3: { name: 'DISNEYLAND DENIED', arch: 'flurry', word: 'NOT CUTE!', descVi: '4 hit phán xét không thể đỡ.', descEn: 'Unblockable 4-hit side-eye combo.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFE8D6', skinShade: '#DFC0A8', outfitMain: '#38BDF8', outfitShade: '#0284C7', outfitAccent: '#FDE047', belt: '#FDE047', aura: '#FDE047', shoe: '#FFFFFF' },
    head: { baseShape: 'round', hairOrHat: 'blonde_pigtails', eyeStyle: 'side_eye', mouthStyle: 'awkward', prop: 'none', tail: 'none', hairColor: '#FACC15' },
  },
  {
    id: 'gavin_thomas', group: 'real_movies', name: 'GAVIN', weapon: 'bamboo_staff',
    hp: 210, spd: 6.1, atk: 1.0, banner: '#4ADE80',
    titleVi: 'Cậu Bé Cười Giả Trân', titleEn: 'Awkward Smile Kid',
    quoteVi: 'Haha... ờ... vui ghê luôn á...', quoteEn: 'Haha... yeah... totally cool...',
    proj: { nameVi: 'Cười Gượng', nameEn: 'Awkward Emoji', shape: 'bubble', color: '#FDE047', accent: '#141026', word: 'HAHA...', speed: 13.5 },
    sk6u: { name: 'Cringe Slide', arch: 'multi_rush', word: 'UHH...', descVi: 'Lao vụng về đánh 2 hit.', descEn: 'Awkward 2-hit stumble rush.' },
    sk2u: { name: 'Panic Hop', arch: 'upper_spin', word: 'WHOA!', descVi: 'Hoảng loạn nhảy xoay chống nhảy.', descEn: 'Panicked spinning anti-air.' },
    sup1: { name: 'So Awkward!', arch: 'flurry', word: 'HEH!', descVi: '4 hit cười ngượng tốc độ cao.', descEn: '4-hit awkward flurry.' },
    ult3: { name: 'PEAK AWKWARDNESS', arch: 'golden', word: 'YIKES!', descVi: 'Bất tử 5 hit ngượng chín mặt.', descEn: 'Invulnerable 5-hit cringe burst.' },
    combo: 'J → J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#22C55E', outfitShade: '#15803D', outfitAccent: '#FFFFFF', belt: '#14532D', aura: '#4ADE80', shoe: '#1E293B' },
    head: { baseShape: 'round', hairOrHat: 'short_blonde', eyeStyle: 'white_brows', mouthStyle: 'awkward', prop: 'none', tail: 'none', hairColor: '#D97706' },
  },
  {
    id: 'success_kid', group: 'real_movies', name: 'SUCCESS KID', weapon: 'mewing_gauntlets',
    hp: 215, spd: 6.4, atk: 1.06, banner: '#22C55E',
    titleVi: 'Bé Nắm Đấm Chiến Thắng', titleEn: 'Beach Fist Champion',
    quoteVi: 'YESSS! Hôm nay ăn kèo đậm!', quoteEn: 'YESSS! Nailed it!',
    proj: { nameVi: 'Nắm Đấm Vàng', nameEn: 'Victory Fist', shape: 'fist', color: '#FACC15', accent: '#FFFFFF', word: 'YES!', speed: 15 },
    sk6u: { name: 'Victory Fist Dash', arch: 'rush_wb', word: 'YES!', descVi: 'Lao nắm đấm gây bật tường.', descEn: 'Victory punch Wall Bounce.' },
    sk2u: { name: 'Fist Pump Upper', arch: 'launch', word: 'WIN!', descVi: 'Giơ nắm đấm hất tung lên trời.', descEn: 'Fist-pump launcher.' },
    sup1: { name: 'Double Win!', arch: 'double_wb', word: 'EPIC!', descVi: '2 cú đấm ăn mừng bật tường.', descEn: '2-hit victory Wall Bounce.' },
    ult3: { name: 'ULTIMATE SUCCESS!', arch: 'golden', word: 'YESSS!!', descVi: 'Hào quang chiến thắng 5 hit.', descEn: 'Golden 5-hit win flurry.' },
    combo: 'J → K → 2L → I → j.K → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#4ADE80', outfitShade: '#16A34A', outfitAccent: '#FFFFFF', belt: '#15803D', aura: '#22C55E', shoe: '#0F172A' },
    head: { baseShape: 'round', hairOrHat: 'short_blonde', eyeStyle: 'dot', mouthStyle: 'teeth_big', prop: 'none', tail: 'none', hairColor: '#F59E0B' },
  },
  {
    id: 'bad_luck_brian', group: 'real_movies', name: 'BRIAN', weapon: 'bamboo_staff',
    hp: 200, spd: 5.9, atk: 1.0, banner: '#F97316',
    titleVi: 'Thánh Nhọ Bad Luck', titleEn: 'Bad Luck Legend',
    quoteVi: 'Đánh trúng Ultimate... tự nhiên mất điện.', quoteEn: 'Lands a combo... game crashes.',
    proj: { nameVi: 'Gạch Xui Xẻo', nameEn: 'Bad Brick', shape: 'brick', color: '#F97316', accent: '#FFFFFF', word: 'OOF!', speed: 13.5 },
    sk6u: { name: 'Trip & Fall Slam', arch: 'rush_wb', word: 'WHOOPS!', descVi: 'Vấp ngã vô tình húc bật tường.', descEn: 'Lucky trip Wall Bounce.' },
    sk2u: { name: 'Accidental Upper', arch: 'launch', word: 'SORRY!', descVi: 'Lỡ tay vung trúng hất tung.', descEn: 'Accidental uppercut launcher.' },
    sup1: { name: 'RNG Miracle', arch: 'barrage', word: 'LUCKY?!', descVi: 'Vô tình ném 3 cục gạch trúng.', descEn: '3-brick accidental volley.' },
    ult3: { name: 'WAIT I ACTUALLY WON?', arch: 'lift', word: 'NO WAY!', descVi: 'Chuỗi 3 cú xui mà hóa hên.', descEn: '3-hit impossible RNG slam.' },
    combo: 'J → K → 6U → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#1E3A8A', outfitShade: '#172554', outfitAccent: '#F97316', belt: '#DC2626', aura: '#F97316', shoe: '#451A03' },
    head: { baseShape: 'round', hairOrHat: 'ginger_part', eyeStyle: 'glasses_thick', mouthStyle: 'braces', prop: 'bowtie', tail: 'none', hairColor: '#EA580C' },
  },
  {
    id: 'yao_ming', group: 'real_movies', name: 'YAO MING', weapon: 'tung_club',
    hp: 265, spd: 5.7, atk: 1.12, banner: '#F8FAFC',
    titleVi: 'Cười Khẩy Bitch Please', titleEn: 'Bitch Please Legend',
    quoteVi: 'Haha... không quan tâm đâu nha.', quoteEn: 'Bitch please.',
    proj: { nameVi: 'Bóng Rổ Khổng Lồ', nameEn: 'Basket Ball', shape: 'bubble', color: '#F97316', accent: '#141026', word: 'DUNK!', speed: 15 },
    sk6u: { name: 'Giant Dunk Dash', arch: 'armor_charge', word: 'DUNK!', descVi: 'Sải chân dài giáp cứng bật tường.', descEn: 'Long-stride armored dunk.' },
    sk2u: { name: 'Sky Hook Upper', arch: 'launch', word: 'SWISH!', descVi: 'Móc bóng cao hất tung.', descEn: 'Giant sky-hook launcher.' },
    sup1: { name: 'Triple Dunk', arch: 'triple_wave', word: 'BOOM!', descVi: '3 cú úp rổ rung sàn.', descEn: '3-hit court-shaking dunk.' },
    ult3: { name: 'NAH, I DONT CARE', arch: 'giant_slam', word: 'HAHAHA!', descVi: 'Hóa to cười khẩy úp rổ hủy diệt.', descEn: 'Giant laughing slam finish.' },
    combo: '2K → K → 6U → O',
    pal: { skin: '#FFFFFF', skinShade: '#D4D4D8', outfitMain: '#DC2626', outfitShade: '#991B1B', outfitAccent: '#FFFFFF', belt: '#18181B', aura: '#F8FAFC', shoe: '#18181B' },
    head: { baseShape: 'jaw', hairOrHat: 'balding_dark', eyeStyle: 'squint_smug', mouthStyle: 'yao_laugh', prop: 'none', tail: 'none', hairColor: '#09090B', monoComic: true },
  },
  {
    id: 'patrick_bateman', group: 'real_movies', name: 'BATEMAN', weapon: 'lotus_blades',
    hp: 235, spd: 6.4, atk: 1.12, banner: '#E2E8F0',
    titleVi: 'Doanh Nhân Sigma Lạnh Lùng', titleEn: 'American Sigma Suit',
    quoteVi: 'Nhìn cái danh thiếp mới của tao đi.', quoteEn: 'Look at that subtle off-white card.',
    proj: { nameVi: 'Danh Thiếp Sắc', nameEn: 'Business Card', shape: 'brick', color: '#F8FAFC', accent: '#64748B', word: 'CARD!', speed: 16.5 },
    sk6u: { name: 'Suit Walk Slash', arch: 'rush_wb', word: 'SIGMA!', descVi: 'Lướt vest chém bật tường cực gọn.', descEn: 'Sharp suit Wall Bounce slash.' },
    sk2u: { name: 'Headphone Rise', arch: 'vortex_up', word: 'COOL!', descVi: 'Nhịp bass hút địch hất tung.', descEn: 'Bass-drop pull & launch.' },
    sup1: { name: 'Let See Paul Allen', arch: 'warp_punch', word: 'CLEAN!', descVi: 'Biến sau lưng chém bật tường.', descEn: 'Warp-behind Wall Bounce cut.' },
    ult3: { name: 'IMPRESSIVE. VERY NICE.', arch: 'aura_end', word: 'SIGMA!', descVi: 'Hút vào kết liễu đầy lạnh lùng.', descEn: 'Cold perfectionist finisher.' },
    combo: 'J → K → 2U → I → j.K → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#1E293B', outfitShade: '#09090B', outfitAccent: '#EF4444', belt: '#09090B', aura: '#CBD5E1', shoe: '#09090B' },
    head: { baseShape: 'jaw', hairOrHat: 'pompadour', eyeStyle: 'deadpan', mouthStyle: 'smirk', prop: 'headphones', tail: 'none', hairColor: '#292524' },
  },
  {
    id: 'homelander', group: 'real_movies', name: 'HOMELANDER', weapon: 'mewing_gauntlets',
    hp: 265, spd: 6.5, atk: 1.16, banner: '#EF4444',
    titleVi: 'Siêu Nhân Tia Laser Mắt', titleEn: 'Laser-Eyed Ego Boss',
    quoteVi: 'Tao mạnh hơn. Thông minh hơn. Tốt hơn.', quoteEn: "I'm stronger. I'm smarter. I'm better.",
    proj: { nameVi: 'Tia Laser Đỏ', nameEn: 'Eye Laser', shape: 'laser', color: '#EF4444', accent: '#FEF08A', word: 'ZAP!', speed: 18 },
    sk6u: { name: 'Supersonic Ram', arch: 'armor_charge', word: 'BOOM!', descVi: 'Bay siêu thanh giáp cứng bật tường.', descEn: 'Armored supersonic Wall Bounce.' },
    sk2u: { name: 'Skybeam Sweep', arch: 'launch', word: 'BURN!', descVi: 'Quét laser hất tung lên trời.', descEn: 'Rising laser sweep launcher.' },
    sup1: { name: 'Double Laser Eye', arch: 'warp_punch', word: 'DIE!', descVi: 'Biến ra sau lưng đấm bật tường.', descEn: 'Behind-warp Wall Bounce punch.' },
    ult3: { name: 'I AM BETTER!!', arch: 'aura_end', word: 'LASER!!', descVi: 'Cơn thịnh nộ laser sát thương cực đại.', descEn: 'Ultimate red-laser execution.' },
    combo: 'J → K → 6U → 4I → O',
    pal: { skin: '#FFE4D6', skinShade: '#DFB69D', outfitMain: '#1E3A8A', outfitShade: '#172554', outfitAccent: '#EF4444', belt: '#FACC15', aura: '#EF4444', shoe: '#DC2626' },
    head: { baseShape: 'jaw', hairOrHat: 'short_blonde', eyeStyle: 'red_laser', mouthStyle: 'teeth_big', prop: 'cape_red', tail: 'none', hairColor: '#FDE047' },
  },
];

export const EXTRA_FIGHTERS: Record<ExtraFighterId, FighterDef> = Object.fromEntries(
  EXTRA_SPECS.map((s) => {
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
        speed: s.proj.speed ?? 14,
        radius: 20,
        damage: 11,
        guardDamage: 15,
        shape: s.proj.shape,
        color: s.proj.color,
        accent: s.proj.accent,
        slowFrames: s.proj.slow,
        boomerang: s.proj.boom,
        groundHug: s.proj.ground,
        comicWord: s.proj.word,
      },
      palette: s.pal,
      ai: {
        aggression: s.agg ?? 0.62,
        blockChance: s.blk ?? 0.44,
        rollChance: 0.34,
        lowMixChance: 0.36,
        rangedPreference: 0.34,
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
) as Record<ExtraFighterId, FighterDef>;

export function makeSkillMove(id: MoveId, name: string, arch: SkillArch, word: string): MoveDef {
  switch (arch) {
    case 'rush_wb':
      return { id, category: 'skill', poseArchetype: 'rush', name, totalFrames: 34, startup: 8, activeStart: 9, activeEnd: 20, recovery: 14, damage: 19, guardDamage: 24, hitHeight: 'mid', knockbackX: 15, knockbackY: -3.5, hitstun: 26, blockstun: 13, hitstop: 5, hitboxSource: 'weapon', hitboxRadius: 44, forwardStep: 4, lungeStart: 6, lungeEnd: 18, lungeSpeed: 12.6, wallBounce: true, cancelTier: 4, comicWord: word, rizzGainHit: 14, rizzGainBlock: 6 };
    case 'warp_oh':
      return { id, category: 'skill', poseArchetype: 'vanish', name, totalFrames: 32, startup: 8, activeStart: 9, activeEnd: 18, recovery: 14, damage: 16, guardDamage: 20, hitHeight: 'overhead', knockbackX: 8.5, knockbackY: -3, hitstun: 24, blockstun: 12, hitstop: 5, hitboxSource: 'weapon', hitboxRadius: 44, forwardStep: 2, teleportBehind: true, invulnStart: 1, invulnEnd: 8, cancelTier: 4, comicWord: word, rizzGainHit: 12, rizzGainBlock: 5 };
    case 'multi_rush':
      return { id, category: 'skill', poseArchetype: 'rush', name, totalFrames: 36, startup: 8, activeStart: 9, activeEnd: 24, recovery: 12, damage: 10, guardDamage: 14, hitHeight: 'mid', knockbackX: 5, knockbackY: -2, hitstun: 22, blockstun: 12, hitstop: 4, hitboxSource: 'weapon', hitboxRadius: 44, forwardStep: 3.5, lungeStart: 6, lungeEnd: 22, lungeSpeed: 11.4, multiHitTicks: [10, 19], cancelTier: 4, comicWord: word, rizzGainHit: 9, rizzGainBlock: 4 };
    case 'armor_charge':
      return { id, category: 'skill', poseArchetype: 'rush', name, totalFrames: 38, startup: 9, activeStart: 10, activeEnd: 24, recovery: 14, damage: 22, guardDamage: 30, hitHeight: 'mid', knockbackX: 16.5, knockbackY: -4.2, hitstun: 30, blockstun: 15, hitstop: 6, hitboxSource: 'body', hitboxRadius: 48, forwardStep: 4, lungeStart: 6, lungeEnd: 22, lungeSpeed: 12.6, superArmor: true, wallBounce: true, cancelTier: 4, comicWord: word, rizzGainHit: 15, rizzGainBlock: 7 };
    case 'spin_rush':
      return { id, category: 'skill', poseArchetype: 'ult_spin', name, totalFrames: 38, startup: 6, activeStart: 7, activeEnd: 28, recovery: 10, damage: 7, guardDamage: 10, hitHeight: 'mid', knockbackX: 3.4, knockbackY: -2, hitstun: 22, blockstun: 10, hitstop: 2, hitboxSource: 'body', hitboxRadius: 56, forwardStep: 2, lungeStart: 5, lungeEnd: 26, lungeSpeed: 11.8, multiHitTicks: [8, 15, 22], cancelTier: 4, comicWord: word, rizzGainHit: 6, rizzGainBlock: 3 };
    case 'launch':
      return { id, category: 'skill', poseArchetype: 'launcher', name, totalFrames: 36, startup: 8, activeStart: 9, activeEnd: 18, recovery: 18, damage: 17, guardDamage: 22, hitHeight: 'mid', knockbackX: 3.5, knockbackY: -13, hitstun: 36, blockstun: 13, hitstop: 5, hitboxSource: 'weapon', hitboxRadius: 46, forwardStep: 2, launchAir: true, cancelTier: 4, comicWord: word, rizzGainHit: 13, rizzGainBlock: 5 };
    case 'upper_spin':
      return { id, category: 'skill', poseArchetype: 'upper_spin', name, totalFrames: 38, startup: 7, activeStart: 8, activeEnd: 26, recovery: 12, damage: 9, guardDamage: 12, hitHeight: 'mid', knockbackX: 3, knockbackY: -8.6, hitstun: 24, blockstun: 11, hitstop: 3, hitboxSource: 'weapon', hitboxRadius: 48, forwardStep: 2, jumpVelY: -9.5, multiHitTicks: [9, 17, 24], cancelTier: 4, comicWord: word, rizzGainHit: 7, rizzGainBlock: 4 };
    case 'quake_wave':
      return { id, category: 'skill', poseArchetype: 'slam', name, totalFrames: 38, startup: 11, activeStart: 12, activeEnd: 20, recovery: 18, damage: 19, guardDamage: 26, hitHeight: 'low', knockbackX: 6.5, knockbackY: -8.5, hitstun: 28, blockstun: 14, hitstop: 6, hitboxSource: 'weapon', hitboxRadius: 56, forwardStep: 2, spawnProjectiles: 1, cancelTier: 4, comicWord: word, rizzGainHit: 14, rizzGainBlock: 6 };
    case 'vortex_up':
      return { id, category: 'skill', poseArchetype: 'upper_spin', name, totalFrames: 36, startup: 7, activeStart: 8, activeEnd: 24, recovery: 12, damage: 10, guardDamage: 12, hitHeight: 'mid', knockbackX: 3.2, knockbackY: -10.5, hitstun: 28, blockstun: 12, hitstop: 3, hitboxSource: 'body', hitboxRadius: 68, forwardStep: 0.5, vortexPull: 6, launchAir: true, multiHitTicks: [9, 18], cancelTier: 4, comicWord: word, rizzGainHit: 9, rizzGainBlock: 4 };
    case 'armor_up':
      return { id, category: 'skill', poseArchetype: 'upper_spin', name, totalFrames: 38, startup: 7, activeStart: 8, activeEnd: 24, recovery: 14, damage: 11, guardDamage: 14, hitHeight: 'mid', knockbackX: 4, knockbackY: -9.8, hitstun: 26, blockstun: 12, hitstop: 4, hitboxSource: 'weapon', hitboxRadius: 48, forwardStep: 1.5, jumpVelY: -10, superArmor: true, multiHitTicks: [9, 18], cancelTier: 4, comicWord: word, rizzGainHit: 9, rizzGainBlock: 4 };
  }
}

export function makeSupMove(id: MoveId, name: string, arch: SupArch, word: string): MoveDef {
  switch (arch) {
    case 'flurry':
      return { id, category: 'super', poseArchetype: 'ult_flurry', name, totalFrames: 44, startup: 5, activeStart: 6, activeEnd: 34, recovery: 10, damage: 10, guardDamage: 14, hitHeight: 'mid', knockbackX: 3.6, knockbackY: -2.4, hitstun: 26, blockstun: 14, hitstop: 3, hitboxSource: 'weapon', hitboxRadius: 54, forwardStep: 2.5, lungeStart: 5, lungeEnd: 30, lungeSpeed: 9.2, multiHitTicks: [7, 15, 23, 30], invulnStart: 1, invulnEnd: 16, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'barrage':
      return { id, category: 'super', poseArchetype: 'ranged', name, totalFrames: 44, startup: 6, activeStart: 7, activeEnd: 32, recovery: 12, damage: 12, guardDamage: 16, hitHeight: 'mid', knockbackX: 5.5, knockbackY: -3.2, hitstun: 24, blockstun: 12, hitstop: 3, hitboxSource: 'weapon', hitboxRadius: 50, forwardStep: 1.5, spawnProjectiles: 3, multiHitTicks: [8, 18, 28], invulnStart: 1, invulnEnd: 16, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'double_wb':
      return { id, category: 'super', poseArchetype: 'heavy_smash', name, totalFrames: 44, startup: 6, activeStart: 7, activeEnd: 32, recovery: 12, damage: 20, guardDamage: 28, hitHeight: 'mid', knockbackX: 9.5, knockbackY: -4.8, hitstun: 28, blockstun: 15, hitstop: 6, hitboxSource: 'weapon', hitboxRadius: 58, forwardStep: 2.5, lungeStart: 5, lungeEnd: 26, lungeSpeed: 10.2, multiHitTicks: [9, 24], superArmor: true, wallBounce: true, invulnStart: 1, invulnEnd: 18, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'spin_loop':
      return { id, category: 'super', poseArchetype: 'ult_spin', name, totalFrames: 48, startup: 5, activeStart: 6, activeEnd: 38, recovery: 10, damage: 8, guardDamage: 12, hitHeight: 'mid', knockbackX: 2.8, knockbackY: -2.2, hitstun: 24, blockstun: 11, hitstop: 2, hitboxSource: 'body', hitboxRadius: 72, forwardStep: 2, lungeStart: 5, lungeEnd: 36, lungeSpeed: 9.4, vortexPull: 6, multiHitTicks: [7, 13, 19, 26, 33], invulnStart: 1, invulnEnd: 18, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'triple_wave':
      return { id, category: 'super', poseArchetype: 'slam', name, totalFrames: 48, startup: 7, activeStart: 8, activeEnd: 36, recovery: 12, damage: 14, guardDamage: 20, hitHeight: 'low', knockbackX: 6.2, knockbackY: -4.2, hitstun: 26, blockstun: 14, hitstop: 5, hitboxSource: 'weapon', hitboxRadius: 58, forwardStep: 2.2, lungeStart: 6, lungeEnd: 32, lungeSpeed: 7.4, multiHitTicks: [9, 20, 31], spawnProjectiles: 1, superArmor: true, invulnStart: 1, invulnEnd: 18, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'warp_punch':
      return { id, category: 'super', poseArchetype: 'ult_smash', name, totalFrames: 44, startup: 7, activeStart: 8, activeEnd: 24, recovery: 20, damage: 38, guardDamage: 48, hitHeight: 'mid', knockbackX: 16.5, knockbackY: -6.5, hitstun: 36, blockstun: 18, hitstop: 8, hitboxSource: 'handR', hitboxRadius: 64, forwardStep: 3, teleportBehind: true, wallBounce: true, superArmor: true, invulnStart: 1, invulnEnd: 18, rizzCost: 50, isLv1Super: true, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
  }
}

export function makeUltMove(id: MoveId, name: string, arch: UltArch, word: string): MoveDef {
  switch (arch) {
    case 'flurry':
      return { id, category: 'ult', poseArchetype: 'ult_flurry', name, totalFrames: 56, startup: 6, activeStart: 7, activeEnd: 42, recovery: 14, damage: 14, guardDamage: 18, hitHeight: 'unblockable', knockbackX: 4.5, knockbackY: -3.2, hitstun: 26, blockstun: 14, hitstop: 4, hitboxSource: 'weapon', hitboxRadius: 54, forwardStep: 2, lungeStart: 6, lungeEnd: 38, lungeSpeed: 8.6, multiHitTicks: [8, 17, 26, 37], invulnStart: 1, invulnEnd: 24, superArmor: true, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'lift':
      return { id, category: 'ult', poseArchetype: 'ult_flurry', name, totalFrames: 58, startup: 6, activeStart: 7, activeEnd: 44, recovery: 14, damage: 17, guardDamage: 20, hitHeight: 'unblockable', knockbackX: 3.5, knockbackY: -10.5, hitstun: 30, blockstun: 14, hitstop: 5, hitboxSource: 'weapon', hitboxRadius: 56, forwardStep: 2.5, lungeStart: 5, lungeEnd: 38, lungeSpeed: 9.2, multiHitTicks: [8, 22, 38], invulnStart: 1, invulnEnd: 22, antiGravity: true, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'golden':
      return { id, category: 'ult', poseArchetype: 'ult_flurry', name, totalFrames: 62, startup: 6, activeStart: 7, activeEnd: 48, recovery: 14, damage: 12, guardDamage: 16, hitHeight: 'unblockable', knockbackX: 3.8, knockbackY: -2.6, hitstun: 26, blockstun: 14, hitstop: 3, hitboxSource: 'weapon', hitboxRadius: 56, forwardStep: 2.2, lungeStart: 6, lungeEnd: 44, lungeSpeed: 7.8, multiHitTicks: [8, 16, 24, 33, 43], invulnStart: 1, invulnEnd: 48, superArmor: true, goldenGlow: true, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'giant_slam':
      return { id, category: 'ult', poseArchetype: 'ult_smash', name, totalFrames: 56, startup: 12, activeStart: 18, activeEnd: 34, recovery: 22, damage: 50, guardDamage: 60, hitHeight: 'unblockable', knockbackX: 11.5, knockbackY: -7.5, hitstun: 46, blockstun: 24, hitstop: 9, hitboxSource: 'weapon', hitboxRadius: 72, forwardStep: 2, jumpVelY: -13.5, lungeStart: 4, lungeEnd: 24, lungeSpeed: 9.8, invulnStart: 1, invulnEnd: 24, superArmor: true, giantScale: 1.25, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'tornado':
      return { id, category: 'ult', poseArchetype: 'ult_spin', name, totalFrames: 66, startup: 5, activeStart: 6, activeEnd: 54, recovery: 12, damage: 8, guardDamage: 10, hitHeight: 'unblockable', knockbackX: 1.5, knockbackY: -2, hitstun: 22, blockstun: 10, hitstop: 2, hitboxSource: 'body', hitboxRadius: 96, forwardStep: 1.5, lungeStart: 4, lungeEnd: 46, lungeSpeed: 6.2, multiHitTicks: [7, 13, 19, 25, 31, 37, 43, 50], invulnStart: 1, invulnEnd: 30, vortexPull: 7.5, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'giant_3hit':
      return { id, category: 'ult', poseArchetype: 'ult_smash', name, totalFrames: 64, startup: 10, activeStart: 12, activeEnd: 48, recovery: 16, damage: 20, guardDamage: 28, hitHeight: 'unblockable', knockbackX: 8.5, knockbackY: -6.5, hitstun: 30, blockstun: 16, hitstop: 6, hitboxSource: 'weapon', hitboxRadius: 72, forwardStep: 2, lungeStart: 10, lungeEnd: 40, lungeSpeed: 6.8, multiHitTicks: [13, 27, 43], invulnStart: 1, invulnEnd: 26, superArmor: true, giantScale: 1.35, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
    case 'aura_end':
      return { id, category: 'ult', poseArchetype: 'ult_smash', name, totalFrames: 60, startup: 10, activeStart: 14, activeEnd: 38, recovery: 22, damage: 56, guardDamage: 80, hitHeight: 'unblockable', knockbackX: 16.5, knockbackY: -8.5, hitstun: 42, blockstun: 26, hitstop: 10, hitboxSource: 'handR', hitboxRadius: 74, forwardStep: 3, lungeStart: 10, lungeEnd: 28, lungeSpeed: 12.5, invulnStart: 1, invulnEnd: 32, superArmor: true, vortexPull: 9, sigmaAura: true, rizzCost: 100, comicWord: word, rizzGainHit: 0, rizzGainBlock: 0 };
  }
}

export function buildExtraMoves(): Record<string, MoveDef> {
  const out: Record<string, MoveDef> = {};
  for (const s of EXTRA_SPECS) {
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

export const EXTRA_FIGHTER_ORDER: FighterId[] = EXTRA_SPECS.map((s) => s.id);
