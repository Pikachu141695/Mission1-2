export const STATUS_LABELS = { learning: '학습 중', done: '이해 완료' };

export const EMPTY_NOTE = { mission: '', title: '', content: '', status: 'learning' };

const REQUIRED = [
  { name: 'mission', label: '미션 번호를', max: 20 },
  { name: 'title', label: '제목을', max: 80 },
  { name: 'content', label: '배운 내용을', max: 5000 },
];

// 필드 이름별 에러 메시지를 돌려준다. 빈 객체면 통과.
export function validateNote(values) {
  const errors = {};
  for (const { name, label, max } of REQUIRED) {
    const length = values[name].trim().length;
    if (length === 0) errors[name] = `${label} 입력해 주세요.`;
    else if (length > max) errors[name] = `${label} ${max}자 이내로 줄여 주세요.`;
  }
  return errors;
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ko-KR');
}
