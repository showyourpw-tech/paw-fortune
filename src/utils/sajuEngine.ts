import {
  BREED_PRESETS,
  DOG_MATCH_PLAY_MAP,
  ELEMENT_META,
  ELEMENT_PERSONALITY,
  ELEMENT_TIPS,
  ELEMENT_TITLES,
  LUCKY_COLORS_BY_ELEMENT,
  LUCKY_WALK_TIMES,
  TRAIT_BONUS_POINT,
  TRAIT_TITLE_PREFIX,
  TREAT_LUCK_POOL,
  WALK_LUCK_POOL,
} from '../data/sajuContent';
import type {
  BilingualText,
  BirthTimeSlot,
  DogMatchInput,
  DogMatchResult,
  DogProfileInput,
  ElementScore,
  FiveElement,
  Language,
  OwnerMatchResult,
  PillarInfo,
  SajuReport,
  TraitKeyword,
} from '../types/saju';

const HEAVENLY_STEMS: {
  ko: string;
  hanja: string;
  en: string;
  element: FiveElement;
}[] = [
  { ko: '갑', hanja: '甲', en: 'Gap', element: 'wood' },
  { ko: '을', hanja: '乙', en: 'Eul', element: 'wood' },
  { ko: '병', hanja: '丙', en: 'Byeong', element: 'fire' },
  { ko: '정', hanja: '丁', en: 'Jeong', element: 'fire' },
  { ko: '무', hanja: '戊', en: 'Mu', element: 'earth' },
  { ko: '기', hanja: '己', en: 'Gi', element: 'earth' },
  { ko: '경', hanja: '庚', en: 'Gyeong', element: 'metal' },
  { ko: '신', hanja: '辛', en: 'Sin', element: 'metal' },
  { ko: '임', hanja: '壬', en: 'Im', element: 'water' },
  { ko: '계', hanja: '癸', en: 'Gye', element: 'water' },
];

const EARTHLY_BRANCHES: {
  ko: string;
  hanja: string;
  en: string;
  element: FiveElement;
  hiddenElements: FiveElement[];
}[] = [
  { ko: '자', hanja: '子', en: 'Ja', element: 'water', hiddenElements: ['water'] },
  { ko: '축', hanja: '丑', en: 'Chuk', element: 'earth', hiddenElements: ['earth', 'water', 'metal'] },
  { ko: '인', hanja: '寅', en: 'In', element: 'wood', hiddenElements: ['wood', 'fire', 'earth'] },
  { ko: '묘', hanja: '卯', en: 'Myo', element: 'wood', hiddenElements: ['wood'] },
  { ko: '진', hanja: '辰', en: 'Jin', element: 'earth', hiddenElements: ['earth', 'wood', 'water'] },
  { ko: '사', hanja: '巳', en: 'Sa', element: 'fire', hiddenElements: ['fire', 'metal', 'earth'] },
  { ko: '오', hanja: '午', en: 'O', element: 'fire', hiddenElements: ['fire', 'earth'] },
  { ko: '미', hanja: '未', en: 'Mi', element: 'earth', hiddenElements: ['earth', 'fire', 'wood'] },
  { ko: '신', hanja: '申', en: 'Sin', element: 'metal', hiddenElements: ['metal', 'water', 'earth'] },
  { ko: '유', hanja: '酉', en: 'Yu', element: 'metal', hiddenElements: ['metal'] },
  { ko: '술', hanja: '戌', en: 'Sul', element: 'earth', hiddenElements: ['earth', 'metal', 'fire'] },
  { ko: '해', hanja: '亥', en: 'Hae', element: 'water', hiddenElements: ['water', 'wood'] },
];

const ELEMENT_ORDER: FiveElement[] = ['wood', 'fire', 'earth', 'metal', 'water'];

const GENERATES_MAP: Record<FiveElement, FiveElement> = {
  wood: 'fire',
  fire: 'earth',
  earth: 'metal',
  metal: 'water',
  water: 'wood',
};

