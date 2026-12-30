import type {
  BilingualText,
  BirthTimeSlot,
  FiveElement,
  LuckyColorInfo,
  TailoredTips,
  TraitKeyword,
} from '../types/saju';

export interface BreedOption {
  id: string;
  label: BilingualText;
}

export const BREED_PRESETS: BreedOption[] = [
  { id: 'maltese', label: { ko: '말티즈', en: 'Maltese' } },
  { id: 'poodle', label: { ko: '푸들', en: 'Poodle' } },
  { id: 'pomeranian', label: { ko: '포메라니안', en: 'Pomeranian' } },
  { id: 'bichon', label: { ko: '비숑 프리제', en: 'Bichon Frisé' } },
  { id: 'shiba', label: { ko: '시바견', en: 'Shiba Inu' } },
  { id: 'corgi', label: { ko: '웰시코기', en: 'Welsh Corgi' } },
  { id: 'retriever', label: { ko: '골든 리트리버', en: 'Golden Retriever' } },
  { id: 'chihuahua', label: { ko: '치와와', en: 'Chihuahua' } },
  { id: 'dachshund', label: { ko: '닥스훈트', en: 'Dachshund' } },
  { id: 'jindo', label: { ko: '진돗개', en: 'Korean Jindo' } },
  { id: 'maltipoo', label: { ko: '말티푸', en: 'Maltipoo' } },
  { id: 'mixed', label: { ko: '믹스견 (시고르자브종)', en: 'Mixed Breed' } },
  { id: 'custom', label: { ko: '직접 입력', en: 'Custom Breed' } },
];

export const BIRTH_TIME_OPTIONS: { id: BirthTimeSlot; label: BilingualText }[] = [
  { id: 'unknown', label: { ko: '모름 (선택 안 함)', en: 'Unknown / Skip' } },
  { id: 'dawn', label: { ko: '새벽 (00:00 ~ 06:00)', en: 'Dawn (00:00 – 06:00)' } },
  { id: 'morning', label: { ko: '아침 (06:00 ~ 12:00)', en: 'Morning (06:00 – 12:00)' } },
  { id: 'afternoon', label: { ko: '오후 (12:00 ~ 18:00)', en: 'Afternoon (12:00 – 18:00)' } },
  { id: 'night', label: { ko: '밤 (18:00 ~ 24:00)', en: 'Night (18:00 – 24:00)' } },
];

export const TRAIT_OPTIONS: { id: TraitKeyword; label: BilingualText }[] = [
  { id: 'energetic', label: { ko: '활발함', en: 'Energetic' } },
  { id: 'shy', label: { ko: '겁많음', en: 'Gentle & Shy' } },
  { id: 'foodie', label: { ko: '먹보', en: 'Treat Lover' } },
  { id: 'affectionate', label: { ko: '애교쟁이', en: 'Cuddle Bug' } },
];

export const ELEMENT_META: Record<
  FiveElement,
  {
    ko: string;
    hanja: string;
    en: string;
    barColor: string;
    softBg: string;
    nature: BilingualText;
  }
> = {
  wood: {
    ko: '목',
    hanja: '木',
    en: 'Wood',
    barColor: '#6D8468',
    softBg: '#EEF2EC',
    nature: { ko: '초록 새싹 · 호기심', en: 'Fresh Sprout · Curious' },
  },
  fire: {
    ko: '화',
    hanja: '火',
    en: 'Fire',
    barColor: '#D97757',
    softBg: '#F9EDE8',
    nature: { ko: '따뜻한 햇살 · 애정', en: 'Warm Sunlight · Radiant' },
  },
  earth: {
    ko: '토',
    hanja: '土',
    en: 'Earth',
    barColor: '#C49A5C',
    softBg: '#F6F0E4',
    nature: { ko: '포근한 흙 · 든든함', en: 'Cozy Meadow · Steadfast' },
  },
  metal: {
    ko: '금',
    hanja: '金',
    en: 'Metal',
    barColor: '#8B857D',
    softBg: '#F0EEEC',
    nature: { ko: '맑은 종소리 · 영리함', en: 'Crisp Breeze · Clever' },
  },
  water: {
    ko: '수',
    hanja: '水',
    en: 'Water',
    barColor: '#5B7C8D',
    softBg: '#ECF1F4',
    nature: { ko: '잔잔한 물결 · 감성', en: 'Calm Stream · Intuitive' },
  },
};

