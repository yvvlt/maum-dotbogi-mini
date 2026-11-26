import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Chip from './Chip';
import RecordItem from './RecordItem';
import { EMOTIONS, COLORS } from './data';

// 나의 기록 : 감정별 필터 + 목록 (Read)
// props: records, onUpdate, onDelete, onStart(표현하기 탭으로 이동)
export default function RecordList({ records, onUpdate, onDelete, onStart }) {
  const [filter, setFilter] = useState('all');

  // 감정 필터 → 최신 기록이 위로
  const list = (filter == 'all' ? records : records.filter((r) => r.mainEmotion == filter))
    .slice()
    .sort((a, b) => b.id - a.id);

  return (
    <View>
      <View style={styles.wrap}>
        <Chip label="전체" selected={filter == 'all'} onPress={() => setFilter('all')} />
        {EMOTIONS.map((e) => (
          <Chip
            key={e.key}
            label={`${e.emoji} ${e.label} ${records.filter((r) => r.mainEmotion == e.key).length}`}
            color={e.color}
            selected={filter == e.key}
            onPress={() => setFilter(e.key)}
          />
        ))}
      </View>

      <Text style={styles.notice}>※ 기록은 앱 안(useState)에만 저장돼서, 앱을 다시 켜면 시연용 예시 기록으로 돌아가요.</Text>

      {list.length == 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            {records.length == 0 ? '아직 기록이 없어요.' : '이 감정으로 남긴 기록이 없어요.'}
          </Text>
          <TouchableOpacity style={styles.startBtn} onPress={onStart}>
            <Text style={styles.startText}>마음 표현하러 가기</Text>
          </TouchableOpacity>
        </View>
      ) : (
        list.map((r) => <RecordItem key={r.id} record={r} onUpdate={onUpdate} onDelete={onDelete} />)
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 4 },
  notice: { fontSize: 11, color: COLORS.sub, marginBottom: 12 },
  empty: { backgroundColor: COLORS.card, borderRadius: 18, padding: 30, alignItems: 'center' },
  emptyText: { fontSize: 15, color: COLORS.sub },
  startBtn: { backgroundColor: COLORS.point, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 11, marginTop: 14 },
  startText: { color: COLORS.onPoint, fontWeight: 'bold' },
});
