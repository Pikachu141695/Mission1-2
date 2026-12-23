// 저장, 수정, 삭제에 성공했을 때 보여 주는 안내. 문구가 없으면 아무것도 그리지 않는다.
export default function Notice({ message }) {
  if (!message) return null;
  return <p className="notice" role="status">{message}</p>;
}
