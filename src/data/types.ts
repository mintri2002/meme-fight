export type FighterGroup = 'hot_trend' | 'animals' | 'icons' | 'real_movies';

export type FighterId =
  // 7 Core Existing
  | 'nooby'
  | 'trollo'
  | 'pepo'
  | 'cheemso'
  | 'oiia_cat'
  | 'sahuron'
  | 'chad_x'
  // Hot Trend (2024–2026) — +11
  | 'punch_monkey'
  | 'chill_guy'
  | 'tralalero'
  | 'bombardiro'
  | 'ballerina_cap'
  | 'nihilist_penguin'
  | 'malfoid'
  | 'gucci_morty'
  | 'moo_deng'
  | 'scorsese'
  | 'dictator_mbappe'
  // Legendary Animals — +10
  | 'doge'
  | 'smudge_cat'
  | 'sad_hamster'
  | 'huh_cat'
  | 'pop_cat'
  | 'maxwell_cat'
  | 'crying_cat'
  | 'grumpy_cat'
  | 'nyan_cat'
  | 'big_floppa'
  // Hand-drawn, Cartoons & Internet Icons — +10
  | 'panda_baozou'
  | 'stonks_man'
  | 'skibidi_toilet'
  | 'kermit'
  | 'spongebob'
  | 'shrek'
  | 'tho_bay_mau'
  | 'quynh_aka'
  | 'fine_dog'
  | 'dr_livesey'
  // Real People & Movies — +12
  | 'harold'
  | 'cricket_uncle'
  | 'khaby_lame'
  | 'roll_safe'
  | 'disaster_girl'
  | 'chloe_sideeye'
  | 'gavin_thomas'
  | 'success_kid'
  | 'bad_luck_brian'
  | 'yao_ming'
  | 'patrick_bateman'
  | 'homelander'
  // Batch 2 — Hot Trend (+8 -> 20)
  | 'yusuf_dikec'
  | 'ishowspeed'
  | 'pedro_raccoon'
  | 'cappuccino_assassino'
  | 'brr_patapim'
  | 'john_pork'
  | 'banana_cat'
  | 'pesto_penguin'
  // Batch 2 — Animals (+6 -> 18)
  | 'capybara'
  | 'polite_cat'
  | 'bongo_cat'
  | 'suspicious_dog'
  | 'smurf_cat'
  | 'el_gato'
  // Batch 2 — Icons (+6 -> 19)
  | 'pikachu_surprised'
  | 'cj_gta'
  | 'homer_simpson'
  | 'tom_jerry'
  | 'mr_incredible'
  | 'anya_forger'
  // Batch 2 — Real & Movies (+10 -> 23)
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

export type BodyShape =
  | 'athletic'
  | 'buff'
  | 'chubby'
  | 'slim'
  | 'banana'
  | 'sponge_box'
  | 'poptart'
  | 'toilet_tank'
  | 'tree_stump'
  | 'shark_body'
  | 'penguin_oval'
  | 'compact';

export type OutfitStyle =
  | 'martial_gi'
  | 'business_suit'
  | 'trench_coat'
  | 'hazmat_suit'
  | 'chef_coat'
  | 'olympic_tee'
  | 'tank_top'
  | 'polo_shirt'
  | 'plaid_vest'
  | 'school_dress'
  | 'superhero'
  | 'ninja_shinobi'
  | 'tutu_ballet'
  | 'hoodie_drip'
  | 'zen_robe'
  | 'animal_fur'
  | 'poncho'
  | 'mushroom_tunic'
  | 'bomber_armor'
  | 'red_coat';

export interface BodySpec {
  shape: BodyShape;
  outfit: OutfitStyle;
  limbMult?: number;
  heightScale?: number;
  emblemColor?: string;
}

