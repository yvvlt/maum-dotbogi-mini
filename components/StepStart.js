import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Chip from './Chip';
import { COLORS } from './data';

const EXAMPLES = ['오늘 너무 짜증 나', '그냥 힘들어', '기분이 좀 이상해', '오늘 좋았어'];

// 1단계 : 오늘의 마음을 한 문장으로 (뭉뚱그린 표현 그대로 OK)
// props: rawText, setRawText, onNext
export default function StepStart({ rawText, setRawText, onNext }) {
  return (
    <View style={styles.card}>
      <Text style={styles.q}>지금 마음을 떠오르는 대로 적어보세요</Text>
      <Text style={styles.help}>"짜증 나", "힘들어"처럼 짧고 뭉뚱그린 말이어도 괜찮아요.{'\n'}다음 단계에서 함께 구체적으로 나눠볼게요.</Text>

      <TextInput
        style={styles.input}
        placeholder="예) 오늘 너무 짜증 나"
        placeholderTextColor="#6F6E9A"
        value={rawText}
        maxLength={60}
        onChangeText={(text) => setRawText(text)}
      />

      <Text style={styles.small}>이런 말로 시작해도 좋아요</Text>
      <View style={styles.wrap}>
        {EXAMPLES.map((ex) => (
          <Chip key={ex} label={ex} selected={rawText == ex} onPress={() => setRawText(ex)} />
        ))}
      </View>

      <TouchableOpacity style={styles.btn} onPress={onNext}>
        <Text style={styles.btnText}>{rawText.trim() == '' ? '적지 않고 시작하기' : '감정 찾으러 가기'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: 22, padding: 20 },
  q: { fontSize: 19, fontWeight: 'bold', color: COLORS.text },
  help: { fontSize: 13, color: COLORS.sub, marginTop: 8, lineHeight: 20 },
  input: {
    borderWidth: 1, borderColor: COLORS.line, borderRadius: 14, backgroundColor: COLORS.inner,
    paddingHorizontal: 14, paddingVertical: 14, fontSize: 16, color: COLORS.text, marginTop: 18,
  },
  small: { fontSize: 12, color: COLORS.sub, marginTop: 16, marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap' },
  btn: { backgroundColor: COLORS.point, borderRadius: 14, paddingVertical: 15, alignItems: 'center', marginTop: 14 },
  btnText: { color: COLORS.onPoint, fontSize: 16, fontWeight: 'bold' },
});
