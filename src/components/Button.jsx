import { Link } from 'react-router-dom';

// to가 있으면 링크, 없으면 버튼으로 그린다.
export default function Button({ to, variant = 'primary', type = 'button', ...rest }) {
  const className = `button button-${variant}`;
  if (to) return <Link to={to} className={className} {...rest} />;
  return <button type={type} className={className} {...rest} />;
}