const TIME_SLOT_BRANCH: Record<Exclude<BirthTimeSlot, 'unknown'>, number> = {
  dawn: 2, // 寅
  morning: 5, // 巳
  afternoon: 8, // 申
  night: 11, // 亥
};

export function stableHash(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function parseDateParts(dateStr: string): { year: number; month: number; day: number } {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) {
    return { year: 2022, month: 5, day: 14 };
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
  };
}

export function gregorianToJDN(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  return (
    day +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function makePillar(stemIndex: number, branchIndex: number): PillarInfo {
  const normStem = ((stemIndex % 10) + 10) % 10;
  const normBranch = ((branchIndex % 12) + 12) % 12;
  const stem = HEAVENLY_STEMS[normStem];
  const branch = EARTHLY_BRANCHES[normBranch];
  return {
    stemIndex: normStem,
    branchIndex: normBranch,
    stemKo: stem.ko,
    stemHanja: stem.hanja,
    branchKo: branch.ko,
    branchHanja: branch.hanja,
    stemElement: stem.element,
    branchElement: branch.element,
    labelKo: `${stem.ko}${branch.ko}(${stem.hanja}${branch.hanja})`,
    labelEn: `${stem.en}-${branch.en} (${stem.hanja}${branch.hanja})`,
  };
}

export function calculatePillars(dateStr: string, birthTime: BirthTimeSlot = 'unknown') {
  const { year, month, day } = parseDateParts(dateStr);

  // Year pillar anchored at 1984 = 甲子(0), adjusting before approximate Ipchun (Feb 4)
  const sajuYear = month < 2 || (month === 2 && day < 4) ? year - 1 : year;
  const yearCycle = (((sajuYear - 1984) % 60) + 60) % 60;
  const yearStem = yearCycle % 10;
  const yearBranch = yearCycle % 12;
  const yearPillar = makePillar(yearStem, yearBranch);

  // Solar month offset (0 = 寅月 starting ~Feb 4)
  const solarBoundaryDays = [6, 4, 6, 5, 6, 6, 7, 8, 8, 8, 7, 7];
  const boundary = solarBoundaryDays[month - 1] ?? 6;
  let solarMonthIdx = month - 2; // Feb -> 0
  if (day < boundary) {
    solarMonthIdx -= 1;
  }
  const normSolarMonth = ((solarMonthIdx % 12) + 12) % 12;
  const firstMonthStem = ((yearStem % 5) * 2 + 2) % 10;
  const monthStem = (firstMonthStem + normSolarMonth) % 10;
  const monthBranch = (2 + normSolarMonth) % 12;
  const monthPillar = makePillar(monthStem, monthBranch);

  // Day pillar from JDN (2000-01-01 = JDN 2451545 -> 戊午 index 54)
  const jdn = gregorianToJDN(year, month, day);
  const dayCycle = (((jdn + 49) % 60) + 60) % 60;
  const dayStem = dayCycle % 10;
  const dayBranch = dayCycle % 12;
  const dayPillar = makePillar(dayStem, dayBranch);

  let hourPillar: PillarInfo | undefined;
  if (birthTime !== 'unknown') {
    const hourBranch = TIME_SLOT_BRANCH[birthTime];
    const firstHourStem = ((dayStem % 5) * 2) % 10;
    const hourStem = (firstHourStem + hourBranch) % 10;
    hourPillar = makePillar(hourStem, hourBranch);
  }

  return {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar,
  };
}

export function calculateElementScores(
  pillars: ReturnType<typeof calculatePillars>,
  trait: TraitKeyword | ''
): ElementScore[] {
  const weights: Record<FiveElement, number> = {
    wood: 1.0,
    fire: 1.0,
    earth: 1.0,
    metal: 1.0,
    water: 1.0,
  };

  const addPillar = (p: PillarInfo, stemWeight: number, branchWeight: number) => {
    weights[p.stemElement] += stemWeight;
    weights[p.branchElement] += branchWeight;
    const hidden = EARTHLY_BRANCHES[p.branchIndex].hiddenElements;
    hidden.forEach((el, idx) => {
      weights[el] += idx === 0 ? 0.55 : 0.25;
    });
  };

  addPillar(pillars.year, 1.8, 1.4);
  addPillar(pillars.month, 2.0, 2.6); // Season branch carries strong weight
  addPillar(pillars.day, 3.0, 2.1); // Day master + day branch
  if (pillars.hour) {
    addPillar(pillars.hour, 1.5, 1.3);
  }

  if (trait === 'energetic') weights.fire += 0.7;
  if (trait === 'shy') weights.water += 0.7;
  if (trait === 'foodie') weights.earth += 0.7;
  if (trait === 'affectionate') weights.wood += 0.7;

  const total = ELEMENT_ORDER.reduce((sum, el) => sum + weights[el], 0);
  const rawPercents = ELEMENT_ORDER.map((el) => (weights[el] / total) * 100);
  const floored = rawPercents.map((val) => Math.floor(val));
  let remainder = 100 - floored.reduce((acc, n) => acc + n, 0);

  const fractionalOrder = rawPercents
    .map((val, idx) => ({ idx, frac: val - floored[idx] }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < remainder; i += 1) {
    floored[fractionalOrder[i].idx] += 1;
  }

  return ELEMENT_ORDER.map((element, idx) => ({
    element,
    percent: floored[idx],
    rawWeight: Number(weights[element].toFixed(2)),
  }));
}

export function resolveBreedDisplay(breedId: string, customBreed: string): BilingualText {
  if (breedId === 'custom' && customBreed.trim()) {
    const clean = customBreed.trim();
    return { ko: clean, en: clean };
  }
  const found = BREED_PRESETS.find((b) => b.id === breedId);
  if (found && found.id !== 'custom') {
    return found.label;
  }
  return { ko: '사랑스러운 반려견', en: 'Beloved Pup' };
}

function evaluateElementRelation(a: FiveElement, b: FiveElement): 'generating' | 'same' | 'complementary' {
  if (a === b) return 'same';
  if (GENERATES_MAP[a] === b || GENERATES_MAP[b] === a) return 'generating';
  return 'complementary';
}

export function calculateOwnerMatch(
  ownerBirthDate: string,
  dogPillars: ReturnType<typeof calculatePillars>,
  dogName: string
): OwnerMatchResult | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ownerBirthDate.trim())) {
    return null;
  }
  const ownerPillars = calculatePillars(ownerBirthDate, 'unknown');
  const ownerElement = ownerPillars.day.stemElement;
  const dogElement = dogPillars.day.stemElement;
  const rel = evaluateElementRelation(ownerElement, dogElement);

  const seed = stableHash(`${ownerBirthDate}|${dogPillars.day.labelKo}|${dogName.trim()}`);
  const branchHarmony =
    (ownerPillars.day.branchIndex + dogPillars.day.branchIndex) % 12 === 1 ||
    Math.abs(ownerPillars.day.branchIndex - dogPillars.day.branchIndex) === 4 ||
    Math.abs(ownerPillars.day.branchIndex - dogPillars.day.branchIndex) === 8;

  let baseScore = rel === 'generating' ? 91 : rel === 'same' ? 86 : 81;
  if (branchHarmony) baseScore += 4;
  const score = Math.min(99, baseScore + (seed % 5));

  const ownerElKo = ELEMENT_META[ownerElement].ko;
  const dogElKo = ELEMENT_META[dogElement].ko;
  const ownerElEn = ELEMENT_META[ownerElement].en;
  const dogElEn = ELEMENT_META[dogElement].en;

  if (rel === 'generating') {
    return {
      score,
      ownerElement,
      dogElement,
      relationLabel: { ko: '서로를 북돋는 상생 궁합', en: 'Nurturing Harmony' },
      oneLiner: {
        ko: `견주의 ${ownerElKo}(${ELEMENT_META[ownerElement].hanja}) 기운과 ${dogName}의 ${dogElKo}(${ELEMENT_META[dogElement].hanja}) 기운이 서로를 부드럽게 채워주는 찰떡 단짝이에요.`,
        en: `Your ${ownerElEn} spirit and ${dogName}’s ${dogElEn} nature gently nourish each other like lifelong best friends.`,
      },
    };
  }

  if (rel === 'same') {
    return {
      score,
      ownerElement,
      dogElement,
      relationLabel: { ko: '눈빛만 봐도 통하는 소울메이트', en: 'Kindred Spirits' },
      oneLiner: {
        ko: `같은 ${ownerElKo}(${ELEMENT_META[ownerElement].hanja}) 기운을 나눠 가져 쉬는 리듬과 산책 템포가 유난히 잘 맞는 단짝이에요.`,
        en: `Sharing the same ${ownerElEn} rhythm, you and ${dogName} sync effortlessly on walks and lazy afternoons.`,
      },
    };
  }

  return {
    score,
    ownerElement,
    dogElement,
    relationLabel: { ko: '부족한 점을 채워주는 밸런스 궁합', en: 'Balanced Complement' },
    oneLiner: {
      ko: `${ownerElKo} 기운과 ${dogElKo} 기운이 서로에게 새로운 활력을 선물해 매일이 지루할 틈 없는 즐거운 조합이에요.`,
      en: `${ownerElEn} meets ${dogElEn} — you bring fresh balance and delightful spark to each other’s everyday life.`,
    },
  };
}