export const ELEMENT_TITLES: Record<FiveElement, BilingualText[]> = {
  wood: [
    {
      ko: '풀잎 냄새마다 이야기가 피어나는 호기심 초록 댕댕이',
      en: 'A curious meadow pup who finds stories in every breeze and leaf',
    },
    {
      ko: '새 산책로만 보면 꼬리가 프로펠러가 되는 봄바람 댕댕이',
      en: 'A spring-breeze adventurer whose tail spins at every new trail',
    },
    {
      ko: '쑥쑥 자라는 애교로 집안에 생기를 채우는 새싹 댕댕이',
      en: 'A sprouting ray of charm filling the home with bright energy',
    },
    {
      ko: '호기심은 일등, 간식 앞에서는 눈이 반짝이는 숲의 댕댕이',
      en: 'A bright woodland explorer with sparkling eyes for every treat',
    },
  ],
  fire: [
    {
      ko: '간식 앞에서만 진지한 따뜻한 불의 댕댕이',
      en: 'A warm little flame who only turns serious when treats appear',
    },
    {
      ko: '현관문 소리만 들어도 햇살처럼 달려오는 열정 댕댕이',
      en: 'A sunlit greeter who races to the door with boundless warmth',
    },
    {
      ko: '사랑받는 법을 타고난 분위기 메이커 햇볕 댕댕이',
      en: 'A natural mood-maker born to soak up sunshine and belly rubs',
    },
    {
      ko: '가족의 웃음을 지켜주는 포근한 모닥불 같은 댕댕이',
      en: 'A cozy hearthside companion who keeps everyone smiling',
    },
  ],
  earth: [
    {
      ko: '가족 곁을 묵묵히 지키는 포근한 햇살 방석 댕댕이',
      en: 'A comforting meadow soul who anchors the whole family',
    },
    {
      ko: '밥그릇 시간은 칼같이 기억하는 든든한 대지의 댕댕이',
      en: 'A grounded sweetheart who never misses dinner by a single minute',
    },
    {
      ko: '느긋한 낮잠과 포옹을 사랑하는 황금빛 평화 댕댕이',
      en: 'A golden peacekeeper devoted to cozy naps and slow snuggles',
    },
    {
      ko: '어디서나 마음을 편안하게 만드는 따뜻한 흙빛 댕댕이',
      en: 'A steady, soothing friend who makes every corner feel like home',
    },
  ],
  metal: [
    {
      ko: '눈빛 하나로 견주 마음을 읽는 깔끔한 영리 댕댕이',
      en: 'A sharp-witted charmer who reads your mind with one glance',
    },
    {
      ko: '자기만의 산책 루틴이 확실한 도도한 귀족 댕댕이',
      en: 'A refined little aristocrat with immaculate walking standards',
    },
    {
      ko: '간식 봉지 소리를 10미터 밖에서 캐치하는 명석한 댕댕이',
      en: 'A keen-eared genius who hears a snack pouch from across the house',
    },
    {
      ko: '단정한 매력 속에 은근한 애교를 숨긴 은빛 댕댕이',
      en: 'A poised silver-hearted pup hiding the sweetest secret cuddles',
    },
  ],
  water: [
    {
      ko: '촉촉한 눈망울로 하루의 피로를 녹이는 감성 댕댕이',
      en: 'A soulful pup whose gentle gaze melts away every tired day',
    },
    {
      ko: '견주 기분을 가장 먼저 알아채는 다정한 물결 댕댕이',
      en: 'An empathetic stream-spirit who senses your mood before you speak',
    },
    {
      ko: '조용히 옆에 와 기대는 깊은 위로의 달빛 댕댕이',
      en: 'A tender moonlit companion who offers quiet comfort beside you',
    },
    {
      ko: '부드러운 흐름 속에 엉뚱한 귀여움이 숨어 있는 댕댕이',
      en: 'A graceful daydreamer full of delightful, quirky surprises',
    },
  ],
};

export const TRAIT_TITLE_PREFIX: Record<TraitKeyword, BilingualText> = {
  energetic: { ko: '에너지가 톡톡 튀는', en: 'Playfully spirited,' },
  shy: { ko: '수줍지만 마음은 깊은', en: 'Tender-hearted yet shy,' },
  foodie: { ko: '간식 레이더가 빛나는', en: 'Guided by snack radar,' },
  affectionate: { ko: '사랑둥이 본능이 넘치는', en: 'Overflowing with cuddles,' },
};

export const ELEMENT_PERSONALITY: Record<
  FiveElement,
  {
    points: BilingualText[];
    charm: BilingualText;
  }
