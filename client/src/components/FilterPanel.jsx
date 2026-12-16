const RESOURCE_TYPES = [
  "Projector",
  "Computer Lab",
  "Seminar Hall",
  "Conference Room",
  "Lab Equipment",
  "Sports Facility",
  "Study Room",
  "Event Equipment",
];

const FilterPanel = ({ filters, onChange }) => {
  const handleChange = (field, value) => {
    onChange({ ...filters, [field]: value });
  };

  return (
    <div className="filter-panel">
      <select value={filters.type} onChange={(e) => handleChange("type", e.target.value)}>
        <option value="">All Types</option>
        {RESOURCE_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Filter by location"
        value={filters.location}
        onChange={(e) => handleChange("location", e.target.value)}
      />

      <select value={filters.status} onChange={(e) => handleChange("status", e.target.value)}>
        <option value="">All Statuses</option>
        <option value="available">Available</option>
        <option value="under_maintenance">Under Maintenance</option>
      </select>
    </div>
  );
};

export default FilterPanel;
