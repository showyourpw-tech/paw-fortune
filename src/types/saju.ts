export type Language = 'ko' | 'en';

export type FiveElement = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export type DogGender = 'male' | 'female';

export type BirthTimeSlot = 'unknown' | 'dawn' | 'morning' | 'afternoon' | 'night';

export type TraitKeyword = 'energetic' | 'shy' | 'foodie' | 'affectionate';

export interface BilingualText {
  ko: string;
  en: string;
}

export interface DogProfileInput {
  name: string;
  breedId: string;
  customBreed: string;
  gender: DogGender;
  neutered: boolean;
  date: string; // YYYY-MM-DD
  isAdoptionDate: boolean;
  birthTime: BirthTimeSlot;
  trait: TraitKeyword | '';
  ownerBirthDate: string; // optional YYYY-MM-DD
}

export interface PillarInfo {
  stemIndex: number;
  branchIndex: number;
  stemKo: string;
  stemHanja: string;
  branchKo: string;
  branchHanja: string;
  stemElement: FiveElement;
  branchElement: FiveElement;
  labelKo: string;
  labelEn: string;
}

export interface ElementScore {
  element: FiveElement;
  percent: number;
  rawWeight: number;
}

export interface LuckyColorInfo {
  name: BilingualText;
  hex: string;
}

export interface TailoredTips {
  play: BilingualText;
  treat: BilingualText;
  walk: BilingualText;
}

export interface OwnerMatchResult {
  score: number;
  ownerElement: FiveElement;
  dogElement: FiveElement;
  relationLabel: BilingualText;
  oneLiner: BilingualText;
}

export interface SajuReport {
  id: string;
  profile: DogProfileInput;
  breedDisplay: BilingualText;
  pillars: {
    year: PillarInfo;
    month: PillarInfo;
    day: PillarInfo;
    hour?: PillarInfo;
  };
  dayMasterElement: FiveElement;
  dominantElement: FiveElement;
  balancingElement: FiveElement;
  elements: ElementScore[];
  oneLineTitle: BilingualText;
  personalityPoints: BilingualText[];
  charmSummary: BilingualText;
  todayFortune: {
    dateKey: string;
    walkLuck: BilingualText;
    treatLuck: BilingualText;
    dailyScore: number;
  };
  luckyColor: LuckyColorInfo;
  luckyWalkTime: BilingualText;
  ownerMatch: OwnerMatchResult | null;
  tips: TailoredTips;
}

export interface DogMatchInput {
  dogAName: string;
  dogADate: string;
  dogBName: string;
  dogBDate: string;
}

export interface DogMatchResult {
  score: number;
  dogAName: string;
  dogBName: string;
  dogAElement: FiveElement;
  dogBElement: FiveElement;
  dogAPillarKo: string;
  dogBPillarKo: string;
  title: BilingualText;
  summary: BilingualText;
  playRecommendations: BilingualText[];
}

export interface RecentDogRecord {
  id: string;
  viewedAt: string;
  profile: DogProfileInput;
  dominantElement: FiveElement;
  oneLineTitle: BilingualText;
  breedDisplay: BilingualText;
}