export interface HeadSpec {
  baseShape:
    | 'round'
    | 'tall_log'
    | 'frog'
    | 'jaw'
    | 'shark'
    | 'croc'
    | 'cup'
    | 'penguin'
    | 'hippo'
    | 'cat'
    | 'dog'
    | 'bunny'
    | 'sponge'
    | 'ogre'
    | 'toilet'
    | 'panda'
    | 'mannequin'
    | 'raccoon'
    | 'capybara'
    | 'pikachu'
    | 'banana_head'
    | 'homer'
    | 'pig'
    | 'tree';
  hairOrHat:
    | 'none'
    | 'headband'
    | 'pompadour'
    | 'blonde_slick'
    | 'blonde_pigtails'
    | 'brown_bangs'
    | 'beanie'
    | 'white_wig'
    | 'crown_cap'
    | 'bowler_hat'
    | 'bob_clip'
    | 'ginger_part'
    | 'balding_grey'
    | 'balding_dark'
    | 'short_blonde'
    | 'morty_curl'
    | 'tutu_bun'
    | 'plush_ears'
    | 'tuft_ears'
    | 'mushroom_cap'
    | 'heisenberg_hat'
    | 'anya_cones'
    | 'dreads'
    | 'emo_swoop'
    | 'ninja_wrap'
    | 'sombrero'
    | 'homer_squiggles'
    | 'jerry_buddy'
    | 'yuzu_orange';
  eyeStyle:
    | 'dot'
    | 'troll'
    | 'pepo'
    | 'wide_stare'
    | 'teary_big'
    | 'visor'
    | 'glasses_thick'
    | 'shades'
    | 'side_eye'
    | 'grumpy'
    | 'red_laser'
    | 'squint_smug'
    | 'deadpan'
    | 'sparkle'
    | 'closed_chill'
    | 'white_brows';
  mouthStyle:
    | 'smirk'
    | 'troll_grin'
    | 'pepo_lips'
    | 'cat_3'
    | 'pop_o'
    | 'frown'
    | 'teeth_big'
    | 'braces'
    | 'awkward'
    | 'yao_laugh'
    | 'chill'
    | 'hippo_chomp'
    | 'beak'
    | 'shark_teeth'
    | 'buck_teeth'
    | 'polite_wide'
    | 'homer_muzzle'
    | 'pig_snout'
    | 'surprised_o'
    | 'heh_smug';
  prop:
    | 'none'
    | 'coffee_mug'
    | 'teacup'
    | 'violin'
    | 'salad_bowl'
    | 'nike_shoes'
    | 'wings'
    | 'tutu'
    | 'rainbow_poptart'
    | 'stonks_arrow'
    | 'fire_aura'
    | 'cape_red'
    | 'scarf_green'
    | 'scarf_purple'
    | 'bowtie'
    | 'red_tie'
    | 'gold_chain'
    | 'plush_monkey'
    | 'thumbs_up'
    | 'cinema_hands'
    | 'vest_cricket'
    | 'palms_up'
    | 'finger_temple'
    | 'headphones'
    | 'toilet_collar'
    | 'bongo_waist'
    | 'phone_call'
    | 'pistol_chill'
    | 'wine_glass'
    | 'chef_bread'
    | 'incredible_i'
    | 'bush_hide'
    | 'twin_katana';
  tail: 'none' | 'shiba' | 'cat' | 'shark' | 'croc' | 'monkey' | 'bunny' | 'raccoon' | 'lightning';
  hairColor?: string;
  monoComic?: boolean;
  uncannyMode?: boolean;
}

export interface LocalizedFighterMeta {
  title: string;
  quote: string;
  projectileName: string;
  skillForwardDesc: string;
  skillDownDesc: string;
  superLv1Desc: string;
  ultDesc: string;
}

export type WeaponId =
  | 'bamboo_staff'
  | 'umad_scepter'
  | 'lotus_blades'
  | 'bonk_bat'
  | 'neon_chakram'
  | 'tung_club'
  | 'mewing_gauntlets';

export type StageId =
  | 'skill_issue_dojo'
  | 'sad_swamp'
  | 'bonk_temple'
  | 'oiia_disco'
  | 'sahur_street'
  | 'mount_sigma';

export type HitHeight = 'high' | 'mid' | 'low' | 'overhead' | 'unblockable';

export type PoseArchetype =
  | 'jab'
  | 'slash'
  | 'heavy_smash'
  | 'launcher'
  | 'low_sweep'
  | 'overhead'
  | 'kick'
  | 'air_slash'
  | 'air_spike'
  | 'rush'
  | 'upper_spin'
  | 'slam'
  | 'ranged'
  | 'throw'
  | 'super_dash'
  | 'vanish'
  | 'ult_flurry'
  | 'ult_spin'
  | 'ult_smash';

