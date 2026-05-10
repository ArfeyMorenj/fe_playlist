export const demoPlaylists = [
  {
    uuid: 'p1',
    playlist_name: 'Chill Hits',
    song_count: 3,
  },
  {
    uuid: 'p2',
    playlist_name: 'Pop Favorit',
    song_count: 3,
  },
  {
    uuid: 'p3',
    playlist_name: 'Classic Indonesia',
    song_count: 3,
  },
];

const placeholderImage = 'https://via.placeholder.com/160x90?text=Thumbnail';
const localStorageKey = 'demoSongs';

export const demoSongs = [
  {
    uuid: 's1',
    playlistId: 'p1',
    title: 'Easy On Me',
    artist: 'Adele',
    description: 'Lagu pelan untuk rileks setelah hari panjang.',
    source: 'https://www.youtube.com/watch?v=YQHsXMglC9A',
    thumbnail: placeholderImage,
    likes: 1823,
    comments: [
      { id: 'c1', creator: 'Rina', comment_text: 'Suara Adele sangat emosional.', createdAt: '2024-01-17' },
      { id: 'c2', creator: 'Budi', comment_text: 'Mood booster banget.', createdAt: '2024-02-04' },
    ],
  },
  {
    uuid: 's2',
    playlistId: 'p1',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    description: 'Beat elektronik yang membuat semangat.',
    source: 'https://www.youtube.com/watch?v=4NRXx6U8ABQ',
    thumbnail: placeholderImage,
    likes: 2450,
    comments: [
      { id: 'c3', creator: 'Anton', comment_text: 'Tempo lagu ini bagus untuk workout.', createdAt: '2024-03-10' },
    ],
  },
  {
    uuid: 's3',
    playlistId: 'p1',
    title: 'Yellow',
    artist: 'Coldplay',
    description: 'Lagu mellow klasik untuk playlist santai.',
    source: 'https://www.youtube.com/watch?v=yKNxeF4KMsY',
    thumbnail: placeholderImage,
    likes: 1589,
    comments: [],
  },
  {
    uuid: 's4',
    playlistId: 'p2',
    title: 'As It Was',
    artist: 'Harry Styles',
    description: 'Pop modern yang ringan dan mudah didengar.',
    source: 'https://www.youtube.com/watch?v=H5v3kku4y6Q',
    thumbnail: placeholderImage,
    likes: 1987,
    comments: [
      { id: 'c4', creator: 'Maya', comment_text: 'Liriknya catchy.', createdAt: '2024-04-01' },
    ],
  },
  {
    uuid: 's5',
    playlistId: 'p2',
    title: 'Shake It Off',
    artist: 'Taylor Swift',
    description: 'Energi positif dan ritme cepat.',
    source: 'https://www.youtube.com/watch?v=nfWlot6h_JM',
    thumbnail: placeholderImage,
    likes: 2230,
    comments: [],
  },
  {
    uuid: 's6',
    playlistId: 'p2',
    title: 'Levitating',
    artist: 'Dua Lipa',
    description: 'Suasana dance pop yang menyenangkan.',
    source: 'https://www.youtube.com/watch?v=TUVcZfQe-Kw',
    thumbnail: placeholderImage,
    likes: 1760,
    comments: [],
  },
  {
    uuid: 's7',
    playlistId: 'p3',
    title: 'Anak Sekolah',
    artist: 'Chrisye',
    description: 'Lagu klasik Indonesia yang populer.',
    source: 'https://www.youtube.com/watch?v=8VD1U43SkwY',
    thumbnail: placeholderImage,
    likes: 1400,
    comments: [],
  },
  {
    uuid: 's8',
    playlistId: 'p3',
    title: 'Kemesraan',
    artist: 'Iwan Fals',
    description: 'Ballad Indonesia yang tenang.',
    source: 'https://www.youtube.com/watch?v=oO5Z9JsnVjc',
    thumbnail: placeholderImage,
    likes: 1325,
    comments: [],
  },
  {
    uuid: 's9',
    playlistId: 'p3',
    title: 'Bento',
    artist: 'Iwan Fals',
    description: 'Lagu populer dengan pesan sosial.',
    source: 'https://www.youtube.com/watch?v=TkU6PtzYzXQ',
    thumbnail: placeholderImage,
    likes: 1075,
    comments: [],
  },
];

function readPersistedSongs() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(localStorageKey);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writePersistedSongs(songs) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(localStorageKey, JSON.stringify(songs));
  } catch {
    // ignore localStorage write failure
  }
}

export function getAllSongs() {
  const persisted = readPersistedSongs();
  const filteredPersisted = persisted.filter(
    (song) => !demoSongs.some((demo) => demo.uuid === song.uuid)
  );
  return [...demoSongs, ...filteredPersisted];
}

export function getSongsByPlaylist(playlistId) {
  return getAllSongs().filter((song) => song.playlistId === playlistId);
}

export function getSongById(songId) {
  return getAllSongs().find((song) => song.uuid === songId) || null;
}

export function savePersistedSong(song) {
  const persisted = readPersistedSongs();
  const updated = [...persisted.filter((existing) => existing.uuid !== song.uuid), song];
  writePersistedSongs(updated);
}

export function getPlaceholderImage() {
  return placeholderImage;
}
