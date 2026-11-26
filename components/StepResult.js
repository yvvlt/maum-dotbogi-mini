import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import EmotionCard from './EmotionCard';
import { COLORS } from './data';

// 4단계 : 감정 표현 결과 (처음 표현 → 구체적인 표현 비교 + 문장 수정 + 기록 추가)
// props: rawText, resultText, setResultText, cardProps(카드에 넘길 값), onBack, onSave, onRestart
export default function StepResult({ rawText, resultText, setResultText, cardProps, onBack, onSave, onRestart }) {
  return (
    <View style={styles.card}>
      <Text style={styles.q}>이렇게 표현해볼 수 있어요</Text>

      <View style={styles.compare}>
        <Text style={styles.small}>처음 표현</Text>
        <Text style={styles.before}>{rawText.trim() == '' ? '(적지 않음)' : `"${rawText}"`}</Text>
        <Text style={styles.arrow}>↓</Text>
        <Text style={styles.small}>구체적으로 말하면</Text>
        <TextInput
          style={styles.input}
          value={resultText}
          multiline={true}
          maxLength={150}
          onChangeText={(text) => setResultText(text)}
        />
        <Text style={styles.note}>✏️ 진단이 아니라 예시 문장이에요. 내 마음에 맞게 자유롭게 고쳐주세요.</Text>
      </View>

      <EmotionCard {...cardProps} />

      <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
        <Text style={styles.saveText}>기록에 추가하기</Text>
      </TouchableOpacity>
      <View style={styles.btnRow}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.link}>← 이전 단계</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onRestart}>
          <Text style={styles.link}>처음부터 다시</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: 22, padding: 20 },
  q: { fontSize: 19, fontWeight: 'bold', color: COLORS.text, marginBottom: 14 },
  compare: { backgroundColor: COLORS.inner, borderRadius: 16, padding: 14, marginBottom: 14 },
  small: { fontSize: 12, color: COLORS.sub },
  before: { fontSize: 15, color: COLORS.sub, marginTop: 4 },
  arrow: { fontSize: 18, color: COLORS.sub, textAlign: 'center', marginVertical: 6 },
  input: {
    backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 12,
    padding: 12, fontSize: 17, fontWeight: 'bold', color: COLORS.text, marginTop: 6, minHeight: 70,
  },
  note: { fontSize: 11, color: COLORS.sub, marginTop: 8 },
  saveBtn: { backgroundColor: COLORS.point, borderRadius: 14, paddingVertical: 15, alignItems: 'center', marginTop: 16 },
  saveText: { color: COLORS.onPoint, fontSize: 16, fontWeight: 'bold' },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  link: { fontSize: 14, color: COLORS.sub, padding: 4 },
});
