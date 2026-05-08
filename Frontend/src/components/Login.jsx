import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import background from '../assets/background.jpg'

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const handleUsernameChange = (event) => {
    setUsername(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleLogin = async () => {
    try {
      const response = await axios.post(`http://localhost:8000/api/login`, { username, password });
      console.log('Login response:', response?.data?.message);
      // You can redirect the user to a different page after successful login if needed
    } catch (error) {
      console.error('An error occurred during login:', error);
      if (error.response) {
        // The request was made and the server responded with an error status code
        console.error('Server responded with error status:', error.response.status);
        console.error('Error message:', error.response.data);
        setError('An error occurred during login');
      } else if (error.request) {
        // The request was made but no response was received
        console.error('No response received from server');
        setError('No response received from server');
      } else {
        // Something else happened while setting up the request that triggered the error
        console.error('Error:', error.message);
        setError('An error occurred during login');
      }
    }
  };

  return (
    <div style={{ ...styles.container, backgroundImage: `url(${background})` }}>
      <h2 style={styles.heading}>Login</h2>
      {error && <div style={styles.error}>{error}</div>}
      <div style={styles.inputContainer}>
        <label style={styles.label}>Username:</label>
        <input type="text" value={username} onChange={handleUsernameChange} style={styles.input} />
      </div>
      <div style={styles.inputContainer}>
        <label style={styles.label}>Password:</label>
        <input type="password" value={password} onChange={handlePasswordChange} style={styles.input} />
      </div>
      <div style={styles.buttonContainer}>
        <button onClick={handleLogin} style={styles.button}><Link to={'/'} style={{ textDecoration: 'none', color: '#fff' }}>Login</Link></button>
      </div>
    </div>
  );
}

const backgroundImage = '../assets/background.jpg';

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '80vh',
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    border: '2px solid #ccc',
    borderRadius: '8px',
    padding: '30px',
    maxWidth: '400px',
    margin: 'auto',
    marginTop: '10vh',
    marginBottom: '10vh',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
  },
  heading: {
    marginBottom: '20px',
    fontSize: '24px',
    color: 'white',
  },
  inputContainer: {
    marginBottom: '20px',
    width: '100%',
  },
  label: {
    marginRight: '10px',
    color: 'white',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    width: '100%',
    boxSizing: 'border-box',
  },
  buttonContainer: {
    marginTop: '20px',
    width: '100%',
  },
  button: {
    padding: '12px 24px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    width: '100%',
  },
  error: {
    color: 'red',
    marginBottom: '10px',
  },
};

export default Login;
