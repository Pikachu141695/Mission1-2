// 선택된 값은 부모가 state로 갖고, 여기서는 클릭한 값을 onChange로 알려 주기만 한다.
export default function FilterBar({ label, options, value, onChange }) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
