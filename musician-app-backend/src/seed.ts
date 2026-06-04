import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './auth/user.entity';
import { Genre } from './genres/genre.entity';
import { Instrument } from './instruments/instrument.entity';
import { Musician } from './musicians/musician.entity';
import { Album } from './albums/album.entity';
import { Event } from './events/event.entity';
import { ActivityLog } from './activity-logs/activity-log.entity';

async function seed() {
  const ds = new DataSource({
    type: 'sqlite',
    database: 'musician-app.db',
    entities: [User, Genre, Instrument, Musician, Album, Event, ActivityLog],
    synchronize: true,
  });

  await ds.initialize();
  console.log('База данных подключена');

  const userRepo = ds.getRepository(User);
  const genreRepo = ds.getRepository(Genre);
  const instrumentRepo = ds.getRepository(Instrument);
  const musicianRepo = ds.getRepository(Musician);
  const albumRepo = ds.getRepository(Album);
  const eventRepo = ds.getRepository(Event);

  // Создание администратора
  const existingAdmin = await userRepo.findOne({ where: { username: 'admin' } });
  if (!existingAdmin) {
    const admin = userRepo.create({
      username: 'admin',
      email: 'admin@musician-app.ru',
      passwordHash: await bcrypt.hash('admin123', 10),
      role: 'admin',
    });
    await userRepo.save(admin);
    console.log('Администратор создан: admin / admin123');
  }

  // Жанры
  const genreNames = [
    { name: 'Джаз', description: 'Музыкальное направление, зародившееся в конце XIX века в США' },
    { name: 'Рок', description: 'Обобщающее название ряда направлений популярной музыки' },
    { name: 'Классика', description: 'Академическая музыка, следующая канонам европейской традиции' },
    { name: 'Блюз', description: 'Жанр музыки, зародившийся среди афроамериканцев в конце XIX века' },
    { name: 'Поп', description: 'Направление современной популярной музыки' },
    { name: 'Электронная', description: 'Музыка, созданная с использованием электронных инструментов' },
    { name: 'Фолк', description: 'Музыка, основанная на народных традициях' },
    { name: 'Хип-хоп', description: 'Музыкальное направление, зародившееся в 1970-х в США' },
    { name: 'Метал', description: 'Жанр рок-музыки, характеризующийся тяжёлым звучанием' },
    { name: 'Регги', description: 'Музыкальное направление, зародившееся на Ямайке в конце 1960-х' },
  ];

  const genres: Genre[] = [];
  for (const g of genreNames) {
    let genre = await genreRepo.findOne({ where: { name: g.name } });
    if (!genre) {
      genre = genreRepo.create(g);
      genre = await genreRepo.save(genre);
    }
    genres.push(genre);
  }
  console.log(`Жанры: ${genres.length}`);

  // Инструменты
  const instrumentData = [
    { name: 'Гитара', type: 'Струнный' },
    { name: 'Фортепиано', type: 'Клавишный' },
    { name: 'Труба', type: 'Духовой' },
    { name: 'Скрипка', type: 'Струнный' },
    { name: 'Барабаны', type: 'Ударный' },
    { name: 'Бас-гитара', type: 'Струнный' },
    { name: 'Саксофон', type: 'Духовой' },
    { name: 'Виолончель', type: 'Струнный' },
    { name: 'Флейта', type: 'Духовой' },
    { name: 'Синтезатор', type: 'Клавишный' },
  ];

  const instruments: Instrument[] = [];
  for (const i of instrumentData) {
    let inst = await instrumentRepo.findOne({ where: { name: i.name } });
    if (!inst) {
      inst = instrumentRepo.create(i);
      inst = await instrumentRepo.save(inst);
    }
    instruments.push(inst);
  }
  console.log(`Инструменты: ${instruments.length}`);

  // Музыканты
  const musiciansData = [
    {
      name: 'Майлз Дэвис',
      birthDate: '1926-05-26',
      country: 'США',
      biography: 'Американский джазовый трубач, бэндлидер и композитор. Один из самых влиятельных и новаторских музыкантов XX века.',
      isActive: false,
      genreIndices: [0, 3],
      instrumentIndices: [2],
    },
    {
      name: 'Фредерик Шопен',
      birthDate: '1810-03-01',
      country: 'Польша',
      biography: 'Польский композитор и пианист-виртуоз, один из величайших представителей эпохи романтизма.',
      isActive: false,
      genreIndices: [2],
      instrumentIndices: [1],
    },
    {
      name: 'Джимми Хендрикс',
      birthDate: '1942-11-27',
      country: 'США',
      biography: 'Американский гитарист, певец и автор песен, считающийся одним из величайших гитаристов в истории рок-музыки.',
      isActive: false,
      genreIndices: [1, 3],
      instrumentIndices: [0],
    },
    {
      name: 'Людвиг ван Бетховен',
      birthDate: '1770-12-17',
      country: 'Германия',
      biography: 'Немецкий композитор и пианист, ключевая фигура в переходе от классического периода к романтическому.',
      isActive: false,
      genreIndices: [2],
      instrumentIndices: [1, 3],
    },
    {
      name: 'Боб Марли',
      birthDate: '1945-02-06',
      country: 'Ямайка',
      biography: 'Ямайский певец, гитарист и композитор, наиболее известный представитель регги в мире.',
      isActive: false,
      genreIndices: [9, 6],
      instrumentIndices: [0],
    },
    {
      name: 'Элла Фицджеральд',
      birthDate: '1917-04-25',
      country: 'США',
      biography: 'Американская джазовая певица, известная как «Первая леди песни». Обладательница 13 премий Грэмми.',
      isActive: false,
      genreIndices: [0, 4],
      instrumentIndices: [],
    },
    {
      name: 'Джон Леннон',
      birthDate: '1940-10-09',
      country: 'Великобритания',
      biography: 'Британский рок-музыкант, певец, поэт, композитор, художник, писатель. Один из основателей The Beatles.',
      isActive: false,
      genreIndices: [1, 4],
      instrumentIndices: [0, 1],
    },
    {
      name: 'Николо Паганини',
      birthDate: '1782-10-27',
      country: 'Италия',
      biography: 'Итальянский скрипач-виртуоз, гитарист и композитор, один из самых выдающихся скрипачей в истории.',
      isActive: false,
      genreIndices: [2],
      instrumentIndices: [3, 0],
    },
  ];

  for (const m of musiciansData) {
    const exists = await musicianRepo.findOne({ where: { name: m.name } });
    if (exists) continue;

    const musician = musicianRepo.create({
      name: m.name,
      birthDate: m.birthDate,
      country: m.country,
      biography: m.biography,
      isActive: m.isActive,
      genres: m.genreIndices.map((i) => genres[i]),
      instruments: m.instrumentIndices.map((i) => instruments[i]),
    });
    const saved = await musicianRepo.save(musician);

    // Альбомы для каждого музыканта
    if (m.name === 'Майлз Дэвис') {
      await albumRepo.save([
        albumRepo.create({ title: 'Kind of Blue', releaseYear: 1959, tracksCount: 5, musicianId: saved.id }),
        albumRepo.create({ title: 'Bitches Brew', releaseYear: 1970, tracksCount: 6, musicianId: saved.id }),
        albumRepo.create({ title: 'Sketches of Spain', releaseYear: 1960, tracksCount: 5, musicianId: saved.id }),
      ]);
    } else if (m.name === 'Джимми Хендрикс') {
      await albumRepo.save([
        albumRepo.create({ title: 'Are You Experienced', releaseYear: 1967, tracksCount: 11, musicianId: saved.id }),
        albumRepo.create({ title: 'Electric Ladyland', releaseYear: 1968, tracksCount: 16, musicianId: saved.id }),
      ]);
    } else if (m.name === 'Боб Марли') {
      await albumRepo.save([
        albumRepo.create({ title: 'Exodus', releaseYear: 1977, tracksCount: 10, musicianId: saved.id }),
        albumRepo.create({ title: 'Legend', releaseYear: 1984, tracksCount: 14, musicianId: saved.id }),
      ]);
    } else if (m.name === 'Джон Леннон') {
      await albumRepo.save([
        albumRepo.create({ title: 'Imagine', releaseYear: 1971, tracksCount: 10, musicianId: saved.id }),
        albumRepo.create({ title: 'Plastic Ono Band', releaseYear: 1970, tracksCount: 11, musicianId: saved.id }),
      ]);
    }

    // События
    if (m.name === 'Майлз Дэвис') {
      await eventRepo.save([
        eventRepo.create({ title: 'Newport Jazz Festival', eventDate: '1955-07-17', venue: 'Freebody Park', city: 'Ньюпорт', musicianId: saved.id }),
      ]);
    } else if (m.name === 'Боб Марли') {
      await eventRepo.save([
        eventRepo.create({ title: 'One Love Peace Concert', eventDate: '1978-04-22', venue: 'National Heroes Stadium', city: 'Кингстон', musicianId: saved.id }),
      ]);
    }
  }

  console.log('Музыканты, альбомы и события созданы');
  console.log('Seed завершён успешно!');
  await ds.destroy();
}

seed().catch((err) => {
  console.error('Ошибка seed:', err);
  process.exit(1);
});
