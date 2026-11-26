# 마음돋보기 — 감정바퀴로 마음을 더 정확하게 말하기

React Native + Expo + JavaScript (프론트엔드 전용, 백엔드·DB·Next.js 없음)

🔗 배포 링크: https://yvvlt.github.io/maum-dotbogi-mini/

## 실행 방법 (Windows)
1. VS Code에서 이 폴더(MaumNalssi2) 열기
2. 터미널에서
   npm install
   npm run web        → 브라우저 실행
   또는 npx expo start → 휴대폰 Expo Go로 QR 스캔

## 흐름
오늘의 마음(한 문장) → 감정바퀴(기본 감정 → 세부 감정) → 마음 쪼개기(원인·강도·함께 느낀 감정) → 표현 결과(문장 수정 + 감정 카드) → 나의 기록(추가·조회·수정·삭제, 감정별 필터)

## 파일 구조
App.js                  기록 CRUD(useState), 탭, 알림
components/data.js      감정 6범주·세부 감정·원인·강도 상수, 문장 조합 함수(makeSentence)
components/Header.js    제목 + 탭
components/ExpressFlow.js   1~4단계 진행 상태 관리
components/StepIndicator.js 진행 단계 표시
components/StepStart.js     1단계 오늘의 마음
components/EmotionWheel.js  2단계 감정바퀴
components/StepSplit.js     3단계 마음 쪼개기
components/StepResult.js    4단계 표현 결과
components/EmotionCard.js   감정 색상 카드 (처음 문장은 넣지 않음)
components/RecordList.js    나의 기록 + 필터
components/RecordItem.js    기록 1개 (수정·삭제)
components/Chip.js          재사용 선택 버튼

※ 기록은 useState에만 저장되므로 앱을 다시 켜면 시연용 예시 기록 2개로 돌아갑니다.
※ 감정 분류는 UX 설계용 임시안입니다.

## GitHub Pages 배포
npm run deploy   → dist 폴더를 만들고 gh-pages 브랜치에 올림
(app.json 의 experiments.baseUrl 이 저장소 이름 "/maum-dotbogi-mini" 와 같아야 함)
