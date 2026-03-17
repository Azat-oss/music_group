import React from 'react';

// Данные о группе (хардкод)
const bandData = {
  name: "Queen",
  formedYear: 1970,
  origin: "Лондон, Великобритания",
  genre: "Рок / Глэм-рок / Опера-рок",
  description: "Одна из самых успешных и влиятельных рок-групп в истории музыки, известная своим разнообразным стилем, многослойными аранжировками и харизматичными выступлениями.",
  members: [
    {
      id: 1,
      name: "Фредди Меркьюри",
      role: "Вокал, фортепиано",
      info: "Легендарный фронтмен с уникальным вокальным диапазоном."
    },
    {
      id: 2,
      name: "Брайан Мэй",
      role: "Гитара, вокал",
      info: "Создал свою собственную гитару 'Red Special' и имеет степень доктора астрофизики."
    },
    {
      id: 3,
      name: "Роджер Тейлор",
      role: "Ударные, вокал",
      info: "Известен своим мощным стилем игры и высоким вокалом."
    },
    {
      id: 4,
      name: "Джон Дикон",
      role: "Бас-гитара",
      info: "Автор хита 'Another One Bites the Dust', ушел из музыки в 1997 году."
    }
  ],
  albums: [
    {
      id: 1,
      title: "A Night at the Opera",
      year: 1975,
            cover: "https://placehold.co/400x400/1a1a1a/f4c430?text=A+Night+at+the+Opera&font=playfair-display",
      hits: ["Bohemian Rhapsody", "Love of My Life"]
    },
    {
      id: 2,
      title: "News of the World",
      year: 1977,
      cover: "https://placehold.co/400x400/1a1a1a/f4c430?text=News+of+the+World&font=playfair-display",
      hits: ["We Will Rock You", "We Are the Champions"]
    },
    {
      id: 3,
      title: "The Game",
      year: 1980,
      cover: "https://placehold.co/400x400/1a1a1a/f4c430?text=The+Game&font=playfair-display",
      hits: ["Another One Bites the Dust", "Crazy Little Thing Called Love"]
    },
    {
      id: 4,
      title: "Innuendo",
      year: 1991,
      cover: "https://placehold.co/400x400/1a1a1a/f4c430?text=Innuendo&font=playfair-display",
      hits: ["Innuendo", "The Show Must Go On"]
    }
  ]
};

// Функциональный компонент для карточки участника
function MemberCard({ member }) {
  return (
    <div style={styles.memberCard}>
      <h3 style={styles.memberName}>{member.name}</h3>
      <div style={styles.memberRole}>{member.role}</div>
      <p style={styles.memberInfo}>{member.info}</p>
    </div>
  );
}

// Функциональный компонент для карточки альбома
function AlbumCard({ album }) {
  return (
    <div style={styles.albumCard}>
      <img src={album.cover} alt={`Обложка альбома ${album.title}`} style={styles.albumCover} />
      <div style={styles.albumInfo}>
        <h3 style={styles.albumTitle}>{album.title}</h3>
        <div style={styles.albumYear}>{album.year}</div>
        <ul style={styles.hitsList}>
          {album.hits.map((hit, index) => (
            <li key={index}>{hit}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Основной функциональный компонент приложения
function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.bandName}>{bandData.name}</h1>
        <p style={styles.bandMeta}>{bandData.origin} • Основана в {bandData.formedYear}</p>
      </header>

      <main style={styles.main}>
        {/* Секция описания */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>О группе</h2>
          <p style={styles.descriptionText}>{bandData.description}</p>
          <div style={styles.genreTag}>Жанр: {bandData.genre}</div>
        </section>

        {/* Секция участников */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Участники группы</h2>
          <div style={styles.membersGrid}>
            {bandData.members.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </section>

        {/* Секция альбомов */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Избранные альбомы</h2>
          <div style={styles.albumsGrid}>
            {bandData.albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <p>Приложение создано с использованием React и JSX</p>
      </footer>
    </div>
  );
}

// Стили (inline для простоты запуска)
const styles = {
  container: {
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    backgroundColor: '#121212',
    color: '#e0e0e0',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    backgroundColor: '#000',
    padding: '40px 20px',
    textAlign: 'center',
    borderBottom: '4px solid #f4c430', // Золотой цвет Queen
  },
  bandName: {
    fontSize: '3.5rem',
    margin: '0',
    color: '#f4c430',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  bandMeta: {
    fontSize: '1.2rem',
    color: '#aaa',
    marginTop: '10px',
  },
  main: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '40px 20px',
    flex: 1,
    width: '100%',
    boxSizing: 'border-box',
  },
  section: {
    marginBottom: '60px',
  },
  sectionTitle: {
    fontSize: '2rem',
    borderBottom: '1px solid #333',
    paddingBottom: '10px',
    marginBottom: '30px',
    color: '#fff',
  },
  descriptionText: {
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#ccc',
    maxWidth: '800px',
  },
  genreTag: {
    display: 'inline-block',
    marginTop: '15px',
    padding: '5px 15px',
    backgroundColor: '#333',
    borderRadius: '20px',
    fontSize: '0.9rem',
    color: '#f4c430',
  },
  membersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
  },
  memberCard: {
    backgroundColor: '#1e1e1e',
    padding: '25px',
    borderRadius: '8px',
    borderLeft: '3px solid #f4c430',
    transition: 'transform 0.2s',
  },
  memberName: {
    margin: '0 0 5px 0',
    fontSize: '1.3rem',
    color: '#fff',
  },
  memberRole: {
    fontSize: '0.9rem',
    color: '#f4c430',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  memberInfo: {
    fontSize: '0.95rem',
    color: '#aaa',
    margin: 0,
    lineHeight: '1.4',
  },
  albumsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
  },
  albumCard: {
    backgroundColor: '#1e1e1e',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
  },
  albumCover: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    display: 'block',
  },
  albumInfo: {
    padding: '20px',
  },
  albumTitle: {
    margin: '0 0 5px 0',
    fontSize: '1.2rem',
    color: '#fff',
  },
  albumYear: {
    fontSize: '0.9rem',
    color: '#888',
    marginBottom: '10px',
  },
  hitsList: {
    margin: 0,
    padding: '0 0 0 20px',
    fontSize: '0.9rem',
    color: '#ccc',
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#000',
    color: '#555',
    fontSize: '0.9rem',
    borderTop: '1px solid #333',
  },
};

export default App;