export type MoveId =
  // Universal Light / Medium / Heavy Normals
  | 'light_1'
  | 'light_2'
  | 'light_3'
  | 'light_low'
  | 'air_light'
  | 'med_1'
  | 'med_2'
  | 'med_low'
  | 'med_overhead'
  | 'air_med'
  | 'heavy_5'
  | 'heavy_2_launch'
  | 'air_heavy'
  // Universal Utility
  | 'super_dash'
  | 'vanish_strike'
  | 'throw_move'
  | 'ranged_move'
  | 'roll_f'
  | 'roll_b'
  // Core shorthand IDs (oiia_cat -> oiia, chad_x -> chad) + all 50 fighter generated IDs
  | 'sk_oiia_6u'
  | 'sk_oiia_2u'
  | 'sup_oiia_lv1'
  | 'ult_oiia'
  | 'sk_chad_6u'
  | 'sk_chad_2u'
  | 'sup_chad_lv1'
  | 'ult_chad'
  | `sk_${FighterId}_6u`
  | `sk_${FighterId}_2u`
  | `sup_${FighterId}_lv1`
  | `ult_${FighterId}`;

export type MoveCategory =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'skill'
  | 'ranged'
  | 'throw'
  | 'dash'
  | 'roll'
  | 'super'
  | 'ult';

export type HitboxSource = 'weapon' | 'offhand' | 'footR' | 'footL' | 'handR' | 'body';

export type FighterPoseState =
  | 'idle'
  | 'walk_f'
  | 'walk_b'
  | 'crouch'
  | 'jump'
  | 'roll_f'
  | 'roll_b'
  | 'charge'
  | 'super_dash'
  | 'block'
  | 'block_low'
  | 'attack'
  | 'hitstun'
  | 'guard_break'
  | 'knockdown'
  | 'wakeup'
  | 'ko'
  | 'victory'
  | 'ult_cutin';

export type FaceMood = 'normal' | 'attack' | 'hurt' | 'block' | 'ko' | 'ult';

export type AIDifficulty = 'noob' | 'pro' | 'sigma';

// DBFZ-style 6-button layout + directions
export const InputBits = {
  LEFT: 1 << 0,
  RIGHT: 1 << 1,
  UP: 1 << 2,
  DOWN: 1 << 3,
  LIGHT: 1 << 4,  // J (P1) / Num1 (P2)
  MEDIUM: 1 << 5, // K (P1) / Num2 (P2)
  HEAVY: 1 << 6,  // L (P1) / Num3 (P2)
  SKILL: 1 << 7,  // U (P1) / Num4 (P2) — 5U / 6U / 2U
  DASH: 1 << 8,   // I (P1) / Num5 (P2) — Super Dash / 4I Vanish / 2I Ki Charge / Close Grab
  SUPER: 1 << 9,  // O (P1) / Num6 (P2) — Lv.1 Super (50) / Lv.3 Ult (100)
  ROLL: 1 << 10,  // Shift / double-tap direction quick roll
} as const;

export type GamePhase =
  | 'intro'
  | 'fighting'
  | 'ult_cutin'
  | 'round_over'
  | 'match_over';

export type MatchMode = 'demo' | 'campaign' | 'vs_cpu' | 'local_2p' | 'online';

export interface WeaponDef {
  id: WeaponId;
  name: string;
  nameVi: string;
  unlockBoss: FighterId | null;
  reach: number;
  damageMult: number;
  speedMult: number;
  guardDamageMult: number;
  dualWield: boolean;
  hitboxRadius: number;
  trailColor: string;
  primaryColor: string;
  accentColor: string;
  descVi: string;
  bonkSound?: boolean;
  woodenSound?: boolean;
  neonSound?: boolean;
}

