import { useNavigate } from 'react-router-dom';

const Result = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('userData'));
  const result = JSON.parse(localStorage.getItem('quizResult'));

  const accuracy = result?.done > 0 ? Math.round((result?.correct / result?.done) * 100) : 0;

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🏆</div>
      <h2>Hasil Kuis</h2>
      <p className="subtitle" style={{fontSize: '1.2rem'}}>Kerja bagus, {user?.username}!</p>

      <div style={{ 
        background: '#f8fafc', borderRadius: '24px', padding: '32px', 
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', 
        gap: '20px', marginBottom: '40px' 
      }}>
        <div style={{ background: 'white', padding: '20px', borderRadius: '18px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700 }}>DIKERJAKAN</p>
          <p style={{ margin: '8px 0 0', fontSize: '1.8rem', fontWeight: 800 }}>{result?.done} <span style={{fontSize: '1rem', color: '#94a3b8'}}>/ {result?.total}</span></p>
        </div>
        <div style={{ background: 'white', padding: '20px', borderRadius: '18px', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 700 }}>AKURASI</p>
          <p style={{ margin: '8px 0 0', fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)' }}>{accuracy}%</p>
        </div>
        <div style={{ background: '#ecfdf5', padding: '20px', borderRadius: '18px' }}>
          <p style={{ margin: 0, color: 'var(--success)', fontSize: '0.85rem', fontWeight: 700 }}>BENAR</p>
          <p style={{ margin: '8px 0 0', fontSize: '1.8rem', fontWeight: 800, color: 'var(--success)' }}>{result?.correct}</p>
        </div>
        <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '18px' }}>
          <p style={{ margin: 0, color: 'var(--danger)', fontSize: '0.85rem', fontWeight: 700 }}>SALAH</p>
          <p style={{ margin: '8px 0 0', fontSize: '1.8rem', fontWeight: 800, color: 'var(--danger)' }}>{result?.wrong}</p>
        </div>
      </div>

      <div style={{maxWidth: '400px', margin: '0 auto'}}>
        <button className="btn-primary" style={{ marginBottom: '16px' }} onClick={() => navigate('/quiz')}>Ulangi Kuis</button>
        <button className="btn-outline" onClick={() => { localStorage.clear(); navigate('/'); }}>Keluar</button>
      </div>
    </div>
  );
};

export default Result;