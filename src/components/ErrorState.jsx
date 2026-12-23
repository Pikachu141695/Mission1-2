import Button from './Button.jsx';

// 요청 실패 화면. onRetry를 넘긴 경우에만 다시 시도 버튼이 나온다.
export default function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', detail, onRetry }) {
  return (
    <div className="state" role="alert">
      <p>{message}</p>
      {detail && <p className="muted">{detail}</p>}
      {onRetry && <Button variant="secondary" onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}
