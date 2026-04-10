
export default function FilterBar({ filter, setFilter, counts }) {
  const tabs = ['all', 'pending', 'completed'];

  return (
    <div className="filter-bar" role="tablist" aria-label="Filter tasks">
      {tabs.map((tab) => (
        <button
          key={tab}
          role="tab"
          aria-selected={filter === tab}
          className={`filter-btn ${filter === tab ? 'active' : ''}`}
          onClick={() => setFilter(tab)}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
          <span className="filter-count">{counts[tab]}</span>
        </button>
      ))}
    </div>
  );
}
