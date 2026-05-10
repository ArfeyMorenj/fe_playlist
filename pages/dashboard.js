import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);

  // Gabungkan alamat jadi satu string rapi
  function joinAddress(addr) {
    if (!addr) return '-';
    const parts = [
      addr.address || '',
      addr.city || '',
      addr.state || '',
      addr.postalCode || '',
    ].filter(part => part && part.trim() !== '');
    return parts.length > 0 ? parts.join(', ') : '-';
  }

  // Gabungkan perusahaan jadi satu string rapi
  function joinCompany(comp) {
    if (!comp) return '-';
    const name = comp.name || '';
    const title = comp.title || '';
    if (name && title) return `${name} - ${title}`;
    if (name) return name;
    if (title) return title;
    return '-';
  }

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      router.push('/login');
    } else {
      const userObj = JSON.parse(userData);
      setUser(userObj);
    }
  }, []);

  if (!user) return <p style={{ padding: 20, textAlign: 'center' }}>Loading user data...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src={user.image}
          alt={`${user.firstName} ${user.lastName}`}
          style={styles.image}
        />
        <h1 style={styles.name}>
          {user.firstName || '-'} {user.lastName || '-'}
        </h1>

        <div style={styles.infoGroup}>
          <Info label="Username" value={user.username} />
          <Info label="Email" value={user.email} />
          <Info label="Gender" value={user.gender} />
          <Info label="Umur" value={user.age} />
          <Info label="Tanggal Lahir" value={user.birthDate} />
          <Info label="Telepon" value={user.phone} />
          <Info label="Alamat" value={joinAddress(user.address)} />
          <Info label="Perusahaan" value={joinCompany(user.company)} />
          <Info label="Password" value={user.password} />
        </div>

        <button
          onClick={() => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            router.push('/login');
          }}
          style={styles.logoutButton}
        >
          Logout
        </button>

        <button
          onClick={() => router.push('/playlist')}
          style={styles.playlistButton}
        >
          Playlist
        </button>
      </div>
    </div>

  );
}

function Info({ label, value }) {
  return (
    <p style={styles.info}>
      <b>{label}:</b> {value || '-'}
    </p>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 12,
    boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
    width: '100%',
    maxWidth: 600,
    textAlign: 'center',
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: 20,
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
  },
  name: {
    marginBottom: 25,
    color: '#333',
  },
  infoGroup: {
    textAlign: 'left',
    marginBottom: 25,
  },
  info: {
    fontSize: 16,
    marginBottom: 8,
    color: '#555',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: 16,
    transition: 'background-color 0.3s',
  },
  playlistButton: {
    backgroundColor: '#000080',
    color: 'white',
    border: 'none',
    padding: '12px 25px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: 16,
    transition: 'background-color 0.3s',
  },
};