> = {
  wood: {
    points: [
      {
        ko: '새로운 길과 냄새를 탐구할 때 눈빛이 가장 반짝이는 타고난 탐험가 기질이에요.',
        en: 'A born explorer whose eyes brighten most when discovering new scents and winding paths.',
      },
      {
        ko: '배움과 적응이 빨라 칭찬 한마디에 자신감이 쑥쑥 자라나는 성장형 매력둥이예요.',
        en: 'Quick to learn and adapt — a single warm word of praise makes their confidence bloom.',
      },
      {
        ko: '다정하고 솔직한 감정 표현 덕분에 함께 있는 시간마다 집안 공기가 환해져요.',
        en: 'Open and expressive with affection, effortlessly lifting the mood of every room.',
      },
    ],
    charm: {
      ko: '초록 새싹처럼 맑은 호기심과 유연한 에너지를 지녔어요. 작은 변화도 즐거운 모험으로 바꾸는 사랑스러운 재능이 있답니다.',
      en: 'Carries the bright curiosity of spring sprouts, turning even ordinary strolls into joyful little adventures.',
    },
  },
  fire: {
    points: [
      {
        ko: '사랑하는 사람에게 온몸으로 기쁨을 표현하는 순도 100% 직진 애정파예요.',
        en: 'Expresses joy with their whole heart and wagging tail whenever their favorite people appear.',
      },
      {
        ko: '주변의 시선과 칭찬을 즐길 줄 아는 타고난 스타 기질과 사랑스러운 애교를 가졌어요.',
        en: 'Naturally magnetic and charming, thriving on smiles, cheers, and cheerful attention.',
      },
      {
        ko: '놀 때는 화끈하게 신나고, 쉴 때는 따뜻한 이불 속으로 쏙 파고드는 반전 매력이 있어요.',
        en: 'Enthusiastic at playtime and irresistibly snuggly the moment it is time to curl up.',
      },
    ],
    charm: {
      ko: '따뜻한 햇살 같은 존재감으로 가족의 하루를 밝혀줘요. 눈을 맞추며 다정하게 말을 걸어줄수록 행복 지수가 껑충 올라갑니다.',
      en: 'Radiates gentle sunshine all day long. Eye contact and warm conversation fill their happiness cup right up.',
    },
  },
  earth: {
    points: [
      {
        ko: '익숙한 공간과 가족의 일상을 소중히 여기며 곁을 든든하게 지켜주는 믿음직한 성향이에요.',
        en: 'Treasures familiar routines and stays faithfully beside the family as a calming presence.',
      },
      {
        ko: '먹는 즐거움과 편안한 휴식의 밸런스를 아는 미식가이자 힐링 장인이에요.',
        en: 'A true connoisseur of tasty snacks and golden afternoon naps.',
      },
      {
        ko: '마음을 한 번 열면 변치 않는 깊은 신뢰와 포근한 애정으로 보답해요.',
        en: 'Once trust is built, offers steady, unwavering devotion and the coziest companionship.',
      },
    ],
    charm: {
      ko: '포근한 들판처럼 안정감 있는 기운을 타고났어요. 규칙적인 산책과 따뜻한 스킨십이 이 아이를 가장 빛나게 해줘요.',
      en: 'Blessed with the steady calm of a sunlit meadow. Consistent routines and gentle cuddles help them shine.',
    },
  },
  metal: {
    points: [
      {
        ko: '관찰력이 뛰어나 견주의 표정 변화와 일상 패턴을 누구보다 빠르게 눈치채요.',
        en: 'Remarkably observant, picking up on subtle expressions and household rhythms faster than anyone.',
      },
      {
        ko: '자기만의 깔끔한 취향과 리듬이 뚜렷해 똑 부러지는 귀여움을 보여줘요.',
        en: 'Has clear personal preferences and neat little habits that make their personality unforgettable.',
      },
      {
        ko: '겉으로는 도도해 보여도 내 사람 앞에서는 무장 해제되는 은근한 츤데레 매력이 있어요.',
        en: 'May look poised at first glance, yet melts into sweet devotion the moment they are with their person.',
      },
    ],
    charm: {
      ko: '맑고 단정한 기운 속에 영리함과 의리가 담겨 있어요. 작은 규칙을 지켰을 때 건네는 칭찬과 보상에 아주 뿌듯해한답니다.',
      en: 'Combines sharp intelligence with quiet loyalty — beams with pride when praised for mastering a small habit.',
    },
  },
  water: {
    points: [
      {
        ko: '섬세한 감수성으로 가족의 기분을 부드럽게 어루만져 주는 타고난 공감 요정이에요.',
        en: 'Deeply perceptive and tender, offering soft comfort whenever someone needs a quiet friend.',
      },
      {
        ko: '차분하게 상황을 살핀 뒤 다가가는 신중함과 깊은 눈빛이 큰 매력이에요.',
        en: 'Thoughtful and gentle, taking a calm moment to observe before offering wholehearted affection.',
      },
      {
        ko: '조용히 곁을 지키다가도 가끔 엉뚱하고 귀여운 장난으로 웃음을 선물해요.',
        en: 'Loves peaceful company yet surprises you with charmingly quirky bursts of playfulness.',
      },
    ],
    charm: {
      ko: '잔잔한 호수처럼 깊고 부드러운 마음을 지녔어요. 서두르지 않는 산책과 다정한 목소리가 최고의 행복 선물이에요.',
      en: 'Holds the gentle depth of a calm stream. Unhurried strolls and soft reassurance bring out their sweetest glow.',
    },
  },
};