export function getLocalTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateSajuReport(
  profile: DogProfileInput,
  todayKey: string = getLocalTodayKey()
): SajuReport {
  const cleanName = profile.name.trim();
  const pillars = calculatePillars(profile.date, profile.birthTime);
  const elements = calculateElementScores(pillars, profile.trait);

  const sortedByPercent = [...elements].sort((a, b) => {
    if (b.percent !== a.percent) return b.percent - a.percent;
    return b.rawWeight - a.rawWeight;
  });

  const dominantElement = sortedByPercent[0].element;
  const balancingElement = sortedByPercent[sortedByPercent.length - 1].element;
  const dayMasterElement = pillars.day.stemElement;

  const coreSeed = stableHash(
    `${cleanName}|${profile.date}|${profile.birthTime}|${profile.gender}|${profile.neutered}|${profile.trait}|${profile.isAdoptionDate}`
  );

  const titlePool = ELEMENT_TITLES[dominantElement];
  const baseTitle = titlePool[coreSeed % titlePool.length];
  const oneLineTitle: BilingualText = profile.trait
    ? {
        ko: `${TRAIT_TITLE_PREFIX[profile.trait].ko} ${baseTitle.ko}`,
        en: `${TRAIT_TITLE_PREFIX[profile.trait].en} ${baseTitle.en.charAt(0).toLowerCase()}${baseTitle.en.slice(1)}`,
      }
    : baseTitle;

  const basePersonality = ELEMENT_PERSONALITY[dominantElement];
  const personalityPoints: BilingualText[] = [...basePersonality.points];
  if (profile.trait) {
    personalityPoints[2] = TRAIT_BONUS_POINT[profile.trait];
  }

  const dailySeed = stableHash(`${coreSeed}|${todayKey}`);
  const walkLuck = WALK_LUCK_POOL[dailySeed % WALK_LUCK_POOL.length];
  const treatLuck = TREAT_LUCK_POOL[(dailySeed >>> 4) % TREAT_LUCK_POOL.length];
  const dailyScore = 82 + (dailySeed % 18); // Cheerful 82-99 range

  const colorPool = LUCKY_COLORS_BY_ELEMENT[balancingElement];
  const luckyColor = colorPool[(coreSeed >>> 3) % colorPool.length];

  const timePool = LUCKY_WALK_TIMES[dominantElement];
  const luckyWalkTime = timePool[(coreSeed >>> 5) % timePool.length];

  const ownerMatch = calculateOwnerMatch(profile.ownerBirthDate, pillars, cleanName);
  const breedDisplay = resolveBreedDisplay(profile.breedId, profile.customBreed);

  const id = `${cleanName}_${profile.date}_${profile.isAdoptionDate ? 'ad' : 'bd'}`;

  return {
    id,
    profile: { ...profile, name: cleanName },
    breedDisplay,
    pillars,
    dayMasterElement,
    dominantElement,
    balancingElement,
    elements,
    oneLineTitle,
    personalityPoints,
    charmSummary: basePersonality.charm,
    todayFortune: {
      dateKey: todayKey,
      walkLuck,
      treatLuck,
      dailyScore,
    },
    luckyColor,
    luckyWalkTime,
    ownerMatch,
    tips: ELEMENT_TIPS[dominantElement],
  };
}

