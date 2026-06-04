import React, { useEffect, useState } from 'react';
import { Genre } from '../types';
import { fetchGenres } from '../api/musicianApi';

interface Props {
  value: number | null;
  onChange: (val: number | null) => void;
}

const GenreFilter: React.FC<Props> = ({ value, onChange }) => {
  const [genres, setGenres] = useState<Genre[]>([]);

  useEffect(() => {
    fetchGenres().then(setGenres).catch(console.error);
  }, []);

  return (
    <div className="filter-pills">
      <button
        className={`pill${value === null ? ' active' : ''}`}
        onClick={() => onChange(null)}
      >
        Все жанры
      </button>
      {genres.map(g => (
        <button
          key={g.id}
          className={`pill${value === g.id ? ' active' : ''}`}
          onClick={() => onChange(g.id)}
        >
          {g.name}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;
