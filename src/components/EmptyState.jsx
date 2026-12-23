// 데이터가 없을 때의 화면. children으로 버튼 같은 다음 행동을 넣는다.
export default function EmptyState({ message = '표시할 데이터가 없습니다.', children }) {
  return (
    <div className="state">
      <p>{message}</p>
      {children}
    </div>
  );
}
