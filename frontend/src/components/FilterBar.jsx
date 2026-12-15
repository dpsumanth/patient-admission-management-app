import { Filter, RotateCcw, Search, X } from 'lucide-react';

export default function FilterBar({ filters, options, onFilterChange, onReset }) {
  const hasActiveFilters = Boolean(
    filters.search || filters.ward || filters.department || filters.doctor || filters.status
  );

  return (
    <section className="panel filter-panel" aria-label="Search and filter patients">
      <div className="filter-header">
        <div className="filter-title">
          <Filter size={16} />
          <span>Search &amp; Filters</span>
        </div>
        {hasActiveFilters && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
            <RotateCcw size={14} />
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      <div className="filter-grid">
        <div className="search-field">
          <Search size={16} className="search-icon" aria-hidden="true" />
          <input
            type="text"
            aria-label="Search patients by name"
            placeholder="Search patient by name..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button
              type="button"
              className="clear-search-btn"
              aria-label="Clear search"
              onClick={() => onFilterChange('search', '')}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <select
          aria-label="Filter by Ward"
          value={filters.ward}
          onChange={(e) => onFilterChange('ward', e.target.value)}
        >
          <option value="">All Wards</option>
          {options.wards.map((ward) => (
            <option key={ward} value={ward}>
              {ward}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by Department"
          value={filters.department}
          onChange={(e) => onFilterChange('department', e.target.value)}
        >
          <option value="">All Departments</option>
          {options.departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by Doctor"
          value={filters.doctor}
          onChange={(e) => onFilterChange('doctor', e.target.value)}
        >
          <option value="">All Doctors</option>
          {options.doctors.map((doctor) => (
            <option key={doctor} value={doctor}>
              {doctor}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by Status"
          value={filters.status}
          onChange={(e) => onFilterChange('status', e.target.value)}
        >
          <option value="">All Statuses</option>
          <option value="Admitted">Admitted</option>
          <option value="Discharged">Discharged</option>
        </select>
      </div>
    </section>
  );
}
