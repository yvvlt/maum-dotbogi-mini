import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from './data';

const TABS = [
  { key: 'express', label: '마음 표현하기' },
  { key: 'records', label: '나의 기록' },
];

// 제목 + 탭 버튼
// props: tab, onChange, count(기록 개수)
export default function Header({ tab, onChange, count }) {
  return (
    <View>
      <View style={styles.titleBox}>
        <Text style={styles.title}>🔍 마음돋보기</Text>
        <Text style={styles.sub}>나의 마음을 더 정확하게 말하는 법</Text>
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
  titleBox: { alignItems: 'center', paddingTop: 44, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  sub: { fontSize: 13, color: COLORS.sub, marginTop: 4 },
  bar: { flexDirection: 'row', backgroundColor: '#E9E4DC', borderRadius: 16, padding: 4, marginBottom: 14 },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 12 },
  active: { backgroundColor: '#ffffff' },
  tabText: { fontSize: 15, color: COLORS.sub },
  activeText: { color: COLORS.text, fontWeight: 'bold' },
});
