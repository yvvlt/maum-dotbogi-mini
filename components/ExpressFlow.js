import { useState } from 'react';
import { View } from 'react-native';
import StepIndicator from './StepIndicator';
import StepStart from './StepStart';
import EmotionWheel from './EmotionWheel';
import StepSplit from './StepSplit';
import StepResult from './StepResult';
import { makeSentence } from './data';

// "마음 표현하기" 단계 진행을 관리하는 컴포넌트
// props: onSave(새 기록 내용)
export default function ExpressFlow({ onSave }) {
  const [step, setStep] = useState(1);          // 1~4 단계
  const [rawText, setRawText] = useState('');   // 처음 적은 문장
  const [mainKey, setMainKey] = useState('');   // 기본 감정
  const [details, setDetails] = useState([]);   // 세부 감정 (배열)
  const [cause, setCause] = useState('');       // 원인
  const [intensity, setIntensity] = useState(0);// 강도 1~5
  const [also, setAlso] = useState([]);         // 함께 느낀 감정 (배열)
  const [resultText, setResultText] = useState(''); // 결과 문장 (수정 가능)

  // 3단계 → 4단계로 갈 때 선택값으로 예시 문장 만들기
  const goResult = () => {
    setResultText(makeSentence(mainKey, details, cause, intensity, also));
    setStep(4);
  };

  // 모든 선택 초기화
  const restart = () => {
    setStep(1); setRawText(''); setMainKey(''); setDetails([]);
    setCause(''); setIntensity(0); setAlso([]); setResultText('');
  };

  const handleSave = () => {
    if (resultText.trim() == '') {
      alert('표현 문장이 비어 있어요.');
      return;
    }
    onSave({ rawText, mainEmotion: mainKey, detailEmotions: details, cause, intensity, also, resultText });
    restart();
  };

  return (
    <View>
      <StepIndicator step={step} />

      {step == 1 && <StepStart rawText={rawText} setRawText={setRawText} onNext={() => setStep(2)} />}

      {step == 2 && (
        <EmotionWheel
          mainKey={mainKey} setMainKey={setMainKey}
          details={details} setDetails={setDetails}
          onBack={() => setStep(1)} onNext={() => setStep(3)}
        />
      )}

      {step == 3 && (
        <StepSplit
          mainKey={mainKey} details={details}
          cause={cause} setCause={setCause}
          intensity={intensity} setIntensity={setIntensity}
          also={also} setAlso={setAlso}
          onBack={() => setStep(2)} onNext={goResult}
        />
      )}

      {step == 4 && (
        <StepResult
          rawText={rawText}
          resultText={resultText} setResultText={setResultText}
          cardProps={{ mainKey, details, cause, intensity, also }}
          onBack={() => setStep(3)} onSave={handleSave} onRestart={restart}
        />
      )}
    </View>
  );
}
