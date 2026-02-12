import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://opentdb.com/api.php?amount=5&type=multiple')
      .then(res => res.json())
      .then(data => {
        const formatted = data.results.map(q => ({
          ...q,
          answers: [...q.incorrect_answers, q.correct_answer].sort(() => Math.random() - 0.5)
        }));
        setQuestions(formatted);
        setLoading(false);
      });
  }, []);

  const handleFinish = useCallback(() => {
    let correctCount = 0;
    const answeredCount = Object.keys(userAnswers).length;

    questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correct_answer) correctCount++;
    });

    const finalData = {
      total: questions.length,
      correct: correctCount,
      wrong: answeredCount - correctCount,
      done: answeredCount
    };
    
    localStorage.setItem('quizResult', JSON.stringify(finalData));
    navigate('/result');
  }, [questions, userAnswers, navigate]);

  useEffect(() => {
    if (loading) return;
    if (timeLeft === 0) return handleFinish();
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, loading, handleFinish]);

  const onAnswer = (ans) => {
    setUserAnswers(prev => ({ ...prev, [currentIdx]: ans }));
    setTimeout(() => {
      if (currentIdx + 1 < questions.length) setCurrentIdx(prev => prev + 1);
    }, 400);
  };

  if (loading) return <div className="card" style={{textAlign: 'center'}}><h2>Memuat Soal...</h2></div>;

  const currentQuestion = questions[currentIdx];
  const isSelected = (ans) => userAnswers[currentIdx] === ans;

  return (
    <div className="card">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <span style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          SOAL {currentIdx + 1} DARI {questions.length}
        </span>
        <div style={{ 
          padding: '8px 16px', borderRadius: '12px', 
          background: timeLeft < 10 ? '#fee2e2' : '#f5f3ff',
          color: timeLeft < 10 ? 'var(--danger)' : 'var(--primary)',
          fontWeight: 'bold'
        }}>
          ⏱ {timeLeft}s
        </div>
      </div>

      <h3 dangerouslySetInnerHTML={{ __html: currentQuestion.question }} />

      <div className="options" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '2.5rem' }}>
        {currentQuestion.answers.map((ans, i) => (
          <button 
            key={i} 
            className={`option-btn ${isSelected(ans) ? 'selected' : ''}`}
            onClick={() => onAnswer(ans)}
            dangerouslySetInnerHTML={{ __html: ans }}
          />
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '40px' }}>
        <button 
          className="btn-secondary"
          onClick={() => setCurrentIdx(prev => prev - 1)}
          disabled={currentIdx === 0}
          style={{ visibility: currentIdx === 0 ? 'hidden' : 'visible' }}
        >
          Sebelumnya
        </button>

        {currentIdx + 1 === questions.length ? (
          <button className="btn-primary" onClick={handleFinish}>Selesai</button>
        ) : (
          <button className="btn-secondary" onClick={() => setCurrentIdx(prev => prev + 1)}>Selanjutnya</button>
        )}
      </div>
    </div>
  );
};

export default Quiz;