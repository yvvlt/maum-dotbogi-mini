import { View, Text, StyleSheet } from 'react-native';
import { COLORS, CAUSES, DEGREES, findEmotion } from './data';

// 감정 색상 카드 : 처음 적은 문장(개인적인 내용)은 넣지 않고 감정 정보만 시각화
// props: mainKey, details, cause, intensity, also
export default function EmotionCard({ mainKey, details, cause, intensity, also }) {
  const main = findEmotion(mainKey);
  const causeObj = CAUSES.find((c) => c.key == cause);
  const words = details.length == 0 ? [main.label] : details;

  return (
    <View style={[styles.card, { backgroundColor: main.light, borderColor: main.color }]}>
      <View style={styles.top}>
        <Text style={{ fontSize: 34 }}>{main.emoji}</Text>
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={[styles.main, { color: main.color }]}>{main.label}</Text>
          <Text style={styles.cause}>{causeObj ? causeObj.label : ''}</Text>
        </View>
        {/* 강도 막대 5칸 */}
        <View style={{ alignItems: 'flex-end' }}>
          <View style={{ flexDirection: 'row' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <View key={n} style={[styles.bar, { backgroundColor: n <= intensity ? main.color : COLORS.inner }]} />
            ))}
          </View>
          <Text style={styles.degree}>{DEGREES[intensity]}</Text>
        </View>
      </View>

      <View style={styles.wrap}>
        {words.map((w) => (
          <View key={w} style={[styles.tag, { backgroundColor: main.color }]}>
            <Text style={styles.tagText}>{w}</Text>
          </View>
        ))}
        {also.map((w) => (
          <View key={w} style={[styles.tag, { backgroundColor: COLORS.inner, borderWidth: 1, borderColor: main.color }]}>
            <Text style={[styles.tagText, { color: main.color }]}>+ {w}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, padding: 16, borderWidth: 2 },
  top: { flexDirection: 'row', alignItems: 'center' },
  main: { fontSize: 20, fontWeight: 'bold' },
  cause: { fontSize: 12, color: COLORS.sub, marginTop: 2 },
  bar: { width: 8, height: 22, borderRadius: 3, marginLeft: 3 },
  degree: { fontSize: 11, color: COLORS.sub, marginTop: 4 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  tag: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5, marginRight: 6, marginBottom: 6 },
  tagText: { fontSize: 13, color: COLORS.onPoint, fontWeight: 'bold' },
});