export const TRAIT_BONUS_POINT: Record<TraitKeyword, BilingualText> = {
  energetic: {
    ko: '활발한 기운이 더해져 가벼운 달리기나 공놀이 후에 특히 기분이 맑아져요.',
    en: 'With that lively spark, a short fetch session leaves them beaming with contentment.',
  },
  shy: {
    ko: '조심스러운 마음이 있어 낯선 곳에서는 견주 곁에서 천천히 탐색할 때 가장 안심해요.',
    en: 'Their gentle caution blooms into bravery when exploring new spots right at your pace.',
  },
  foodie: {
    ko: '먹보 본능 덕분에 노즈워크나 간식 찾기 놀이를 하면 집중력이 200% 발휘돼요.',
    en: 'That proud treat-lover spirit turns snuffle mats and food puzzles into pure joy.',
  },
  affectionate: {
    ko: '애교 본능이 풍부해 눈인사와 부드러운 쓰다듬기만으로도 하루가 행복해져요.',
    en: 'Natural cuddle-bug energy means slow eye blinks and gentle chin scratches make their whole day.',
  },
};

export const WALK_LUCK_POOL: BilingualText[] = [
  {
    ko: '평소보다 한 골목만 더 돌아도 기분 좋은 풀내음과 산뜻한 바람을 만나는 날이에요.',
    en: 'Even one extra block brings fresh scents, a gentle breeze, and happy tail wags today.',
  },
  {
    ko: '천천히 발맞춰 걷는 냄새 산책 운이 최고조! 서두르지 않을수록 만족감이 커져요.',
    en: 'Peak sniff-walk energy today — taking it slow unlocks maximum tail-wagging joy.',
  },
  {
    ko: '다정한 산책 친구나 반가운 인사를 만나 기분이 한층 밝아질 예감이 들어요.',
    en: 'A cheerful greeting or friendly wave along the path is likely to brighten the stroll.',
  },
  {
    ko: '햇살이 부드럽게 내려앉는 길목에서 인생샷을 건지기 좋은 산뜻한 산책 운이에요.',
    en: 'Soft sunlight makes today ideal for a breezy walk and a frame-worthy photo.',
  },
  {
    ko: '익숙한 공원 벤치에서 잠깐 쉬어가는 여유가 뜻밖의 힐링을 선물하는 날이에요.',
    en: 'Pausing together on a sunny bench turns a simple outing into pure calm.',
  },
  {
    ko: '발걸음이 유난히 가벼워지는 날! 짧은 산책도 신나는 모험처럼 느껴질 거예요.',
    en: 'Extra spring in every pawstep — even a quick loop around the block feels like an adventure.',
  },
];

export const TREAT_LUCK_POOL: BilingualText[] = [
  {
    ko: '아삭한 식감이나 작은 보상이 들어간 노즈워크 간식에 행복 지수가 급상승해요.',
    en: 'A crunchy bite or tiny reward hidden in a snuffle puzzle sparks instant joy today.',
  },
  {
    ko: '기다려 한 번 성공하고 받는 작은 칭찬 간식이 그 어느 때보다 달콤한 날이에요.',
    en: 'A tiny reward earned after a proud "wait" tastes extra magical today.',
  },
  {
    ko: '새로운 맛보다는 평소 가장 좋아하는 익숙한 최애 간식이 마음을 포근하게 채워줘요.',
    en: 'A familiar all-time favorite snack brings the warmest comfort today.',
  },
  {
    ko: '천천히 오래 즐길 수 있는 껌이나 핥기 매트가 오후의 평화를 만들어줘요.',
    en: 'A slow-enjoyment chew or lick mat sets the scene for a blissful afternoon.',
  },
  {
    ko: '수분 가득한 과일 한 조각이나 부드러운 토핑이 식사 시간을 특별하게 해줘요.',
    en: 'A dog-safe hydrating topper or soft morsel turns mealtime into a mini celebration.',
  },
  {
    ko: '간식 크기보다 견주의 환한 웃음과 함께 건네받는 순간 자체가 최고의 보너스예요.',
    en: 'More than the size of the treat, receiving it with your smile is today’s lucky charm.',
  },
];

