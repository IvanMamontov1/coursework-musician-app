import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Musician, CreateMusicianDto } from '../types';
import { fetchMusicianById, updateMusician } from '../api/musicianApi';
import MusicianForm from '../components/MusicianForm';

const EditMusicianPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [musician, setMusician] = useState<Musician | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetchMusicianById(Number(id))
      .then(setMusician)
      .catch(() => alert('Музыкант не найден'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data: CreateMusicianDto) => {
    try {
      await updateMusician(Number(id), data);
      navigate(`/musician/${id}`);
    } catch {
      alert('Ошибка при обновлении музыканта');
    }
  };

  if (loading) {
    return (
      <div className="loading-center">
        <div className="spinner-custom" />
        <span style={{ fontSize: '.9rem' }}>Загрузка...</span>
      </div>
    );
  }

  if (!musician) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <div className="empty-state-icon">❓</div>
          <h4>Музыкант не найден</h4>
          <p>Запись могла быть удалена</p>
          <Link to="/" className="btn-outline-custom" style={{ marginTop: '1rem' }}>
            ← Вернуться к каталогу
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: 720 }}>
      <Link to={`/musician/${id}`} className="back-link">← Назад к карточке</Link>
      <div className="page-header">
        <h1 className="page-title">Редактирование</h1>
        <p className="page-subtitle">{musician.name}</p>
      </div>
      <div className="form-card">
        <MusicianForm
          initial={musician}
          onSubmit={handleSubmit}
          submitLabel="Сохранить изменения"
        />
      </div>
    </div>
  );
};

export default EditMusicianPage;
