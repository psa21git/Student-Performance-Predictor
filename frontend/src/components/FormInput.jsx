import { useState } from 'react';
import axios from 'axios';

function FormInput({ onResult }) {
  const [formData, setFormData] = useState({
    attendance: '',
    study_hours: '',
    past_score: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/predict', {
      attendance: Number(formData.attendance),
      study_hours: Number(formData.study_hours),
      past_score: Number(formData.past_score)
    });
    onResult(res.data);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="number" placeholder="Attendance %" onChange={e => setFormData({ ...formData, attendance: e.target.value })} required />
      <input type="number" placeholder="Study Hours" onChange={e => setFormData({ ...formData, study_hours: e.target.value })} required />
      <input type="number" placeholder="Past Score" onChange={e => setFormData({ ...formData, past_score: e.target.value })} required />
      <button type="submit">Predict</button>
    </form>
  );
}

export default FormInput;
