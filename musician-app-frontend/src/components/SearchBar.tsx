import React from 'react';

interface Props {
  value: string;
  onChange: (val: string) => void;
}

const SearchBar: React.FC<Props> = ({ value, onChange }) => (
  <div className="search-wrapper">
    <span className="search-icon">🔍</span>
    <input
      type="text"
      className="search-input"
      placeholder="Поиск по имени музыканта..."
      value={value}
      onChange={e => onChange(e.target.value)}
    />
    {value && (
      <button className="search-clear" onClick={() => onChange('')} aria-label="Очистить">
        ✕
      </button>
    )}
  </div>
);

export default SearchBar;