export function calculateDogMatch(input: DogMatchInput): DogMatchResult {
  const nameA = input.dogAName.trim();
  const nameB = input.dogBName.trim();
  const pillarsA = calculatePillars(input.dogADate, 'unknown');
  const pillarsB = calculatePillars(input.dogBDate, 'unknown');

  const elA = pillarsA.day.stemElement;
  const elB = pillarsB.day.stemElement;
  const rel = evaluateElementRelation(elA, elB);

  // Order-invariant seed so (A, B) and (B, A) get the same score
  const pairKey = [
    `${nameA}|${input.dogADate}`,
    `${nameB}|${input.dogBDate}`,
  ]
    .sort()
    .join('::');
  const seed = stableHash(pairKey);

  const branchHarmony =
    (pillarsA.day.branchIndex + pillarsB.day.branchIndex) % 12 === 1 ||
    Math.abs(pillarsA.day.branchIndex - pillarsB.day.branchIndex) === 4 ||
    Math.abs(pillarsA.day.branchIndex - pillarsB.day.branchIndex) === 8;

  let baseScore = rel === 'generating' ? 90 : rel === 'same' ? 86 : 80;
  if (branchHarmony) baseScore += 4;
  const score = Math.min(99, baseScore + (seed % 6));

  const titleByRel: Record<typeof rel, BilingualText> = {
    generating: {
      ko: '서로의 산책을 더 신나게 만드는 찰떡 응원 메이트',
      en: 'Cheerful trail partners who bring out each other’s brightest spark',
    },
    same: {
      ko: '눈만 마주쳐도 통하는 쌍둥이 리듬 베스트 프렌드',
      en: 'Twin-rhythm besties who sync on the very first tail wag',
    },
    complementary: {
      ko: '다름이 매력이 되는 알콩달콩 밸런스 콤비',
      en: 'A delightful balanced duo where opposites charm each other',
    },
  };

  const summaryByRel: Record<typeof rel, BilingualText> = {
    generating: {
      ko: `${nameA}(${ELEMENT_META[elA].ko})의 기운과 ${nameB}(${ELEMENT_META[elB].ko})의 기운이 자연스럽게 어우러져요. 함께 걸을수록 자신감이 생기고 놀이가 끊이지 않는 환상의 조합이에요.`,
      en: `${nameA}’s ${ELEMENT_META[elA].en} energy and ${nameB}’s ${ELEMENT_META[elB].en} spirit uplift one another — every shared walk feels brighter and bolder.`,
    },
    same: {
      ko: `둘 다 ${ELEMENT_META[elA].ko}(${ELEMENT_META[elA].hanja}) 기운을 품고 있어 좋아하는 산책 속도와 휴식 타이밍이 놀라울 만큼 닮아 있어요.`,
      en: `Both carry ${ELEMENT_META[elA].en} energy, giving ${nameA} and ${nameB} an uncanny harmony in play speed and cozy nap timing.`,
    },
    complementary: {
      ko: `${nameA}의 ${ELEMENT_META[elA].ko} 매력과 ${nameB}의 ${ELEMENT_META[elB].ko} 매력이 만나 서로의 빈틈을 귀엽게 채워줘요. 천천히 친해질수록 오래가는 우정이 피어납니다.`,
      en: `${nameA}’s ${ELEMENT_META[elA].en} charm complements ${nameB}’s ${ELEMENT_META[elB].en} vibe — as they warm up together, a lasting friendship blooms.`,
    },
  };

  return {
    score,
    dogAName: nameA,
    dogBName: nameB,
    dogAElement: elA,
    dogBElement: elB,
    dogAPillarKo: pillarsA.day.labelKo,
    dogBPillarKo: pillarsB.day.labelKo,
    title: titleByRel[rel],
    summary: summaryByRel[rel],
    playRecommendations: DOG_MATCH_PLAY_MAP[rel],
  };
}

