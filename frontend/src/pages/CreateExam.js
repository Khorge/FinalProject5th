import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FaSave, FaPlus, FaTrash, FaArrowLeft } from 'react-icons/fa';

const CreateExam = () => {
  const navigate = useNavigate();
  
  // Exam Metadata
  const [examData, setExamData] = useState({
    title: '',
    instructions: 'Read questions carefully. No cheating allowed.',
    durationMinutes: 30,
    assignedToClass: '', // IMPORTANT: Must match Student's class (e.g., "OES116")
  });

  // Questions Array
  const [questions, setQuestions] = useState([
    { text: '', type: 'MCQ', marks: 5, options: [{ text: '', isCorrect: false }] }
  ]);

  const handleDetailChange = e => setExamData({ ...examData, [e.target.name]: e.target.value });

  // Question Handlers
  const addQuestion = () => {
    setQuestions([...questions, { text: '', type: 'MCQ', marks: 5, options: [{ text: '', isCorrect: false }] }]);
  };

  const handleQuestionChange = (index, field, value) => {
    const newQ = [...questions];
    newQ[index][field] = value;
    setQuestions(newQ);
  };

  const addOption = (qIndex) => {
    const newQ = [...questions];
    newQ[qIndex].options.push({ text: '', isCorrect: false });
    setQuestions(newQ);
  };

  const handleOptionChange = (qIndex, oIndex, field, value) => {
    const newQ = [...questions];
    if (field === 'isCorrect') {
        // Reset others to false for radio behavior
        newQ[qIndex].options.forEach(opt => opt.isCorrect = false);
    }
    newQ[qIndex].options[oIndex][field] = value;
    setQuestions(newQ);
  };

  const submitExam = async () => {
    try {
        const token = localStorage.getItem('token');
        const payload = { ...examData, questions };
        await axios.post('http://localhost:5000/api/exams', payload, {
            headers: { 'x-auth-token': token }
        });
        alert('Exam Created Successfully!');
        navigate('/lecturer-dashboard');
    } catch (err) {
        alert('Error creating exam');
        console.error(err);
    }
  };

  return (
    <div style={{ padding: '40px', background: '#f4f6f9', minHeight: '100vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <button onClick={() => navigate(-1)} style={{ border: 'none', background: 'transparent', cursor: 'pointer', marginBottom: '20px', color: '#666' }}><FaArrowLeft/> Back</button>
        <h2 style={{ color: '#333', borderBottom: '2px solid #f39c12', paddingBottom: '10px' }}>Create New Exam</h2>

        {/* Section 1: Details */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <input name="title" placeholder="Exam Title (e.g. Midterm Math)" onChange={handleDetailChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
            <input name="assignedToClass" placeholder="Assign Class (e.g. OES116)" onChange={handleDetailChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
            <input name="durationMinutes" type="number" placeholder="Duration (Minutes)" onChange={handleDetailChange} style={{ padding: '10px', border: '1px solid #ddd' }} />
        </div>
        <textarea name="instructions" placeholder="Instructions for students..." onChange={handleDetailChange} style={{ width: '100%', padding: '10px', border: '1px solid #ddd', marginBottom: '20px' }} rows="3"></textarea>

        {/* Section 2: Questions */}
        <h3 style={{ color: '#555' }}>Questions ({questions.length})</h3>
        {questions.map((q, qIndex) => (
            <div key={qIndex} style={{ background: '#f9f9f9', padding: '20px', marginBottom: '20px', borderRadius: '5px', border: '1px solid #eee' }}>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ fontWeight: 'bold' }}>Q{qIndex+1}.</span>
                    <input placeholder="Question Text" value={q.text} onChange={e => handleQuestionChange(qIndex, 'text', e.target.value)} style={{ flex: 1, padding: '5px' }} />
                    <input type="number" placeholder="Marks" value={q.marks} onChange={e => handleQuestionChange(qIndex, 'marks', e.target.value)} style={{ width: '60px', padding: '5px' }} />
                </div>

                {/* Options */}
                {q.options.map((opt, oIndex) => (
                    <div key={oIndex} style={{ display: 'flex', alignItems: 'center', marginLeft: '30px', marginBottom: '5px' }}>
                        <input type="radio" name={`q${qIndex}`} checked={opt.isCorrect} onChange={() => handleOptionChange(qIndex, oIndex, 'isCorrect', true)} />
                        <input placeholder={`Option ${oIndex+1}`} value={opt.text} onChange={e => handleOptionChange(qIndex, oIndex, 'text', e.target.value)} style={{ marginLeft: '10px', padding: '5px', width: '70%' }} />
                    </div>
                ))}
                <button onClick={() => addOption(qIndex)} style={{ fontSize: '12px', color: 'blue', background: 'none', border: 'none', cursor: 'pointer', marginLeft: '30px' }}>+ Add Option</button>
            </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
            <button onClick={addQuestion} style={{ background: '#28a745', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer' }}><FaPlus/> Add Question</button>
            <button onClick={submitExam} style={{ background: '#007bff', color: 'white', border: 'none', padding: '10px 30px', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}><FaSave/> Save Exam</button>
        </div>

      </div>
    </div>
  );
};

export default CreateExam;