import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, DEGREES, findEmotion, shortDate } from './data';

// 기록 한 개 : 누르면 수정 모드 (문장 · 강도 수정, 삭제)
// props: record, onUpdate(id, 바뀐 값), onDelete(id)
export default function RecordItem({ record, onUpdate, onDelete }) {
  const main = findEmotion(record.mainEmotion);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(record.resultText);
  const [level, setLevel] = useState(record.intensity);

  const words = record.detailEmotions.length == 0 ? [main.label] : record.detailEmotions;

  const startEdit = () => {
    setText(record.resultText);
    setLevel(record.intensity);
    setEditing(true);
  };

  const save = () => {
    if (text.trim() == '') { alert('표현 문장이 비어 있어요.'); return; }
    onUpdate(record.id, { resultText: text, intensity: level });
    setEditing(false);
  };

  return (
    <View style={[styles.card, { borderLeftColor: main.color }]}>
      <TouchableOpacity onPress={() => (editing ? setEditing(false) : startEdit())}>
        <View style={styles.top}>
          <Text style={styles.date}>{shortDate(record.date)}</Text>
          <Text style={[styles.main, { color: main.color }]}>{main.emoji} {main.label} · {DEGREES[record.intensity]}</Text>
        </View>
        <View style={styles.wrap}>
          {words.map((w) => (
            <Text key={w} style={[styles.tag, { backgroundColor: main.light, color: main.color }]}>{w}</Text>
          ))}
          {record.also.map((w) => (
            <Text key={w} style={[styles.tag, { backgroundColor: COLORS.inner, color: COLORS.sub }]}>+ {w}</Text>
          ))}
        </View>
        {!editing && <Text style={styles.result}>{record.resultText}</Text>}
        {!editing && record.rawText != '' && <Text style={styles.raw}>처음 표현: "{record.rawText}"</Text>}
      </TouchableOpacity>

      {/* 수정 모드 (조건부 렌더링) */}
      {editing && (
        <View>
          <TextInput style={styles.input} value={text} multiline={true} maxLength={150} onChangeText={(t) => setText(t)} />
          <View style={styles.levelRow}>
            <Text style={styles.small}>강도</Text>
            {[1, 2, 3, 4, 5].map((n) => (
              <TouchableOpacity
                key={n}
                style={[styles.levelBtn, level == n && { backgroundColor: main.color, borderColor: main.color }]}
                onPress={() => setLevel(n)}
              >
                <Text style={[styles.levelText, level == n && { color: COLORS.onPoint }]}>{n}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <View style={styles.btnRow}>
            <TouchableOpacity onPress={() => onDelete(record.id)}>
              <Text style={styles.delete}>삭제</Text>
            </TouchableOpacity>
            <View style={{ flexDirection: 'row' }}>
              <TouchableOpacity onPress={() => setEditing(false)}>
                <Text style={styles.cancel}>취소</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={save}>
                <Text style={styles.saveText}>저장</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.card, borderRadius: 16, padding: 16, marginBottom: 12, borderLeftWidth: 6 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  date: { fontSize: 13, color: COLORS.sub },
  main: { fontSize: 13, fontWeight: 'bold' },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 },
  tag: { fontSize: 12, fontWeight: 'bold', borderRadius: 10, paddingHorizontal: 8, paddingVertical: 3, marginRight: 6, marginBottom: 4, overflow: 'hidden' },
  result: { fontSize: 16, color: COLORS.text, marginTop: 6, lineHeight: 23 },
  raw: { fontSize: 12, color: COLORS.sub, marginTop: 6 },
  input: {
    borderWidth: 1, borderColor: COLORS.line, borderRadius: 12, padding: 10, fontSize: 15,
    color: COLORS.text, marginTop: 8, minHeight: 60, backgroundColor: COLORS.inner,
  },
  levelRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  small: { fontSize: 13, color: COLORS.sub, marginRight: 8 },
  levelBtn: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: COLORS.line,
    alignItems: 'center', justifyContent: 'center', marginRight: 6,
  },
  levelText: { fontSize: 13, color: COLORS.text },
  btnRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 },
  delete: { color: '#FF8E8E', fontSize: 14, padding: 4 },
  cancel: { color: COLORS.sub, fontSize: 14, padding: 8, marginRight: 6 },
  saveBtn: { backgroundColor: COLORS.point, borderRadius: 10, paddingHorizontal: 18, paddingVertical: 8 },
  saveText: { color: COLORS.onPoint, fontWeight: 'bold' },
});