export interface MoveDef {
  id: MoveId;
  category: MoveCategory;
  poseArchetype: PoseArchetype;
  name: string;
  totalFrames: number;
  startup: number;
  activeStart: number;
  activeEnd: number;
  recovery: number;
  damage: number;
  guardDamage: number;
  hitHeight: HitHeight;
  knockbackX: number;
  knockbackY: number;
  hitstun: number;
  blockstun: number;
  hitstop: number;
  hitboxSource: HitboxSource;
  hitboxRadius: number;
  forwardStep: number;
  jumpVelY?: number;
  lungeStart?: number;
  lungeEnd?: number;
  lungeSpeed?: number;
  chainTo?: MoveId;
  chainWindowStart?: number;
  cancelTier?: 1 | 2 | 3 | 4; // Gatling: L(1) -> M(2) -> H(3) -> Skill(4) -> Super
  multiHitTicks?: number[];
  invulnStart?: number;
  invulnEnd?: number;
  superArmor?: boolean;
  vortexPull?: number;
  antiGravity?: boolean;
  giantScale?: number;
  goldenGlow?: boolean;
  sigmaAura?: boolean;
  wallBounce?: boolean;
  launchAir?: boolean;
  airSpike?: boolean;
  teleportBehind?: boolean;
  spawnProjectiles?: number;
  rizzCost?: number;
  isLv1Super?: boolean;
  comicWord: string;
  rizzGainHit: number;
  rizzGainBlock: number;
}

export interface ProjectileDef {
  name: string;
  speed: number;
  radius: number;
  damage: number;
  guardDamage: number;
  shape:
    | 'brick'
    | 'sign'
    | 'bubble'
    | 'bone'
    | 'ring'
    | 'shockwave'
    | 'stare'
    | 'shoe'
    | 'bomb'
    | 'cup'
    | 'clapper'
    | 'crown'
    | 'salad'
    | 'violin'
    | 'rainbow'
    | 'arrow'
    | 'fire'
    | 'laser'
    | 'coin'
    | 'carrot'
    | 'fist'
    | 'bullet'
    | 'phone'
    | 'banana'
    | 'yuzu'
    | 'bongo'
    | 'mushroom'
    | 'wine'
    | 'mic'
    | 'sandwich'
    | 'flask'
    | 'lightning'
    | 'cheese'
    | 'peanut'
    | 'donut';
  color: string;
  accent: string;
  slowFrames?: number;
  boomerang?: boolean;
  groundHug?: boolean;
  comicWord: string;
}

export interface FighterPalette {
  skin: string;
  skinShade: string;
  outfitMain: string;
  outfitShade: string;
  outfitAccent: string;
  belt: string;
  aura: string;
  shoe: string;
}

export interface AIPersonality {
  aggression: number; // 0..1
  blockChance: number;
  rollChance: number;
  lowMixChance: number;
  rangedPreference: number;
  throwPreference: number;
}

export interface FighterSkills {
  skillForwardId: MoveId;
  skillForwardName: string;
  skillForwardDesc: string;
  skillDownId: MoveId;
  skillDownName: string;
  skillDownDesc: string;
  superLv1Id: MoveId;
  superLv1Name: string;
  superLv1Desc: string;
  ultMoveId: MoveId;
  ultName: string;
  ultDesc: string;
  sampleCombo: string;
}

export interface FighterDef {
  id: FighterId;
  group: FighterGroup;
  name: string;
  title: string;
  quote: string;
  defaultWeapon: WeaponId;
  maxHp: number;
  moveSpeed: number;
  attackScale: number;
  ultMoveId: MoveId;
  ultName: string;
  ultBannerColor: string;
  skills: FighterSkills;
  projectile: ProjectileDef;
  palette: FighterPalette;
  ai: AIPersonality;
  headSpec?: HeadSpec;
  body?: BodySpec;
  i18n?: {
    vi: LocalizedFighterMeta;
    en: LocalizedFighterMeta;
  };
}

