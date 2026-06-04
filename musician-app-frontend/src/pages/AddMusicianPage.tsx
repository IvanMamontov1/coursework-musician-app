import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CreateMusicianDto } from '../types';
import { createMusician } from '../api/musicianApi';
import MusicianForm from '../components/MusicianForm';

const AddMusicianPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = async (data: CreateMusicianDto) => {
    try {
      await createMusician(data);
      navigate('/');
    } catch {
      alert('Ошибка при создании музыканта');
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: 720 }}>
      <Link to="/" className="back-link">← Назад к каталогу</Link>
      <div className="page-header">
        <h1 className="page-title">Добавить музыканта</h1>
        <p className="page-subtitle">Заполните информацию о новом исполнителе</p>
      </div>
      <div className="form-card">
        <MusicianForm onSubmit={handleSubmit} submitLabel="Добавить музыканта" />
      </div>
    </div>
  );
};

export default AddMusicianPage;