export const LUCKY_COLORS_BY_ELEMENT: Record<FiveElement, LuckyColorInfo[]> = {
  wood: [
    { name: { ko: '세이지 그린', en: 'Sage Green' }, hex: '#7A9474' },
    { name: { ko: '버터 크림', en: 'Butter Cream' }, hex: '#E6D4A7' },
    { name: { ko: '올리브 모스', en: 'Olive Moss' }, hex: '#889166' },
  ],
  fire: [
    { name: { ko: '테라코타 코랄', en: 'Terracotta Coral' }, hex: '#D97757' },
    { name: { ko: '살구 피치', en: 'Warm Apricot' }, hex: '#E6A47E' },
    { name: { ko: '허니 머스타드', en: 'Honey Ochre' }, hex: '#D4A054' },
  ],
  earth: [
    { name: { ko: '오트밀 베이지', en: 'Oatmeal Beige' }, hex: '#CBB89D' },
    { name: { ko: '시나몬 브라운', en: 'Cinnamon Clay' }, hex: '#B47B56' },
    { name: { ko: '마리골드 옐로', en: 'Marigold Yellow' }, hex: '#D7A853' },
  ],
  metal: [
    { name: { ko: '린넨 아이보리', en: 'Linen Ivory' }, hex: '#DFD9CE' },
    { name: { ko: '도브 그레이', en: 'Warm Dove' }, hex: '#9E978E' },
    { name: { ko: '샴페인 골드', en: 'Champagne Sand' }, hex: '#CBB282' },
  ],
  water: [
    { name: { ko: '미스티 블루', en: 'Misty Slate Blue' }, hex: '#6F8FA0' },
    { name: { ko: '페일 라벤더', en: 'Soft Periwinkle' }, hex: '#8C92AC' },
    { name: { ko: '시글라스 민트', en: 'Sea-Glass Mist' }, hex: '#7DA39D' },
  ],
};

export const LUCKY_WALK_TIMES: Record<FiveElement, BilingualText[]> = {
  wood: [
    { ko: '오전 7:30 – 9:30 · 이슬 머금은 아침 공기', en: '7:30 – 9:30 AM · Crisp morning breeze' },
    { ko: '오전 9:00 – 11:00 · 맑은 햇살 산책', en: '9:00 – 11:00 AM · Bright morning light' },
  ],
  fire: [
    { ko: '오후 4:00 – 5:30 · 따뜻한 노을빛 타임', en: '4:00 – 5:30 PM · Golden sunset glow' },
    { ko: '오전 10:00 – 11:30 · 포근한 오전 햇볕', en: '10:00 – 11:30 AM · Cozy warm sun' },
  ],
  earth: [
    { ko: '오후 3:00 – 4:30 · 나른하고 평화로운 오후', en: '3:00 – 4:30 PM · Calm afternoon pace' },
    { ko: '오후 5:00 – 6:30 · 하루를 정리하는 산책', en: '5:00 – 6:30 PM · Peaceful early evening' },
  ],
  metal: [
    { ko: '오후 5:30 – 7:00 · 선선한 저녁 바람', en: '5:30 – 7:00 PM · Cool twilight air' },
    { ko: '오전 8:00 – 9:30 · 고요하고 단정한 아침', en: '8:00 – 9:30 AM · Quiet morning stroll' },
  ],
  water: [
    { ko: '오후 6:30 – 8:00 · 차분한 초저녁 산책', en: '6:30 – 8:00 PM · Tranquil dusk walk' },
    { ko: '오전 7:00 – 8:30 · 고요한 새벽 끝자락', en: '7:00 – 8:30 AM · Serene early light' },
  ],
};

