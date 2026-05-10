import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { demoPlaylists } from '../data/demoData';

export default function PlaylistPage() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setPlaylists(demoPlaylists);
    setLoading(false);
  }, []);

  if (loading) return <p style={{ padding: 20 }}>Memuat playlist demo...</p>;

  return (
    <div
      style={{
        maxWidth: 700,
        margin: '40px auto',
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        backgroundColor: '#fff',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        borderRadius: 8,
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: 16, color: '#2c3e50' }}>
        🎵 Demo Playlist
      </h1>
      <p style={{ textAlign: 'center', color: '#555', marginBottom: 30 }}>
        Aplikasi menggunakan data lokal demo tanpa koneksi backend.
      </p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {playlists.map(({ uuid, playlist_name, song_count }) => (
          <li
            key={uuid}
            onClick={() => router.push(`/playlist/${uuid}`)}
            style={{
              padding: '12px 16px',
              marginBottom: 10,
              borderRadius: 6,
              backgroundColor: '#f1f1f1',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#e0e0e0')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#f1f1f1')}
          >
            <span style={{ fontWeight: '600', color: '#34495e' }}>{playlist_name}</span>
            <span style={{ fontSize: 14, color: '#7f8c8d' }}>
              {song_count} lagu
            </span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => router.push('/dashboard')}
        style={{
          marginTop: 40,
          width: '100%',
          padding: '14px 0',
          fontSize: 18,
          fontWeight: '600',
          backgroundColor: '#3498db',
          color: 'white',
          border: 'none',
          borderRadius: 10,
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#2980b9')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#3498db')}
      >
        ⬅️ Kembali ke Dashboard
      </button>
    </div>
  );
}
