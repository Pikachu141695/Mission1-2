// 데이터베이스에 저장하는 값과 화면에 보여 줄 문구.
export const STATUS_LABELS = { learning: '학습 중', done: '이해 완료' };

export const EMPTY_NOTE = { mission: '', title: '', content: '', status: 'learning' };

// 필수 입력칸과 최대 글자 수.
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

// 로그인한 사용자가 쓴 노트인지 확인한다. 주인이 없는 예전 노트는 누구의 것도 아니다.
export function isOwner(note, user) {
  return Boolean(user) && note.user_id === user.id;
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('ko-KR');
}
