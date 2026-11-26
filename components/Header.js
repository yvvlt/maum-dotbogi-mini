import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, EMOTIONS } from './data';

const TABS = [
  { key: 'express', label: '마음 표현하기' },
  { key: 'records', label: '나의 기록' },
];

// 제목 위에 떠 있는 별과 달
const SKY = [
  { text: '✦', size: 20 },
  { text: '✧', size: 14 },
  { text: '🌙', size: 26 },
  { text: '✧', size: 14 },
  { text: '✦', size: 20 },
];

// 제목 + 탭 버튼
// props: tab, onChange, count(기록 개수)
export default function Header({ tab, onChange, count }) {
  return (
    <View>
      <View style={styles.titleBox}>
        <View style={styles.sky}>
          {SKY.map((s, i) => (
            <Text key={i} style={{ fontSize: s.size, color: COLORS.star, marginTop: i == 2 ? 0 : 10 }}>{s.text}</Text>
          ))}
        </View>
        <Text style={styles.title}>🔍 마음돋보기</Text>
        <Text style={styles.sub}>나의 마음을 더 정확하게 말하는 법</Text>

        {/* 감정 6가지 색으로 만든 무지개 띠 */}
        <View style={styles.rainbow}>
          {EMOTIONS.map((e) => (
            <View key={e.key} style={{ flex: 1, backgroundColor: e.color }} />
          ))}
        </View>
      </View>

      <View style={styles.bar}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t.key}
            style={[styles.tab, tab == t.key && styles.active]}
            onPress={() => onChange(t.key)}
          >
            <Text style={[styles.tabText, tab == t.key && styles.activeText]}>
              {t.key == 'records' ? `${t.label} (${count})` : t.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titleBox: { alignItems: 'center', paddingTop: 36, paddingBottom: 18 },
  sky: { flexDirection: 'row', justifyContent: 'space-between', width: '80%', marginBottom: 10 },
  title: { fontSize: 32, fontWeight: 'bold', color: COLORS.text },
  sub: { fontSize: 14, color: COLORS.sub, marginTop: 6 },
  rainbow: { flexDirection: 'row', width: 220, height: 5, borderRadius: 3, overflow: 'hidden', marginTop: 14, opacity: 0.85 },
  bar: { flexDirection: 'row', backgroundColor: COLORS.card, borderRadius: 16, padding: 4, marginBottom: 14 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12 },
  active: { backgroundColor: COLORS.point },
  tabText: { fontSize: 15, color: COLORS.sub },
  activeText: { color: COLORS.onPoint, fontWeight: 'bold' },
});
