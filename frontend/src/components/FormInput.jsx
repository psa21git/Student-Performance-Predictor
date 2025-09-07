import { useState } from "react";
import axios from "axios";
import "../styles.css";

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
    <form onSubmit={handleSubmit} className="form-grid">
      {/* Attendance */}
      <div className="form-group">
        <label htmlFor="attendance">Attendance %</label>
        <input
          id="attendance"
          type="number"
          placeholder="Enter attendance"
          onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
          required
        />
      </div>

      {/* Study Hours */}
      <div className="form-group">
        <label htmlFor="study_hours">Study Hours / Day</label>
        <input
          id="study_hours"
          type="number"
          placeholder="Enter study hours"
          onChange={(e) => setFormData({ ...formData, study_hours: e.target.value })}
          required
        />
      </div>

      {/* Past Score */}
      <div className="form-group">
        <label htmlFor="past_score">Past Score %</label>
        <input
          id="past_score"
          type="number"
          placeholder="Enter past score"
          onChange={(e) => setFormData({ ...formData, past_score: e.target.value })}
          required
        />
      </div>

      {/* Number of Subjects */}
      <div className="form-group">
        <label htmlFor="num_subjects">Number of Subjects</label>
        <input
          id="num_subjects"
          type="number"
          placeholder="Enter number of subjects"
          onChange={(e) => setFormData({ ...formData, num_subjects: e.target.value })}
          required
        />
      </div>

      {/* Group Study */}
      <div className="form-group">
        <label htmlFor="group_study">Group Study Frequency (per week)</label>
        <input
          id="group_study"
          type="number"
          placeholder="Enter frequency"
          onChange={(e) => setFormData({ ...formData, group_study: e.target.value })}
          required
        />
      </div>

      {/* Private Coaching */}
      <div className="form-group">
        <label htmlFor="private_coaching">Private Coaching / Tutoring</label>
        <select
          id="private_coaching"
          onChange={(e) => setFormData({ ...formData, private_coaching: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="1">Yes</option>
          <option value="0">No</option>
        </select>
      </div>

      {/* Sleep Hours */}
      <div className="form-group">
        <label htmlFor="sleep_hours">Sleep Hours / Day</label>
        <input
          id="sleep_hours"
          type="number"
          placeholder="Enter sleep hours"
          onChange={(e) => setFormData({ ...formData, sleep_hours: e.target.value })}
          required
        />
      </div>

      {/* Social Media */}
      <div className="form-group">
        <label htmlFor="social_media">Social Media & Gaming (hrs/day)</label>
        <input
          id="social_media"
          type="number"
          placeholder="Enter hours"
          onChange={(e) => setFormData({ ...formData, social_media: e.target.value })}
          required
        />
      </div>

      {/* Educational Screen Time */}
      <div className="form-group">
        <label htmlFor="edu_screen_time">Educational Screen Time (hrs/day)</label>
        <input
          id="edu_screen_time"
          type="number"
          placeholder="Enter hours"
          onChange={(e) => setFormData({ ...formData, edu_screen_time: e.target.value })}
          required
        />
      </div>

      {/* Extracurricular */}
      <div className="form-group">
        <label htmlFor="extracurricular">Extracurricular Activities</label>
        <select
          id="extracurricular"
          onChange={(e) => setFormData({ ...formData, extracurricular: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="1">Yes</option>
          <option value="0">No</option>
        </select>
      </div>

      {/* Internet at Home */}
      <div className="form-group">
        <label htmlFor="internet_home">Internet/Computer at Home</label>
        <select
          id="internet_home"
          onChange={(e) => setFormData({ ...formData, internet_home: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="1">Yes</option>
          <option value="0">No</option>
        </select>
      </div>

      {/* School Type */}
      <div className="form-group">
        <label htmlFor="schoolType">School Type</label>
        <select
          id="schoolType"
          onChange={(e) => setFormData({ ...formData, schoolType: e.target.value })}
          required
        >
          <option value="">Select</option>
          <option value="Private">Private</option>
          <option value="Public">Public</option>
          <option value="Residential">Residential</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="form-submit">
        <button type="submit">Predict</button>
      </div>
    </form>

  );
}