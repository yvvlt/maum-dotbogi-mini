import { View, StyleSheet } from 'react-native';
import { COLORS } from './data';

// 화면 뒤에 깔리는 작은 별들 (위치는 % 로 고정해서 화면 크기가 달라도 고르게 퍼짐)
const STARS = [
  [8, 6, 2], [22, 14, 1], [37, 4, 2], [55, 11, 1], [71, 5, 2], [88, 13, 1],
  [5, 28, 1], [18, 35, 2], [93, 30, 2], [80, 42, 1], [12, 52, 2], [95, 55, 1],
  [3, 70, 2], [27, 78, 1], [90, 72, 2], [70, 86, 1], [45, 92, 2], [15, 94, 1],
  [60, 24, 1], [33, 60, 1], [78, 64, 1], [50, 48, 1],
];

export default function StarField() {
  return (
    <View style={styles.field} pointerEvents="none">
      {STARS.map(([x, y, size], i) => (
        <View
          key={i}
          style={[
            styles.star,
            { left: x + '%', top: y + '%', width: size + 1, height: size + 1, opacity: size == 2 ? 0.8 : 0.45 },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  star: { position: 'absolute', borderRadius: 2, backgroundColor: COLORS.star },
});
