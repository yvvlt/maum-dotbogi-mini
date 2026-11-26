import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Chip from './Chip';
import { EMOTIONS, COLORS, findEmotion } from './data';

const SIZE = 290;     // 바퀴 전체 크기
const BUBBLE = 78;    // 감정 원 크기
const RADIUS = 104;   // 가운데에서 감정 원까지 거리

// 2단계 : 감정바퀴 (기본 감정 → 세부 감정)
// props: mainKey, setMainKey, details, setDetails, onBack, onNext
export default function EmotionWheel({ mainKey, setMainKey, details, setDetails, onBack, onNext }) {
  const selected = mainKey == '' ? null : findEmotion(mainKey);

  // 기본 감정을 바꾸면 세부 감정 선택은 초기화
  const selectMain = (key) => {
    setMainKey(key);
    setDetails([]);
  };

  // 세부 감정 여러 개(최대 3개) 선택 / 다시 누르면 해제
  const toggleDetail = (word) => {
    if (details.includes(word)) setDetails(details.filter((w) => w != word));
    else if (details.length < 3) setDetails([...details, word]);
    else alert('세부 감정은 3개까지 고를 수 있어요.');
  };

  return (
    <View style={styles.card}>
      <Text style={styles.q}>어떤 감정에 가장 가까운가요?</Text>
      <Text style={styles.help}>정확하지 않아도 괜찮아요. 가장 가까운 것 하나를 골라보세요.</Text>

      {/* 원형으로 감정 배치 : 각도(cos, sin)로 위치 계산 */}
      <View style={styles.wheel}>
        {EMOTIONS.map((e, i) => {
          const angle = (Math.PI * 2 * i) / EMOTIONS.length - Math.PI / 2;
          const left = SIZE / 2 + RADIUS * Math.cos(angle) - BUBBLE / 2;
          const top = SIZE / 2 + RADIUS * Math.sin(angle) - BUBBLE / 2;
          const isOn = mainKey == e.key;
          return (
            <TouchableOpacity
              key={e.key}
              style={[
                styles.bubble,
                { left, top, backgroundColor: isOn ? e.color : e.light, borderColor: e.color },
                mainKey != '' && !isOn && { opacity: 0.45 },
              ]}
              onPress={() => selectMain(e.key)}
            >
              <Text style={{ fontSize: 22 }}>{e.emoji}</Text>
              <Text style={[styles.bubbleText, isOn && { color: COLORS.onPoint }]}>{e.label}</Text>
            </TouchableOpacity>
          );
        })}
        <View style={[styles.center, selected && { borderColor: selected.color }]}>
          <Text style={styles.centerText}>{selected ? selected.label : '나의\n마음'}</Text>
        </View>
      </View>

      {/* 기본 감정을 고르면 세부 감정 표시 (조건부 렌더링) */}
      {selected && (
        <View>
          <Text style={styles.label}>조금 더 구체적으로는? (최대 3개)</Text>
          <View style={styles.wrap}>
            {selected.details.map((d) => (
              <Chip
                key={d.word}
                label={d.word}
                color={selected.color}
                selected={details.includes(d.word)}
                onPress={() => toggleDetail(d.word)}
              />
            ))}
            <Chip label="잘 모르겠어요" selected={false} onPress={() => setDetails([])} />
          </View>
          <Text style={styles.small}>
            {details.length == 0 ? `세부 감정을 고르지 않으면 "${selected.label}"으로 표현해요.` : `선택: ${details.join(', ')}`}
          </Text>
        </View>
      )}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>이전</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.nextBtn, mainKey == '' && { opacity: 0.4 }]} disabled={mainKey == ''} onPress={onNext}>
          <Text style={styles.nextText}>다음</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: 22, padding: 20 },
  q: { fontSize: 19, fontWeight: 'bold', color: COLORS.text },
  help: { fontSize: 13, color: COLORS.sub, marginTop: 6 },
  wheel: { width: SIZE, height: SIZE, alignSelf: 'center', marginVertical: 12 },
  bubble: {
    position: 'absolute', width: BUBBLE, height: BUBBLE, borderRadius: BUBBLE / 2,
    alignItems: 'center', justifyContent: 'center', borderWidth: 2,
  },
  bubbleText: { fontSize: 13, fontWeight: 'bold', color: COLORS.text, marginTop: 2 },
  center: {
    position: 'absolute', left: SIZE / 2 - 40, top: SIZE / 2 - 40, width: 80, height: 80, borderRadius: 40,
    alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.inner, borderWidth: 2, borderColor: COLORS.line,
  },
  centerText: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  label: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  small: { fontSize: 12, color: COLORS.sub, marginTop: 2 },
  btnRow: { flexDirection: 'row', marginTop: 18 },
  backBtn: { flex: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.inner, marginRight: 8 },
  backText: { color: COLORS.text, fontSize: 15 },
  nextBtn: { flex: 2, borderRadius: 14, paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.point },
  nextText: { color: COLORS.onPoint, fontSize: 15, fontWeight: 'bold' },
});