export function encodeProfileToQuery(profile: DogProfileInput, lang: Language): string {
  const params = new URLSearchParams();
  params.set('n', profile.name.trim());
  params.set('b', profile.breedId);
  if (profile.breedId === 'custom' && profile.customBreed.trim()) {
    params.set('cb', profile.customBreed.trim());
  }
  params.set('g', profile.gender);
  params.set('ne', profile.neutered ? '1' : '0');
  params.set('d', profile.date);
  params.set('ad', profile.isAdoptionDate ? '1' : '0');
  if (profile.birthTime !== 'unknown') params.set('t', profile.birthTime);
  if (profile.trait) params.set('k', profile.trait);
  if (profile.ownerBirthDate) params.set('od', profile.ownerBirthDate);
  params.set('lang', lang);
  return params.toString();
}

export function decodeProfileFromQuery(
  search: string
): { profile: DogProfileInput; lang?: Language } | null {
  const params = new URLSearchParams(search);
  const name = params.get('n')?.trim();
  const date = params.get('d')?.trim();
  if (!name || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return null;
  }

  const breedId = params.get('b') || 'maltese';
  const customBreed = params.get('cb') || '';
  const gender = params.get('g') === 'female' ? 'female' : 'male';
  const neutered = params.get('ne') === '1';
  const isAdoptionDate = params.get('ad') === '1';
  const timeRaw = params.get('t');
  const validTimes: BirthTimeSlot[] = ['unknown', 'dawn', 'morning', 'afternoon', 'night'];
  const birthTime: BirthTimeSlot = validTimes.includes(timeRaw as BirthTimeSlot)
    ? (timeRaw as BirthTimeSlot)
    : 'unknown';

  const traitRaw = params.get('k');
  const validTraits: TraitKeyword[] = ['energetic', 'shy', 'foodie', 'affectionate'];
  const trait: TraitKeyword | '' = validTraits.includes(traitRaw as TraitKeyword)
    ? (traitRaw as TraitKeyword)
    : '';

  const ownerRaw = params.get('od')?.trim() || '';
  const ownerBirthDate = /^\d{4}-\d{2}-\d{2}$/.test(ownerRaw) ? ownerRaw : '';
  const langParam = params.get('lang');
  const lang: Language | undefined = langParam === 'en' || langParam === 'ko' ? langParam : undefined;

  return {
    profile: {
      name,
      breedId,
      customBreed,
      gender,
      neutered,
      date,
      isAdoptionDate,
      birthTime,
      trait,
      ownerBirthDate,
    },
    lang,
  };
}

