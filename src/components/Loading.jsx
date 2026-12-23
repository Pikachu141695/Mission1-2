// 조회 중에 보여 주는 화면.
export default function Loading({ message = '불러오는 중입니다.' }) {
  return (
    <div className="state" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}
