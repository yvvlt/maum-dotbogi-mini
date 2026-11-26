import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Chip from './Chip';
import { EMOTIONS, CAUSES, DEGREES, COLORS, findEmotion } from './data';

// 3단계 : 마음 쪼개기 (원인 · 강도 · 함께 느낀 감정)
// props: mainKey, details, cause, setCause, intensity, setIntensity, also, setAlso, onBack, onNext
export default function StepSplit({ mainKey, details, cause, setCause, intensity, setIntensity, also, setAlso, onBack, onNext }) {
  const main = findEmotion(mainKey);
  const others = EMOTIONS.filter((e) => e.key != mainKey); // 고른 감정을 뺀 나머지 범주

  // 함께 느낀 감정 : 최대 2개
  const toggleAlso = (word) => {
    if (also.includes(word)) setAlso(also.filter((w) => w != word));
    else if (also.length < 2) setAlso([...also, word]);
    else alert('함께 느낀 감정은 2개까지 고를 수 있어요.');
  };

  const canNext = cause != '' && intensity > 0;

  return (
    <View style={styles.card}>
      <View style={[styles.picked, { backgroundColor: main.light }]}>
        <Text style={[styles.pickedText, { color: main.color }]}>
          {main.emoji} {main.label}{details.length > 0 ? ' · ' + details.join(', ') : ''}
        </Text>
      </View>
      <Text style={styles.q}>마음을 조금 더 쪼개볼까요?</Text>

      <Text style={styles.label}>① 무엇 때문에 그런 것 같나요?</Text>
      <View style={styles.wrap}>
        {CAUSES.map((c) => (
          <Chip key={c.key} label={c.label} color={main.color} selected={cause == c.key} onPress={() => setCause(c.key)} />
        ))}
      </View>

      <Text style={styles.label}>② 얼마나 강하게 느껴지나요?</Text>
      <View style={styles.levelRow}>
        {[1, 2, 3, 4, 5].map((n) => (
          <TouchableOpacity key={n} style={styles.levelItem} onPress={() => setIntensity(n)}>
            <View
              style={[
                styles.dot,
                { width: 18 + n * 5, height: 18 + n * 5, borderRadius: 30 },
                n <= intensity ? { backgroundColor: main.color } : { backgroundColor: COLORS.inner },
              ]}
            />
            <Text style={[styles.levelText, intensity == n && { color: COLORS.text, fontWeight: 'bold' }]}>{DEGREES[n]}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>③ 함께 느낀 다른 감정이 있나요? (선택, 최대 2개)</Text>
      {others.map((e) => (
        <View key={e.key} style={styles.alsoRow}>
          <Text style={[styles.alsoTitle, { color: e.color }]}>{e.label}</Text>
          <View style={[styles.wrap, { flex: 1 }]}>
            {e.details.map((d) => (
              <Chip key={d.word} label={d.word} color={e.color} selected={also.includes(d.word)} onPress={() => toggleAlso(d.word)} />
            ))}
          </View>
        </View>
      ))}

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>이전</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.nextBtn, !canNext && { opacity: 0.4 }]} disabled={!canNext} onPress={onNext}>
          <Text style={styles.nextText}>{canNext ? '표현 만들기' : '원인과 강도를 골라주세요'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: 22, padding: 20 },
  q: { fontSize: 19, fontWeight: 'bold', color: COLORS.text },
  picked: { alignSelf: 'flex-start', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 10 },
  pickedText: { fontSize: 13, fontWeight: 'bold' },
  label: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, marginTop: 20, marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  levelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  levelItem: { flex: 1, alignItems: 'center' },
  dot: {},
  levelText: { fontSize: 11, color: COLORS.sub, marginTop: 6 },
  alsoRow: { flexDirection: 'row', alignItems: 'flex-start' },
  alsoTitle: { width: 48, fontSize: 12, fontWeight: 'bold', marginTop: 10 },
  btnRow: { flexDirection: 'row', marginTop: 14 },
  backBtn: { flex: 1, borderRadius: 14, paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.inner, marginRight: 8 },
  backText: { color: COLORS.text, fontSize: 15 },
  nextBtn: { flex: 2, borderRadius: 14, paddingVertical: 14, alignItems: 'center', backgroundColor: COLORS.point },
  nextText: { color: COLORS.onPoint, fontSize: 15, fontWeight: 'bold' },
});
