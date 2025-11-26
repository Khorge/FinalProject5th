import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const TakeExam = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // State
  const [exam, setExam] = useState(null);
  const [answers, setAnswers] = useState({}); // { questionId: "student answer" }
  const [step, setStep] = useState('instructions'); // 'instructions' | 'exam' | 'submitted'
  const [timeLeft, setTimeLeft] = useState(0);
  const [hasAgreed, setHasAgreed] = useState(false);

  // 1. Fetch Exam Data
  useEffect(() => {
    const fetchExam = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/exams/${id}`);
        setExam(res.data);
        setTimeLeft(res.data.durationMinutes * 60); // Convert mins to seconds
      } catch (err) {
        console.error(err);
        alert('Error loading exam');
      }
    };
    fetchExam();
  }, [id]);

  // 2. Timer Logic
  useEffect(() => {
    if (step === 'exam' && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && step === 'exam') {
      handleSubmit(); // Auto-submit when time runs out
    }
  }, [step, timeLeft]);

  // 3. Handle Answer Changes
  const handleAnswerChange = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  // 4. Submit Exam
  const handleSubmit = async () => {
    try {
      // Format answers for backend
      const formattedAnswers = exam.questions.map(q => ({
        questionId: q._id,
        questionText: q.text,
        answerText: answers[q._id] || "" // Send empty string if not answered
      }));

      await axios.post('http://localhost:5000/api/submissions', {
        examId: id,
        answers: formattedAnswers
      });

      setStep('submitted');
    } catch (err) {
      console.error(err);
      alert('Error submitting exam. Please try again.');
    }
  };

  // --- Utility: Format Time ---
  const formatTime = (seconds) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  if (!exam) return <div>Loading Exam...</div>;

  // VIEW 1: INSTRUCTIONS
  if (step === 'instructions') {
    return (
      <div style={{ maxWidth: '600px', margin: '50px auto', padding: '20px', border: '1px solid #ccc' }}>
        <h1>{exam.title}</h1>
        <h3>Instructions (Read Carefully)</h3>
        <p style={{ whiteSpace: 'pre-line' }}>{exam.instructions}</p>
        <p><strong>Duration:</strong> {exam.durationMinutes} Minutes</p>
        
        <div style={{ marginTop: '20px', padding: '10px', background: '#f9f9f9' }}>
          <label>
            <input type="checkbox" onChange={(e) => setHasAgreed(e.target.checked)} />
            I have read the instructions and agree to the rules.
          </label>
        </div>

        <button 
          disabled={!hasAgreed}
          onClick={() => setStep('exam')}
          style={{ marginTop: '20px', padding: '10px 20px', background: hasAgreed ? 'blue' : 'grey', color: 'white', border: 'none' }}
        >
          Start Exam
        </button>
      </div>
    );
  }

  // VIEW 2: SUBMITTED
  if (step === 'submitted') {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1 style={{ color: 'green' }}>Exam Submitted Successfully!</h1>
        <p>You may now close this window or return to dashboard.</p>
        <button onClick={() => navigate('/student-dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  // VIEW 3: EXAM INTERFACE
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Left: Questions */}
      <div style={{ flex: 3, padding: '40px', overflowY: 'scroll' }}>
        <h2>{exam.title}</h2>
        {exam.questions.map((q, index) => (
          <div key={q._id} style={{ marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
            <h4>Q{index + 1}: {q.text} <span style={{ fontSize: '12px', color: 'grey' }}>({q.marks} Marks)</span></h4>
            
            {/* MCQ Input */}
            {q.type === 'MCQ' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {q.options.map(opt => (
                  <label key={opt._id} style={{ cursor: 'pointer' }}>
                    <input 
                      type="radio" 
                      name={q._id} 
                      value={opt.text} 
                      checked={answers[q._id] === opt.text}
                      onChange={(e) => handleAnswerChange(q._id, e.target.value)} 
                    />
                    <span style={{ marginLeft: '10px' }}>{opt.text}</span>
                  </label>
                ))}
              </div>
            ) : (
              // Descriptive Input
              <textarea 
                rows="4" 
                style={{ width: '100%', padding: '10px' }} 
                placeholder="Type your answer here..."
                value={answers[q._id] || ''}
                onChange={(e) => handleAnswerChange(q._id, e.target.value)}
              />
            )}
          </div>
        ))}
        
        <button 
          onClick={handleSubmit} 
          style={{ padding: '15px 30px', background: 'red', color: 'white', border: 'none', fontSize: '16px', cursor: 'pointer' }}
        >
          Submit Exam
        </button>
      </div>

      {/* Right: Sticky Timer */}
      <div style={{ flex: 1, background: '#f8f9fa', padding: '20px', borderLeft: '1px solid #ddd' }}>
        <div style={{ position: 'sticky', top: '20px', textAlign: 'center' }}>
          <h3>Time Remaining</h3>
          <div style={{ fontSize: '40px', fontWeight: 'bold', color: timeLeft < 60 ? 'red' : 'black' }}>
            {formatTime(timeLeft)}
          </div>
          <hr />
          <p><strong>Total Questions:</strong> {exam.questions.length}</p>
          <p><strong>Answered:</strong> {Object.keys(answers).length}</p>
        </div>
      </div>
    </div>
  );
};

export default TakeExam;