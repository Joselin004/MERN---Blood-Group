import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [page, setPage] = useState('login');
  const [selectedFile, setSelectedFile] = useState(null);
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [age, setAge] = useState('');
  const [dob, setDob] = useState('');
  const [password, setPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  // Validates age, DOB and password strength
  const validateLogin = () => {
    const dobYear = new Date(dob).getFullYear();
    const currentYear = new Date().getFullYear();
    const calculatedAge = currentYear - dobYear;

    if (isNaN(calculatedAge) || calculatedAge !== parseInt(age) || calculatedAge >= 30) {
      setValidationError('Age and date of birth must match, and age should be under 30.');
      return false;
    }

    const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordPattern.test(password)) {
      setValidationError('Password must be at least 8 characters long, include letters, numbers, and special characters.');
      return false;
    }

    setValidationError('');
    return true;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (validateLogin()) {
      setPage('upload'); // proceed to upload if validation passes
    }
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
    setResult('');
    setError('');
  };

  const handleDetect = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please upload a fingerprint image.');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setLoading(true);
      setError('');
      const response = await axios.post('http://localhost:5000/detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setResult(response.data.bloodGroup);
      setPage('download');
    } catch (error) {
      setError('Failed to detect blood group. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {page === 'login' && (
        <div className="page login-page">
          <h1 className="title">Blood Group Detection Login</h1>
          <p className="subtitle">Please log in to access the application</p>
          <form onSubmit={handleLogin} className="form">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Age (under 30)"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
            <input
              type="date"
              placeholder="Date of Birth"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn">Login</button>
            {validationError && <p className="error">{validationError}</p>}
          </form>
        </div>
      )}

      {page === 'upload' && (
        <div className="page upload-page">
          <h1 className="title">Upload Fingerprint Image</h1>
          <p className="subtitle">Please upload your fingerprint image for blood group detection</p>
          <form onSubmit={handleDetect} className="form">
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              required
            />
            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Detecting...' : 'Detect Blood Group'}
            </button>
            {error && <p className="error">{error}</p>}
          </form>
        </div>
      )}

      {page === 'download' && result && (
        <div className="page download-page">
          <h1 className="title">Detection Result</h1>
          <p className="result">Detected Blood Group: <span>{result}</span></p>
          <button
            className="btn"
            onClick={() => {
              const blob = new Blob([`Detected Blood Group: ${result}`], { type: 'text/plain' });
              const link = document.createElement('a');
              link.href = URL.createObjectURL(blob);
              link.download = 'blood_group_result.txt';
              link.click();
            }}
          >
            Download Result
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