export const ELEMENT_TIPS: Record<FiveElement, TailoredTips> = {
  wood: {
    play: {
      ko: '숨은 장난감 찾기나 가벼운 터그 놀이로 호기심을 채워주세요.',
      en: 'Spark their curiosity with hide-and-seek toys or gentle tug games.',
    },
    treat: {
      ko: '잘게 나눈 간식을 노즈워크 매트에 숨겨 탐험하듯 즐기게 해주세요.',
      en: 'Tuck bite-sized treats inside a snuffle mat for joyful foraging.',
    },
    walk: {
      ko: '일주일에 한 번은 새로운 골목이나 공원 코스로 작은 모험을 선물하세요.',
      en: 'Switch up the route once a week for fresh scents and mini adventures.',
    },
  },
  fire: {
    play: {
      ko: '공 던지기나 리액션이 큰 칭찬 놀이로 신나는 에너지를 함께 나눠요.',
      en: 'Pair short fetch bursts with enthusiastic cheers and happy applause.',
    },
    treat: {
      ko: '손·앉아 같은 간단한 교감 후 건네는 칭찬 간식이 기쁨을 두 배로 만들어요.',
      en: 'Reward playful tricks or eye contact with cheerful bite-sized snacks.',
    },
    walk: {
      ko: '햇살이 부드러운 시간대에 가벼운 템포로 걷고 중간중간 눈을 맞춰주세요.',
      en: 'Walk during gentle sunlit hours and sprinkle in smiling check-ins.',
    },
  },
  earth: {
    play: {
      ko: '안정감을 주는 천 인형 물기나 차분한 퍼즐 장난감이 잘 맞아요.',
      en: 'Cozy plush toys and unhurried treat puzzles suit their steady rhythm.',
    },
    treat: {
      ko: '식사 시간을 일정하게 유지하고 천천히 음미할 수 있는 간식을 골라주세요.',
      en: 'Keep mealtimes predictable and offer slow, satisfying chews.',
    },
    walk: {
      ko: '익숙하고 편안한 산책 코스에서 충분히 냄새 맡을 시간을 넉넉히 주세요.',
      en: 'Stick to comforting favorite paths with plenty of unhurried sniff stops.',
    },
  },
  metal: {
    play: {
      ko: '컵 아래 간식 맞히기 같은 똑똑한 두뇌 놀이에 가장 큰 성취감을 느껴요.',
      en: 'Shell games and clever brain puzzles bring out their proudest focus.',
    },
    treat: {
      ko: '깔끔하게 한 입에 먹기 좋은 담백한 간식을 작은 보상으로 활용해 보세요.',
      en: 'Use crisp, single-bite treats to reward neat habits and focus.',
    },
    walk: {
      ko: '복잡하지 않은 한적한 시간대에 단정한 리드줄 워킹으로 여유를 즐겨요.',
      en: 'Choose quieter paths and enjoy a clean, relaxed loose-leash stroll.',
    },
  },
  water: {
    play: {
      ko: '부드러운 목소리로 교감하는 실내 보물찾기나 잔잔한 스킨십 놀이가 좋아요.',
      en: 'Try calm indoor treasure hunts and soothing cuddle-and-brush time.',
    },
    treat: {
      ko: '수분 섭취를 돕는 촉촉한 토핑이나 부드러운 식감의 간식이 잘 어울려요.',
      en: 'Hydrating broths or soft, aromatic bites feel extra soothing.',
    },
    walk: {
      ko: '시끄러운 대로변보다 나무 그늘이나 조용한 산책로에서 천천히 걸어보세요.',
      en: 'Favor shaded, quiet walkways where they can unwind at their own pace.',
    },
  },
};

export const DOG_MATCH_PLAY_MAP: Record<string, BilingualText[]> = {
  generating: [
    { ko: '함께 풀밭 냄새를 따라가는 나란히 노즈워크 산책', en: 'Side-by-side sniff strolls exploring new garden paths' },
    { ko: '번갈아 가며 공을 쫓는 부드러운 릴레이 공놀이', en: 'Gentle relay fetch taking turns chasing a soft ball' },
    { ko: '산책 후 나란히 앉아 즐기는 칭찬 간식 타임', en: 'Calm side-by-side treat time after a happy walk' },
  ],
  same: [
    { ko: '똑같은 타이밍에 뛰어노는 잔디밭 술래잡기', en: 'Synchronized zoomies and playful lawn tag' },
    { ko: '두 개의 노즈워크 매트에서 동시에 보물 찾기', en: 'Dual snuffle-mat treasure hunts right beside each other' },
    { ko: '햇살 좋은 카페 테라스에서 나란히 멍때리기', en: 'Sunlit patio lounging together in matching rhythm' },
  ],
  complementary: [
    { ko: '서로의 속도에 맞춰 걷는 공원 둘레길 힐링 산책', en: 'Balanced park-loop walks matching each other’s pace' },
    { ko: '한 아이가 탐색하고 한 아이가 따라가는 숲길 모험', en: 'Follow-the-leader trail adventures through leafy paths' },
    { ko: '넓은 공간에서 부담 없이 인사하는 느긋한 피크닉', en: 'Relaxed open-meadow picnics with easygoing greetings' },
  ],
};