export const CANONICAL_SITE_URL = 'https://paw.showyourpw.com';

export function formatResultLinkShareText(
  report: SajuReport,
  resultUrl: string,
  lang: Language
): string {
  if (lang === 'ko') {
    return [
      `[멍사주 : Paw & Fortune] ${report.profile.name}의 오행 사주 결과를 공유해요!`,
      `“${report.oneLineTitle.ko}”`,
      '생년월일로 보는 강아지 사주·오행 성격·오늘의 산책운·집사 궁합 (무료·가입 없음)',
      resultUrl,
    ].join('\n');
  }

  return [
    `[Paw & Fortune] Check out ${report.profile.name}’s Five Elements dog fortune!`,
    `“${report.oneLineTitle.en}”`,
    'Dog Saju, elemental personality, today’s walk luck & guardian match by birthday (free, no sign-up)',
    resultUrl,
  ].join('\n');
}

export function formatSiteRecommendShareText(lang: Language): string {
  if (lang === 'ko') {
    return [
      '[멍사주 : Paw & Fortune] 우리 강아지도 사주 봐줄까요?',
      '생년월일로 보는 강아지 사주·오행 성격·오늘의 산책운·집사 궁합 (무료·가입 없음) — 3초 만에 확인해 보세요!',
      CANONICAL_SITE_URL,
    ].join('\n');
  }

  return [
    '[Paw & Fortune] Curious about your dog’s Five Elements fortune?',
    'Check dog Saju, elemental personality, today’s walk luck & guardian match by birthday — free, no sign-up!',
    CANONICAL_SITE_URL,
  ].join('\n');
}

