import React, { useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const GradePaper = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const submission = location.state?.submission;

  // State to hold the marks/comments being edited
  const [grades, setGrades] = useState(
    submission?.answers.map(ans => ({
      questionId: ans.questionId,
      obtainedMarks: ans.obtainedMarks || 0,
      comments: ans.comments || ""
    })) || []
  );

  if (!submission) return <div>Error: No submission loaded. Go back and select a student.</div>;

  // Handle Input Changes
  const handleGradeChange = (index, field, value) => {
    const newGrades = [...grades];
    newGrades[index][field] = value;
    setGrades(newGrades);
  };

  // Submit Final Grades
  const handleFinalize = async () => {
    try {
      await axios.put(`http://localhost:5000/api/submissions/grade/${submission._id}`, {
        gradedAnswers: grades
      });
      alert('Grading Saved Successfully!');
      navigate(-1); // Go back to the list
    } catch (err) {
      console.error(err);
      alert('Error saving grades');
    }
  };

  // Calculate Running Total
  const currentTotal = grades.reduce((acc, curr) => acc + Number(curr.obtainedMarks), 0);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <button onClick={() => navigate(-1)}>&larr; Back</button>
      
      <div style={{ marginTop: '20px', padding: '15px', background: '#eef', borderRadius: '5px' }}>
        <h2>Grading: {submission.student.name}</h2>
        <p><strong>Class:</strong> {submission.student.classEnrolled}</p>
        <h3>Current Score: {currentTotal}</h3>
      </div>

      <div style={{ marginTop: '30px' }}>
        {submission.answers.map((ans, index) => (
          <div key={index} style={{ marginBottom: '30px', border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
            {/* Question & Answer */}
            <div style={{ marginBottom: '15px' }}>
              <h4 style={{ color: '#555' }}>Q{index + 1}: {ans.questionText}</h4>
              <div style={{ background: '#f9f9f9', padding: '15px', borderLeft: '4px solid blue', fontStyle: 'italic' }}>
                <strong>Student Answer:</strong> <br/>
                {ans.answerText || <span style={{color:'red'}}>(No Answer Provided)</span>}
              </div>
            </div>

            {/* Grading Controls */}
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', background: '#fff3cd', padding: '10px' }}>
              <div>
                <label><strong>Marks Given:</strong></label>
                <input 
                  type="number" 
                  value={grades[index].obtainedMarks} 
                  onChange={(e) => handleGradeChange(index, 'obtainedMarks', Number(e.target.value))}
                  style={{ width: '60px', marginLeft: '10px', padding: '5px' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <input 
                  type="text" 
                  placeholder="Teacher Comments (Optional)"
                  value={grades[index].comments}
                  onChange={(e) => handleGradeChange(index, 'comments', e.target.value)}
                  style={{ width: '100%', padding: '5px' }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <button 
        onClick={handleFinalize}
        style={{ width: '100%', padding: '15px', background: '#28a745', color: 'white', fontSize: '18px', border: 'none', cursor: 'pointer', marginBottom: '50px' }}
      >
        Finalize & Save Result
      </button>
    </div>
  );
};

export default GradePaper;