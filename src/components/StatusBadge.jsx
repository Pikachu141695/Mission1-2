import { STATUS_LABELS } from '../lib/noteFields.js';

// status 값에 따라 문구와 색이 달라지는 표시.
export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{STATUS_LABELS[status]}</span>;
}
