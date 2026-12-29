import type { FighterId, StageId, WeaponId } from '../data/types.ts';
import type { Lang } from '../i18n/translations.ts';

export interface SaveData {
  lang: Lang;
  coins: number;
  clearedNormal: StageId[];
  clearedHard: StageId[];
  clearedChapterStages: string[];
  unlockedWeapons: WeaponId[];
  unlockedFighters: FighterId[];
  equippedWeapon: WeaponId;
  hpLevel: number; // 1..5
  atkLevel: number; // 1..5
  rizzLevel: number; // 1..5
  muted: boolean;
  unlockAllVs: boolean;
  roster50Unlocked: boolean;
  onlineServerUrl: string;
}

const STORAGE_KEY = 'meme_fight_save_v1';

const DEFAULT_SAVE: SaveData = {
  lang: 'vi',
  coins: 100,
  clearedNormal: [],
  clearedHard: [],
  clearedChapterStages: [],
  unlockedWeapons: ['bamboo_staff'],
  unlockedFighters: ['nooby', 'trollo'],
  equippedWeapon: 'bamboo_staff',
  hpLevel: 1,
  atkLevel: 1,
  rizzLevel: 1,
  muted: false,
  unlockAllVs: true,
  roster50Unlocked: true,
  onlineServerUrl: (import.meta.env.VITE_ONLINE_SERVER_URL as string | undefined) || 'wss://meme-fight-online.meme-fight-server.workers.dev',
};

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };
    const parsed = JSON.parse(raw) as Partial<SaveData>;
    return {
      ...DEFAULT_SAVE,
      ...parsed,
      lang: parsed.lang === 'en' ? 'en' : 'vi',
      clearedNormal: Array.isArray(parsed.clearedNormal) ? parsed.clearedNormal : [],
      clearedHard: Array.isArray(parsed.clearedHard) ? parsed.clearedHard : [],
      clearedChapterStages: Array.isArray(parsed.clearedChapterStages) ? parsed.clearedChapterStages : [],
      unlockAllVs: parsed.roster50Unlocked ? Boolean(parsed.unlockAllVs) : true,
      roster50Unlocked: true,
      unlockedWeapons: Array.isArray(parsed.unlockedWeapons)
        ? Array.from(new Set(['bamboo_staff', ...parsed.unlockedWeapons]))
        : ['bamboo_staff'],
      unlockedFighters: Array.isArray(parsed.unlockedFighters)
        ? Array.from(new Set(['nooby', 'trollo', ...parsed.unlockedFighters]))
        : ['nooby', 'trollo'],
      onlineServerUrl:
        !parsed.onlineServerUrl || parsed.onlineServerUrl === 'ws://localhost:8787'
          ? DEFAULT_SAVE.onlineServerUrl
          : parsed.onlineServerUrl,
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function persistSave(save: SaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors
  }
}

export function getUpgradeCost(level: number): number {
  return 80 + (level - 1) * 95;
}

export function getNoobyLoadoutBonuses(save: SaveData): {
  hpBonus: number;
  attackScaleBonus: number;
  rizzGainMult: number;
} {
  return {
    hpBonus: (save.hpLevel - 1) * 24,
    attackScaleBonus: (save.atkLevel - 1) * 0.08,
    rizzGainMult: 1 + (save.rizzLevel - 1) * 0.14,
  };
}
