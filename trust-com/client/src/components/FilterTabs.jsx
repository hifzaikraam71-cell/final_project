const FilterTabs = ({ tabs, active, onChange }) => (
  <div className="flex flex-wrap gap-2">
    {tabs.map((tab) => (
      <button
        key={tab.value}
        type="button"
        onClick={() => onChange(tab.value)}
        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
          active === tab.value
            ? 'bg-blue-600 text-white shadow-sm'
            : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default FilterTabs;





