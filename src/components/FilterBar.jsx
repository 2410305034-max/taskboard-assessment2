const options = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Done' },
]

export default function FilterBar({ value, onChange, stats }) {
  return (
    <div className="filter-bar">
      <div className="chips" role="group" aria-label="Filter tasks">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`chip ${value === option.value ? 'is-active' : ''}`}
            onClick={() => onChange(option.value)}
            aria-pressed={value === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>
      <span className="filter-summary">{stats.total} total · {stats.active} active</span>
    </div>
  )
}
