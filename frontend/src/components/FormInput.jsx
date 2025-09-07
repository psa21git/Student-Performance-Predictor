import { useState } from "react";
import axios from "axios";

export default function FormInput({ onResult }) {
  const [formData, setFormData] = useState({
    attendance: "",
    study_hours: "",
    past_score: "",
    num_subjects: "",
    group_study: "",
    private_coaching: "",
    sleep_hours: "",
    social_media: "",
    edu_screen_time: "",
    extracurricular: "",
    internet_home: "",
    schoolType: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Map frontend keys → backend expected keys
    const payload = {
      Hours_of_study_per_day: Number(formData.study_hours),
      Attendance_percentage: Number(formData.attendance),
      Past_academic_performance: Number(formData.past_score),
      Number_of_subjects_taken: Number(formData.num_subjects),
      Group_study_frequency: Number(formData.group_study),
      Private_coaching_tutoring: Number(formData.private_coaching),
      Sleep_hours_per_day: Number(formData.sleep_hours),
      Time_spent_on_social_media_gaming: Number(formData.social_media),
      Educational_screen_time: Number(formData.edu_screen_time),
      Extracurricular_activities_involvement: Number(formData.extracurricular),
      Internet_computer_availability_at_home: Number(formData.internet_home),
      School_type: formData.schoolType // send raw value, backend will one-hot encode
    };

    const res = await axios.post("http://127.0.0.1:5000/predict", payload);
    onResult(res.data);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="number"
        placeholder="Attendance %"
        onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Study Hours / Day"
        onChange={(e) => setFormData({ ...formData, study_hours: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Past Score %"
        onChange={(e) => setFormData({ ...formData, past_score: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Number of Subjects"
        onChange={(e) => setFormData({ ...formData, num_subjects: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Group Study Frequency (per week)"
        onChange={(e) => setFormData({ ...formData, group_study: e.target.value })}
        required
      />
      <select
        onChange={(e) => setFormData({ ...formData, private_coaching: e.target.value })}
        required
      >
        <option value="">Private Coaching / Tutoring</option>
        <option value="1">Yes</option>
        <option value="0">No</option>
      </select>
      <input
        type="number"
        placeholder="Sleep Hours / Day"
        onChange={(e) => setFormData({ ...formData, sleep_hours: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Time on Social Media & Gaming (hrs/day)"
        onChange={(e) => setFormData({ ...formData, social_media: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Educational Screen Time (hrs/day)"
        onChange={(e) => setFormData({ ...formData, edu_screen_time: e.target.value })}
        required
      />
      <select
        onChange={(e) => setFormData({ ...formData, extracurricular: e.target.value })}
        required
      >
        <option value="">Extracurricular Activities</option>
        <option value="1">Yes</option>
        <option value="0">No</option>
      </select>
      <select
        onChange={(e) => setFormData({ ...formData, internet_home: e.target.value })}
        required
      >
        <option value="">Internet/Computer at Home</option>
        <option value="1">Yes</option>
        <option value="0">No</option>
      </select>
      <select
        onChange={(e) => setFormData({ ...formData, schoolType: e.target.value })}
        required
      >
        <option value="">School Type</option>
        <option value="Private">Private</option>
        <option value="Public">Public</option>
        <option value="Residential">Residential</option>
      </select>
      <button type="submit">Predict</button>
    </form>
  );
}