export function formatReportTextSummary(report: SajuReport, lang: Language): string {
  const elMeta = ELEMENT_META[report.dominantElement];
  const barSummary = report.elements
    .map((item) =>
      lang === 'ko'
        ? `${ELEMENT_META[item.element].ko} ${item.percent}%`
        : `${ELEMENT_META[item.element].en} ${item.percent}%`
    )
    .join(' · ');

  if (lang === 'ko') {
    const lines = [
      `[멍사주 : Paw & Fortune] ${report.profile.name} (${report.breedDisplay.ko})`,
      `"${report.oneLineTitle.ko}"`,
      `대표 기운: ${elMeta.ko}(${elMeta.hanja}) · 일주 ${report.pillars.day.labelKo}`,
      `오행 밸런스: ${barSummary}`,
      `오늘의 산책 운: ${report.todayFortune.walkLuck.ko}`,
      `행운의 색상: ${report.luckyColor.name.ko} / 산책 시간대: ${report.luckyWalkTime.ko}`,
    ];
    if (report.ownerMatch) {
      lines.push(`견주 찰떡 궁합: ${report.ownerMatch.score}점 — ${report.ownerMatch.oneLiner.ko}`);
    }
    lines.push(`맞춤 팁 · 놀이: ${report.tips.play.ko}`);
    lines.push('생년월일로 보는 강아지 사주·오행 성격·오늘의 산책운·집사 궁합 (무료·가입 없음)');
    lines.push(CANONICAL_SITE_URL);
    return lines.join('\n');
  }

  const lines = [
    `[Paw & Fortune] ${report.profile.name} (${report.breedDisplay.en})`,
    `"${report.oneLineTitle.en}"`,
    `Dominant Element: ${elMeta.en} (${elMeta.hanja}) · Day Pillar ${report.pillars.day.labelEn}`,
    `Five Elements: ${barSummary}`,
    `Today's Walk Luck: ${report.todayFortune.walkLuck.en}`,
    `Lucky Color: ${report.luckyColor.name.en} / Best Walk Time: ${report.luckyWalkTime.en}`,
  ];
  if (report.ownerMatch) {
    lines.push(`Guardian Match: ${report.ownerMatch.score}/100 — ${report.ownerMatch.oneLiner.en}`);
  }
  lines.push(`Play Tip: ${report.tips.play.en}`);
  lines.push('Dog Saju, elemental personality, today’s walk luck & guardian match by birthday (free, no sign-up)');
  lines.push(CANONICAL_SITE_URL);
  return lines.join('\n');
}