export const UI_COPY = {
  brandTitle: { ko: '멍사주 : Paw & Fortune', en: 'Paw & Fortune' },
  navSaju: { ko: '멍사주 보기', en: 'Dog Saju' },
  navMatch: { ko: '멍멍이 궁합', en: 'Pup Match' },
  navRecent: { ko: '최근 기록', en: 'Recent' },
  heroKicker: { ko: 'ShowYourPW · 보태니컬 반려견 기질 리포트', en: 'ShowYourPW · Botanical Pup Temperament Report' },
  heroTitle: {
    ko: '우리 강아지의 타고난 기운을 따뜻하게 풀어드려요',
    en: 'A warm botanical reading of your pup’s natural spirit',
  },
  heroSubtitle: {
    ko: '생년월일이나 가족이 된 날만 넣으면 3초 만에 완성되는 오행 사주와 산책·간식 운.',
    en: 'Enter a birthday or gotcha day for a cheerful Five Elements report, walk luck, and shareable keepsake card.',
  },
  trySample: { ko: '예시 강아지로 미리보기', en: 'Preview with Sample Pup' },
  formTitle: { ko: '3초 반려견 정보 입력', en: 'Quick 3-Second Pup Profile' },
  dogNameLabel: { ko: '강아지 이름', en: 'Pup’s Name' },
  dogNamePlaceholder: { ko: '예: 보리, 두부, 초코', en: 'e.g. Bori, Mochi, Coco' },
  breedLabel: { ko: '품종', en: 'Breed' },
  customBreedPlaceholder: { ko: '품종 이름을 직접 입력해 주세요', en: 'Type breed name' },
  genderLabel: { ko: '성별 및 중성화', en: 'Gender & Neutered' },
  male: { ko: '남아', en: 'Boy' },
  female: { ko: '여아', en: 'Girl' },
  neutered: { ko: '중성화 완료', en: 'Neutered / Spayed' },
  birthDateLabel: { ko: '생년월일', en: 'Birthday' },
  adoptionDateLabel: { ko: '입양일 · 가족이 된 날', en: 'Adoption / Gotcha Day' },
  unknownBirthToggle: { ko: '생일 모름 · 입양일/가족이 된 날로 보기', en: 'Birthday unknown · Use adoption / gotcha day' },
  adoptionWarmNotice: {
    ko: '가족이 된 날을 기준으로 따뜻하게 풀어드릴게요',
    en: 'We’ll gently read your pup’s fortune from the day you became family',
  },
  photoLabel: { ko: '강아지 사진 첨부 (선택)', en: 'Pup Photo (Optional)' },
  photoUploadBtn: { ko: '사진 고르기', en: 'Choose Photo' },
  photoChangeBtn: { ko: '사진 바꾸기', en: 'Change Photo' },
  photoRemoveBtn: { ko: '삭제', en: 'Remove' },
  photoHint: {
    ko: '사진은 서버에 전송·저장되지 않고 내 기기 안에서만 처리됩니다.',
    en: 'Photos are processed locally on your device and never uploaded to any server.',
  },
  photoCardHint: {
    ko: '업로드한 사진은 사주 카드 PNG 상단 원형 프레임에 합성돼요.',
    en: 'Your photo is framed in a circle atop the generated PNG fortune card.',
  },
  optionalDivider: { ko: '선택 입력 (더 세심한 리포트)', en: 'Optional Details' },
  birthTimeLabel: { ko: '태어난 시간대', en: 'Time of Birth' },
  traitLabel: { ko: '성격 키워드 (1개 선택)', en: 'Personality Keyword (Pick 1)' },
  ownerDateLabel: { ko: '견주 생년월일 (입력 시 찰떡 궁합 계산)', en: 'Guardian Birthday (Unlocks Match Score)' },
  submitSaju: { ko: '우리 강아지 사주 보기', en: 'Reveal Pup Fortune' },
  formPrivacyLine: {
    ko: '입력한 정보는 서버로 전송되지 않으며, 현재 브라우저에서만 처리됩니다.',
    en: 'Your input is never sent to any server and is processed only in this browser.',
  },
  resetAllBtn: { ko: '새로 보기 · 기록 지우기', en: 'New Reading · Clear History' },
  resetDoneToast: { ko: '기록과 입력을 초기화했어요', en: 'History & inputs cleared' },
  errNameRequired: { ko: '강아지 이름을 입력해 주세요.', en: 'Please enter your pup’s name.' },
  errDateRequired: { ko: '생년월일 또는 가족이 된 날을 선택해 주세요.', en: 'Please select a birthday or gotcha day.' },
  errBreedRequired: { ko: '직접 입력할 품종 이름을 적어 주세요.', en: 'Please enter a custom breed name.' },
  errMatchRequired: { ko: '두 강아지의 이름과 날짜를 모두 입력해 주세요.', en: 'Please fill in both pups’ names and dates.' },

  // Report labels
  reportBackToEdit: { ko: '정보 다시 입력', en: 'Edit Profile' },
  sectionElements: { ko: '오행 밸런스', en: 'Five Elements Balance' },
  dominantLabel: { ko: '대표 기운', en: 'Dominant' },
  balancingLabel: { ko: '보완 기운', en: 'Balancing' },
  sectionPersonality: { ko: '성격 · 매력 포인트', en: 'Personality & Charm' },
  sectionToday: { ko: '오늘의 산책 · 간식 운', en: 'Today’s Walk & Treat Luck' },
  walkLuckLabel: { ko: '산책 운', en: 'Walk Luck' },
  treatLuckLabel: { ko: '간식 운', en: 'Treat Luck' },
  luckyColorLabel: { ko: '행운의 색상', en: 'Lucky Color' },
  luckyWalkTimeLabel: { ko: '행운의 산책 시간대', en: 'Lucky Walk Time' },
  sectionOwnerMatch: { ko: '견주 × 멍멍이 찰떡 궁합', en: 'Guardian × Pup Chemistry' },
  sectionTips: { ko: '오행 맞춤 놀이 · 간식 · 산책 팁', en: 'Element-Tailored Daily Tips' },
  tipPlay: { ko: '놀이', en: 'Play' },
  tipTreat: { ko: '간식', en: 'Treat' },
  tipWalk: { ko: '산책', en: 'Walk' },
  shareMyResultLabel: { ko: '내 결과 카드 · 링크 공유', en: 'Share My Result Card & Link' },
  saveCardPng: { ko: '사주 카드 PNG 저장', en: 'Save Fortune Card PNG' },
  shareCardNative: { ko: '카드 공유하기', en: 'Share Card' },
  previewCard: { ko: '카드 미리보기', en: 'Preview Card' },
  inAppSaveTitle: { ko: '사주 카드 이미지 저장', en: 'Save Fortune Card Image' },
  longPressSaveHint: {
    ko: '이미지를 길게 눌러 사진첩에 저장하세요',
    en: 'Long-press the image to save it to your Photos',
  },
  downloadPngFile: { ko: 'PNG 파일 다운로드', en: 'Download PNG File' },
  copyLink: { ko: '내 결과 링크 복사', en: 'Copy My Result Link' },
  copySummary: { ko: '텍스트 요약 복사', en: 'Copy Text Summary' },
  recommendSiteLabel: { ko: '친구에게 사이트 추천하기', en: 'Recommend Site to a Friend' },
  recommendSiteHint: {
    ko: '내 강아지 정보 없이 빈 링크(paw.showyourpw.com)와 서비스 소개만 복사해요.',
    en: 'Copies the clean homepage link (paw.showyourpw.com) without your pup’s info.',
  },
  recommendSiteBtn: { ko: '사이트 추천하기', en: 'Recommend Site' },
  recommendedToast: { ko: '추천 링크와 설명이 복사되었어요', en: 'Site link & intro copied!' },
  copiedToast: { ko: '복사되었어요', en: 'Copied!' },
  savedToast: { ko: 'PNG 카드가 저장되었어요', en: 'PNG card saved!' },
  sharedToast: { ko: '공유를 완료했어요', en: 'Shared!' },
  disclaimer: {
    ko: '본 서비스는 재미와 참고용이며 수의학적 조언이 아닙니다.',
    en: 'For entertainment and reference only. Not veterinary advice.',
  },
  hubLinkLabel: {
    ko: 'ShowYourPW 메인 허브',
    en: 'ShowYourPW Main Hub',
  },

  // Dog-dog match tab
  matchHeroTitle: { ko: '멍멍이 × 멍멍이 케미 궁합', en: 'Pup × Pup Chemistry Match' },
  matchHeroSub: {
    ko: '두 강아지의 이름과 생일만 입력하면 오행 케미 점수와 딱 맞는 놀이를 추천해 드려요.',
    en: 'Enter two pups’ names and birthdays to discover their elemental chemistry score and favorite play ideas.',
  },
  dogALabel: { ko: '첫 번째 강아지', en: 'First Pup' },
  dogBLabel: { ko: '두 번째 강아지', en: 'Second Pup' },
  matchSubmit: { ko: '둘의 케미 점수 보기', en: 'Check Their Chemistry' },
  matchPlaysHeading: { ko: '둘에게 딱 어울리는 놀이 추천', en: 'Recommended Play Ideas Together' },
  matchCopyBtn: { ko: '궁합 결과 복사', en: 'Copy Match Summary' },

  // Recent tab
  recentTitle: { ko: '최근 본 강아지 기록', en: 'Recently Viewed Pups' },
  recentSub: {
    ko: '이 기기 브라우저에 최근 확인한 강아지 최대 5마리가 자동 저장돼요.',
    en: 'Up to 5 recent pup readings are saved locally on this device.',
  },
  recentEmptyTitle: { ko: '아직 저장된 강아지가 없어요', en: 'No saved pups yet' },
  recentEmptyDesc: {
    ko: '우리 강아지 사주를 한 번 확인하면 이곳에서 언제든 다시 꺼내 볼 수 있어요.',
    en: 'Once you check a pup’s fortune, it will appear here for quick viewing anytime.',
  },
  recentGoForm: { ko: '첫 사주 보러 가기', en: 'Start First Reading' },
  recentOpen: { ko: '리포트 보기', en: 'Open' },
  recentDelete: { ko: '삭제', en: 'Remove' },
} as const;
