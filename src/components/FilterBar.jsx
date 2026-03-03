const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 40 }, (_, i) => CURRENT_YEAR - i);

const TYPES = [
    { value: '', label: 'All Types' },
    { value: 'movie', label: 'Movies' },
    { value: 'series', label: 'TV Series' },
    { value: 'episode', label: 'Episodes' },
];

const selectClass = `
  px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300
  outline-none cursor-pointer transition-all duration-200
  focus:ring-2 focus:ring-[#22d3ee44]
  hover:border-[#22d3ee44]
`.trim();

const selectStyle = {
    background: 'rgba(15, 23, 42, 0.8)',
    border: '1px solid rgba(255,255,255,0.08)',
};

export default function FilterBar({ filters, onChange }) {
    const handleChange = (field, value) => {
        onChange({ ...filters, [field]: value });
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
                Filter:
            </div>

            {/* Year Filter */}
            <select
                id="filter-year"
                value={filters.year}
                onChange={(e) => handleChange('year', e.target.value)}
                className={selectClass}
                style={selectStyle}
            >
                <option value="">All Years</option>
                {YEARS.map((y) => (
                    <option key={y} value={String(y)}>{y}</option>
                ))}
            </select>

            {/* Type Filter */}
            <select
                id="filter-type"
                value={filters.type}
                onChange={(e) => handleChange('type', e.target.value)}
                className={selectClass}
                style={selectStyle}
            >
                {TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                ))}
            </select>

            {/* Active filter badges */}
            {(filters.year || filters.type) && (
                <button
                    id="filter-clear"
                    onClick={() => onChange({ year: '', type: '' })}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#22d3ee] transition-all duration-150 hover:bg-[#22d3ee11]"
                    style={{ border: '1px solid rgba(34,211,238,0.2)' }}
                >
                    Clear filters
                </button>
            )}
        </div>
    );
}
