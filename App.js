import { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import Header from './components/Header';
import StarField from './components/StarField';
import ExpressFlow from './components/ExpressFlow';
import RecordList from './components/RecordList';
import { COLORS, toDateStr } from './components/data';

// 오늘로부터 n일 전 날짜 (시연용 예시 데이터)
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return toDateStr(d);
};

// 시연용 예시 기록 (DB 없이 useState로만 관리 → 앱을 다시 켜면 이 상태로 돌아옴)
const SAMPLE = [
  {
    id: 1, date: daysAgo(3), rawText: '그냥 힘들어',
    mainEmotion: 'fear', detailEmotions: ['막막함', '초조함'], cause: 'work', intensity: 3, also: ['속상함'],
    resultText: '해야 할 일이 많아서 꽤 막막하고 초조해. 동시에 속상함도 함께 느껴져.',
  },
  {
    id: 2, date: daysAgo(1), rawText: '오늘 너무 짜증 나',
    mainEmotion: 'anger', detailEmotions: ['실망', '서운함'], cause: 'expect', intensity: 4, also: [],
    resultText: '기대했던 일이 이루어지지 않아 많이 실망스럽고 서운해.',
  },
];

export default function App() {
  const [records, setRecords] = useState(SAMPLE); // 기록 목록 (10강 CRUD 데이터)
  const [tab, setTab] = useState('express');      // 'express' | 'records'
  const [toast, setToast] = useState('');         // 잠깐 보이는 알림

  // 알림 문구는 2초 뒤 자동으로 사라짐 (07강 useEffect + 클린업)
  useEffect(() => {
    if (toast == '') return;
    const timer = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(timer);
  }, [toast]);

  // Create : 표현 결과를 기록에 추가
  const onAdd = (data) => {
    const id = records.length == 0 ? 1 : Math.max(...records.map((r) => r.id)) + 1;
    setRecords([...records, { id, date: toDateStr(new Date()), ...data }]);
    setToast('기록에 추가했어요');
    setTab('records');
  };

  // Update : 문장 · 강도 수정
  const onUpdate = (id, changes) => {
    setRecords(records.map((r) => (r.id == id ? { ...r, ...changes } : r)));
    setToast('기록을 수정했어요');
  };

  // Delete
  const onDelete = (id) => {
    setRecords(records.filter((r) => r.id != id));
    setToast('기록을 삭제했어요');
  };

  return (
    <View style={styles.container}>
      <StarField />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.inner}>
          <Header tab={tab} onChange={setTab} count={records.length} />
          {tab == 'express' && <ExpressFlow onSave={onAdd} />}
          {tab == 'records' && (
            <RecordList records={records} onUpdate={onUpdate} onDelete={onDelete} onStart={() => setTab('express')} />
          )}
        </View>
      </ScrollView>

      {toast != '' && (
        <View style={styles.toast}>
          <Text style={{ color: COLORS.onPoint, fontWeight: 'bold' }}>{toast}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { paddingHorizontal: 16, paddingBottom: 40 },
  inner: { width: '100%', maxWidth: 560, alignSelf: 'center' },
  toast: {
    position: 'absolute', bottom: 40, alignSelf: 'center',
    backgroundColor: COLORS.point, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20,
  },
});
