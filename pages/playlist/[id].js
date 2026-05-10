import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { getSongsByPlaylist, savePersistedSong, getPlaceholderImage } from '../../data/demoData';

export default function PlaylistDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [allSongs, setAllSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', artist: '', description: '', source: '' });
  const [thumbnail, setThumbnail] = useState(null);
  const [submitMsg, setSubmitMsg] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    const demoSongs = getSongsByPlaylist(id);
    setAllSongs(demoSongs);
    setLoading(false);
  }, [id]);

  const filteredSongs = allSongs.filter((song) => {
    const searchLower = search.toLowerCase();
    return (
      song.title.toLowerCase().includes(searchLower) ||
      song.artist.toLowerCase().includes(searchLower)
    );
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.artist || !form.description || !form.source || !thumbnail) {
      setSubmitMsg('⚠ Semua field wajib diisi.');
      return;
    }

    const validTypes = ['image/png', 'image/jpg', 'image/jpeg'];
    if (!validTypes.includes(thumbnail.type)) {
      setSubmitMsg('⚠ File thumbnail harus PNG/JPG/JPEG.');
      return;
    }
    if (thumbnail.size > 2 * 1024 * 1024) {
      setSubmitMsg('⚠ Ukuran file maksimal 2MB.');
      return;
    }

    const newSong = {
      uuid: `local-${Date.now()}`,
      playlistId: id,
      title: form.title,
      artist: form.artist,
      description: form.description,
      source: form.source,
      thumbnail: getPlaceholderImage(),
      likes: 0,
      comments: [],
    };

    savePersistedSong(newSong);
    setAllSongs((current) => [newSong, ...current]);
    setSubmitMsg('');
    setToastMessage('✅ Lagu berhasil ditambahkan ke demo lokal!');
    setTimeout(() => setToastMessage(''), 3000);
    setShowModal(false);
    setForm({ title: '', artist: '', description: '', source: '' });
    setThumbnail(null);
  };

  return (
    <div style={{
      maxWidth: 700,
      margin: '40px auto',
      padding: 20,
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#fff',
      boxShadow: '0 0 15px rgba(0,0,0,0.1)',
      borderRadius: 10,
    }}>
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

      <h1 style={{ textAlign: 'center', color: '#1a3c34', marginBottom: 8 }}>
        🎶 Demo Lagu dalam Playlist
      </h1>
      <p style={{ textAlign: 'center', color: '#555', marginBottom: 24 }}>
        Data lagu diproses secara lokal tanpa koneksi backend.
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Cari judul atau artis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: '10px 15px',
            borderRadius: 30,
            border: '1.5px solid #808080',
            fontSize: 16,
          }}
        />
        <button
          onClick={() => setShowModal(true)}
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: 8,
            padding: '10px 20px',
            cursor: 'pointer',
            fontWeight: '600',
            marginLeft: 15,
            boxShadow: '0 4px 8px rgba(52,152,219,0.4)',
            transition: 'background-color 0.3s ease',
            fontSize: 14,
          }}
        >
          ➕ Tambah Lagu
        </button>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Memuat playlist demo...</p>
      ) : filteredSongs.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#999', fontStyle: 'italic' }}>
          Tidak ada lagu ditemukan.
        </p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {filteredSongs.map(({ uuid, title, artist, description, thumbnail }) => (
            <li
              key={uuid}
              style={{
                backgroundColor: '#f9f9f9',
                padding: '15px 20px',
                borderRadius: 10,
                marginBottom: 20,
                display: 'flex',
                alignItems: 'flex-start',
                gap: 20,
              }}
            >
              <img
                src={thumbnail || getPlaceholderImage()}
                alt={`${title} thumbnail`}
                style={{
                  width: 160,
                  height: 90,
                  objectFit: 'cover',
                  borderRadius: 10,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#1a3c34' }}>
                  {title} - <span style={{ fontWeight: 'normal', color: '#4a6a63' }}>{artist}</span>
                </h3>
                <p style={{ margin: '0 0 12px 0', color: '#567d72', fontSize: 14 }}>
                  {description || 'Tidak ada deskripsi.'}
                </p>
                <button
                  onClick={() => router.push(`/songs/${uuid}`)}
                  style={{
                    backgroundColor: '#3498db',
                    color: 'white',
                    border: 'none',
                    borderRadius: 50,
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    boxShadow: '0 4px 8px rgba(52,152,219,0.4)',
                    transition: 'background-color 0.3s ease',
                    fontSize: 14,
                  }}
                >
                  🎧 Lihat Detail
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
        }}>
          <div style={{
            backgroundColor: '#fff',
            padding: 30,
            borderRadius: 10,
            maxWidth: 500,
            width: '100%',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
          }}>
            <h2 style={{ marginBottom: 20 }}>🎵 Tambah Lagu Baru</h2>
            {submitMsg && <p style={{ color: submitMsg.startsWith('✅') ? 'green' : 'red' }}>{submitMsg}</p>}
            <form onSubmit={handleSubmit}>
              {['title', 'artist', 'description', 'source'].map((field) => (
                <div key={field} style={{ marginBottom: 15 }}>
                  <input
                    type="text"
                    name={field}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 5,
                      border: '1px solid #ccc',
                      fontSize: 14,
                    }}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <input type="file" accept="image/png,image/jpg,image/jpeg" onChange={(e) => setThumbnail(e.target.files[0])} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button type="button" onClick={() => setShowModal(false)} style={{
                  padding: '10px 20px',
                  borderRadius: 30,
                  border: 'none',
                  backgroundColor: '#ccc',
                  cursor: 'pointer',
                }}>
                  ❌ Batal
                </button>
                <button type="submit" style={{
                  padding: '10px 20px',
                  borderRadius: 30,
                  border: 'none',
                  backgroundColor: '#16a085',
                  color: 'white',
                  cursor: 'pointer',
                }}>
                  ✅ Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: 30,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#27ae60',
          color: 'white',
          padding: '12px 24px',
          borderRadius: 30,
          boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
          fontWeight: 'bold',
          zIndex: 9999,
        }}>
          {toastMessage}
        </div>
      )}
    </div>
  );
}
