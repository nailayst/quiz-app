// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

function App() {
  return (
    <Router>
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem' }}>
        <Routes>
          {/* Halaman utama adalah Login */}
          <Route path="/" element={<Login />} />
          
          {/* Halaman kuis */}
          <Route path="/quiz" element={<Quiz />} />
          
          {/* Halaman hasil kuis */}
          <Route path="/result" element={<Result />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;