export interface StageDef {
  id: StageId;
  index: number;
  name: string;
  nameVi: string;
  bossId: FighterId;
  coinReward: number;
  hardCoinReward: number;
  weaponUnlock: WeaponId;
  normalDifficulty: AIDifficulty;
  hardDifficulty: AIDifficulty;
  skyTop: string;
  skyBottom: string;
  horizonGlow: string;
  groundTop: string;
  groundBottom: string;
  accentColor: string;
  tagline: string;
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface SkeletonPose {
  pelvis: Vec2;
  torso: Vec2;
  head: Vec2;
  shoulderL: Vec2;
  elbowL: Vec2;
  handL: Vec2;
  shoulderR: Vec2;
  elbowR: Vec2;
  handR: Vec2;
  hipL: Vec2;
  kneeL: Vec2;
  footL: Vec2;
  hipR: Vec2;
  kneeR: Vec2;
  footR: Vec2;
  weaponBase: Vec2;
  weaponTip: Vec2;
  offhandBase: Vec2;
  offhandTip: Vec2;
  bodyAngle: number;
  headAngle: number;
  weaponAngle: number;
  offhandAngle: number;
  scale: number;
}

export type BufferedAction =
  | 'light'
  | 'medium'
  | 'heavy'
  | 'skill'
  | 'dash'
  | 'super'
  | 'roll_f'
  | 'roll_b';

export interface FighterState {
  slot: 0 | 1;
  id: FighterId;
  weaponId: WeaponId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  guard: number;
  maxGuard: number;
  guardRegenDelay: number;
  rizz: number;
  maxRizz: number;
  rizzGainMult: number;
  attackScale: number;
  moveSpeed: number;
  state: FighterPoseState;
  stateFrame: number;
  currentMoveId: MoveId | null;
  moveFrame: number;
  moveHitMask: number;
  queuedChain: boolean;
  bufferedAction: BufferedAction | null;
  bufferTimer: number;
  rangedCooldown: number;
  superDashCooldown: number;
  airDashUsed: boolean;
  lastHitConnected: boolean;
  wallBouncePending: boolean;
  wallBounceUsedInCombo: boolean;
  slowTimer: number;
  flashTimer: number;
  stunTimer: number;
  comboCount: number;
  comboTimer: number;
  roundsWon: number;
  prevInput: number;
  weaponTrail: Array<{ x: number; y: number; bx: number; by: number; alpha: number }>;
  scale: number;
  spinAngle: number;
  goldenTimer: number;
  sigmaTimer: number;
}

export interface ProjectileState {
  id: number;
  ownerSlot: 0 | 1;
  fighterId: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  guardDamage: number;
  shape: ProjectileDef['shape'];
  color: string;
  accent: string;
  slowFrames: number;
  boomerang: boolean;
  returning: boolean;
  life: number;
  maxLife: number;
  comicWord: string;
  angle: number;
}

export type VfxEventType =
  | 'hit'
  | 'block'
  | 'crit'
  | 'guard_break'
  | 'throw'
  | 'comic_text'
  | 'ult_start'
  | 'lv1_super'
  | 'super_dash'
  | 'vanish'
  | 'wall_bounce'
  | 'charge_pulse'
  | 'ko'
  | 'swing'
  | 'bonk'
  | 'round_start'
  | 'round_end'
  | 'roll'
  | 'projectile_spawn'
  | 'oiia_spin'
  | 'sigma_bass';

export interface VfxEvent {
  type: VfxEventType;
  x: number;
  y: number;
  text?: string;
  color?: string;
  scale?: number;
  slot?: 0 | 1;
  fighterId?: FighterId;
  heavy?: boolean;
  weaponId?: WeaponId;
}

export interface FighterLoadout {
  fighterId: FighterId;
  weaponId?: WeaponId;
  hpBonus?: number;
  attackScaleBonus?: number;
  rizzGainMult?: number;
}

export interface MatchConfig {
  mode: MatchMode;
  stageId: StageId;
  p1: FighterLoadout;
  p2: FighterLoadout;
  aiDifficulty?: AIDifficulty;
  seed?: number;
  isHardMode?: boolean;
}

export interface SimSnapshotFighter {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  guard: number;
  rizz: number;
  state: FighterPoseState;
  stateFrame: number;
  currentMoveId: MoveId | null;
  moveFrame: number;
  moveHitMask: number;
  rangedCooldown: number;
  superDashCooldown: number;
  airDashUsed: boolean;
  lastHitConnected: boolean;
  wallBouncePending: boolean;
  wallBounceUsedInCombo: boolean;
  slowTimer: number;
  stunTimer: number;
  comboCount: number;
  roundsWon: number;
}

export interface SimSnapshot {
  tick: number;
  phase: GamePhase;
  phaseTimer: number;
  roundNumber: number;
  roundTimerFrames: number;
  hitstopFrames: number;
  ultSlot: 0 | 1 | null;
  winnerSlot: 0 | 1 | null;
  fighters: [SimSnapshotFighter, SimSnapshotFighter];
  projectiles: ProjectileState[];
}

export const ARENA_WIDTH = 1280;
export const ARENA_HEIGHT = 720;
export const FLOOR_Y = 588;
export const WALL_LEFT = 88;
export const WALL_RIGHT = 1192;
export const FIXED_DT = 1 / 60;
export const ROUND_TIME_FRAMES = 99 * 60;
