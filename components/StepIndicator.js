import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from './data';

const STEPS = ['오늘의 마음', '감정바퀴', '마음 쪼개기', '표현 결과'];

// 지금 몇 단계인지 보여주는 진행 표시
// props: step(1~4)
export default function StepIndicator({ step }) {
  return (
    <View style={styles.row}>
      {STEPS.map((name, i) => {
        const num = i + 1;
        const done = num <= step;
        return (
          <View key={name} style={styles.item}>
            <View style={[styles.circle, done && styles.circleOn]}>
              <Text style={[styles.num, done && { color: COLORS.onPoint }]}>{num}</Text>
            </View>
            <Text style={[styles.name, num == step && { color: COLORS.text, fontWeight: 'bold' }]}>{name}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  item: { flex: 1, alignItems: 'center' },
  circle: {
    width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center',
    backgroundColor: COLORS.inner,
  },
  circleOn: { backgroundColor: COLORS.point },
  num: { fontSize: 12, color: COLORS.sub, fontWeight: 'bold' },
  name: { fontSize: 11, color: COLORS.sub, marginTop: 4 },
});
