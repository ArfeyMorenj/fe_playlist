import { useState } from 'react';
import { useRouter } from 'next/router';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
  e.preventDefault();
  setError('');

  try {
    const res = await fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message || 'Login gagal');

    // Ambil data lengkap user berdasarkan id
    const detailRes = await fetch(`https://dummyjson.com/users/${data.id}`);
    const detailUser = await detailRes.json();

    // Gabungkan token ke user detail
    detailUser.token = data.token;

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(detailUser));

    router.push('/dashboard');
  } catch (err) {
    setError(err.message);
  }
};


  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>
        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
          {error && <p style={styles.error}>{error}</p>}
          <button type="submit" style={styles.button}>Login</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background:
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: 20,
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: 'white',
    padding: 30,
    borderRadius: 12,
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    width: '100%',
    maxWidth: 400,
  },
  title: {
    marginBottom: 25,
    color: '#333',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  input: {
    padding: 12,
    marginBottom: 20,
    borderRadius: 6,
    border: '1px solid #ccc',
    fontSize: 16,
    transition: 'border-color 0.3s',
  },
  error: {
    color: 'red',
    marginBottom: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  button: {
    padding: 12,
    borderRadius: 6,
    border: 'none',
    backgroundColor: '#667eea',
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};
