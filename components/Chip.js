import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from './data';

// 여러 화면에서 재사용하는 선택 버튼 (05강: props로 재사용 컴포넌트 만들기)
// props: label, selected(선택 여부), color(선택 시 색), onPress
export default function Chip({ label, selected, color = COLORS.point, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && { backgroundColor: color, borderColor: color }]}
      onPress={onPress}
    >
      <Text style={[styles.text, selected && { color: COLORS.onPoint, fontWeight: 'bold' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 20, marginRight: 8, marginBottom: 8,
    borderWidth: 1, borderColor: COLORS.line, backgroundColor: COLORS.inner,
  },
  text: { fontSize: 14, color: COLORS.text },
});
