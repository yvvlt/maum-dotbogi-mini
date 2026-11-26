// ───────── 마음돋보기 상수 데이터 ─────────
// 감정 분류는 UX 설계를 위한 임시안이며, 특정 감정바퀴 이론의 정식 분류와 같다고 가정하지 않습니다.
// 세부 감정 : word(이름), and(문장 중간형 "~하고"), end(문장 끝형 "~해")

export const EMOTIONS = [
  {
    key: 'joy', label: '기쁨', emoji: '😊', color: '#F5CB5C', light: '#38331F',
    and: '기쁘고', end: '기뻐',
    details: [
      { word: '뿌듯함', and: '뿌듯하고', end: '뿌듯해' },
      { word: '설렘', and: '설레고', end: '설레' },
      { word: '고마움', and: '고맙고', end: '고마워' },
      { word: '신남', and: '신나고', end: '신나' },
      { word: '안도감', and: '안심되고', end: '안심돼' },
    ],
  },
  {
    key: 'sad', label: '슬픔', emoji: '😢', color: '#7FB0EE', light: '#1F2D48',
    and: '슬프고', end: '슬퍼',
    details: [
      { word: '속상함', and: '속상하고', end: '속상해' },
      { word: '외로움', and: '외롭고', end: '외로워' },
      { word: '허전함', and: '허전하고', end: '허전해' },
      { word: '후회', and: '후회되고', end: '후회돼' },
      { word: '우울함', and: '우울하고', end: '우울해' },
    ],
  },
  {
    key: 'anger', label: '분노', emoji: '😠', color: '#F27D6D', light: '#3B2228',
    and: '화가 나고', end: '화가 나',
    details: [
      { word: '짜증', and: '짜증 나고', end: '짜증 나' },
      { word: '서운함', and: '서운하고', end: '서운해' },
      { word: '실망', and: '실망스럽고', end: '실망스러워' },
      { word: '억울함', and: '억울하고', end: '억울해' },
      { word: '답답함', and: '답답하고', end: '답답해' },
    ],
  },
  {
    key: 'fear', label: '두려움', emoji: '😰', color: '#B59AF2', light: '#2C2550',
    and: '두렵고', end: '두려워',
    details: [
      { word: '불안', and: '불안하고', end: '불안해' },
      { word: '걱정', and: '걱정되고', end: '걱정돼' },
      { word: '초조함', and: '초조하고', end: '초조해' },
      { word: '긴장', and: '긴장되고', end: '긴장돼' },
      { word: '막막함', and: '막막하고', end: '막막해' },
    ],
  },
  {
    key: 'surprise', label: '놀람', emoji: '😮', color: '#F5A865', light: '#3A2A22',
    and: '놀랍고', end: '놀라워',
    details: [
      { word: '당황', and: '당황스럽고', end: '당황스러워' },
      { word: '어리둥절', and: '어리둥절하고', end: '어리둥절해' },
      { word: '충격', and: '충격적이고', end: '충격적이야' },
      { word: '신기함', and: '신기하고', end: '신기해' },
    ],
  },
  {
    key: 'calm', label: '평온', emoji: '😌', color: '#6FD3A6', light: '#1C3934',
    and: '평온하고', end: '평온해',
    details: [
      { word: '편안함', and: '편안하고', end: '편안해' },
      { word: '차분함', and: '차분하고', end: '차분해' },
      { word: '만족', and: '만족스럽고', end: '만족스러워' },
      { word: '여유', and: '여유롭고', end: '여유로워' },
    ],
  },
];

// 원인 유형 : label(버튼에 보이는 말), phrase(문장에 들어가는 말)
export const CAUSES = [
  { key: 'expect', label: '기대가 이루어지지 않음', phrase: '기대했던 일이 이루어지지 않아' },
  { key: 'people', label: '사람·관계 때문에', phrase: '사람과의 관계 때문에' },
  { key: 'work', label: '일·공부 부담', phrase: '해야 할 일이 많아서' },
  { key: 'body', label: '몸이 지침', phrase: '몸이 지치고 피곤해서' },
  { key: 'sudden', label: '예상 못한 일', phrase: '예상하지 못한 일이 생겨서' },
  { key: 'good', label: '좋은 일이 생김', phrase: '좋은 일이 생겨서' },
  { key: 'unknown', label: '잘 모르겠어요', phrase: '이유는 잘 모르겠지만' },
];

// 강도 1~5 에 따라 문장에 붙는 말
export const DEGREES = ['', '살짝', '조금', '꽤', '많이', '정말 많이'];

// 우주(밤하늘) 테마 색상
export const COLORS = {
  bg: '#14142B',       // 화면 배경 (밤하늘)
  card: '#20214A',     // 카드
  inner: '#2A2B58',    // 입력창 · 카드 안쪽 상자
  text: '#F1EFFA',     // 밝은 글자
  sub: '#A3A1CC',      // 보조 글자
  line: '#3A3B70',     // 테두리
  point: '#B8B4F8',    // 주요 버튼 (연보라)
  onPoint: '#191934',  // 밝은 버튼 위 글자
  star: '#F6E3A1',     // 별 색
};

// key로 감정 범주 찾기
export const findEmotion = (key) => EMOTIONS.find((e) => e.key == key);

// 감정 범주 + 세부 감정 단어로 세부 감정 객체 찾기
export const findDetail = (emotion, word) => emotion.details.find((d) => d.word == word);

// 선택한 값으로 표현 문장 만들기 (수정 가능한 "예시 문장")
// 예) 기대했던 일이 이루어지지 않아 많이 실망스럽고 서운해.
export const makeSentence = (mainKey, details, causeKey, intensity, also) => {
  const emotion = findEmotion(mainKey);
  const cause = CAUSES.find((c) => c.key == causeKey);

  // 세부 감정을 고르지 않았으면 큰 범주 표현 사용 ("화가 나")
  const parts = details.length == 0 ? [emotion] : details.map((w) => findDetail(emotion, w));

  let feeling = '';
  for (let i = 0; i < parts.length; i++) {
    const isLast = i == parts.length - 1;
    feeling += isLast ? parts[i].end : parts[i].and + ' ';
  }

  let sentence = (cause ? cause.phrase + ' ' : '') + DEGREES[intensity] + ' ' + feeling + '.';
  if (also.length > 0) sentence += ' 동시에 ' + also.join(', ') + '도 함께 느껴져.';
  return sentence;
};

// 날짜 문자열 "2026-11-26"
const two = (n) => (n < 10 ? '0' + n : '' + n);
export const toDateStr = (date) =>
  date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate());

// "2026-11-26" → "11월 26일"
export const shortDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-');
  return `${Number(m)}월 ${Number(d)}일`;
};
