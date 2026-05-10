import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { getSongById } from '../../data/demoData';

export default function SongDetailPage() {
  const router = useRouter();
  const { song_id } = router.query;

  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!song_id) return;
    const demoSong = getSongById(song_id);
    setSong(demoSong);
    setLoading(false);
  }, [song_id]);

  if (loading) return <p style={styles.loading}>Memuat detail lagu...</p>;
  if (!song) return <p style={styles.error}>Lagu tidak ditemukan di demo lokal.</p>;

  const { title, artist, description, source, comments = [], likes = 0 } = song;

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <button
          onClick={() => router.back()}
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: '10px 16px',
            cursor: 'pointer',
            fontWeight: '600',
            marginBottom: 30,
            boxShadow: '0 4px 8px rgba(52,152,219,0.4)',
            transition: 'background-color 0.3s ease',
          }}
        >
          ⬅ Kembali
        </button>

        <h1 style={styles.title}>{title}</h1>
        <h3 style={styles.artist}>🎤 {artist}</h3>

        <div style={styles.videoWrapper}>
          <iframe
            width="100%"
            height="315"
            src={convertToEmbedURL(source)}
            title={`Video lagu ${title}`}
            frameBorder="0"
            allowFullScreen
          />
        </div>

        <p style={styles.description}>{description}</p>
        <p style={{ marginTop: 8, fontSize: 14, color: '#3498db', fontWeight: '600' }}>
          👍 {likes.toLocaleString()} likes
        </p>

        <h2 style={styles.commentHeader}>💬 Komentar Pengguna</h2>
        {comments.length > 0 ? (
          comments.map((comment, idx) => (
            <div key={comment.id ?? idx} style={styles.commentBox}>
              <p style={styles.commentText}>“{comment.comment_text}”</p>
              <p style={styles.commentMeta}>
                — <strong>{comment.creator}</strong>, {formatDate(comment.createdAt)}
              </p>
            </div>
          ))
        ) : (
          <p style={styles.noComments}>Belum ada komentar.</p>
        )}
      </div>
    </div>
  );
}

function convertToEmbedURL(url) {
  // Coba cari video ID dari berbagai kemungkinan url youtube
  let videoId = null;
  if (!url) return '';

  if (url.includes('v=')) {
    videoId = url.split('v=')[1]?.split('&')[0];
  } else {
    videoId = url.split('/').pop().split('?')[0];
  }

  return `https://www.youtube.com/embed/${videoId}`;
}

function formatDate(dateString) {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f1fff1',
    padding: '2rem',
    fontFamily: 'Poppins, sans-serif',
    color: '#1a3c34',
    display: 'flex',
    justifyContent: 'center',
  },
  content: {
    maxWidth: '720px',
    width: '100%',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  artist: {
    fontSize: '1.2rem',
    fontWeight: '500',
    color: '#388e3c',
    marginBottom: '1.5rem',
  },
  videoWrapper: {
    marginBottom: '1.5rem',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  description: {
    fontSize: '1rem',
    marginBottom: '2rem',
    lineHeight: 1.6,
  },
  commentHeader: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
    borderBottom: '2px solid #a5d6a7',
    paddingBottom: '0.5rem',
  },
  commentBox: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    marginBottom: '1rem',
  },
  commentText: {
    fontSize: '1rem',
    marginBottom: '0.5rem',
  },
  commentMeta: {
    fontSize: '0.875rem',
    color: '#666',
  },
  noComments: {
    color: '#888',
    fontStyle: 'italic',
  },
  loading: {
    padding: 20,
    textAlign: 'center',
    fontFamily: 'Poppins, sans-serif',
  },
  error: {
    padding: 20,
    textAlign: 'center',
    color: 'red',
    fontFamily: 'Poppins, sans-serif',
  },
};
