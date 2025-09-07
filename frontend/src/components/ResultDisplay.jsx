import "../styles.css";

export default function ResultDisplay({ result }) {
  if (!result) {
    return (
      <div className="result-container">
        <h2 className="result-title">🎯 Prediction Result</h2>
        <p>No prediction yet. Please submit the form.</p>
      </div>
    );
  }

  // Assume `result.predicted_marks` contains the marks (0-100)
  const predictedMarks = result.predicted_marks ?? 0;

  return (
    <div className="result-container">
      <h2 className="result-title">🎯 Prediction Result</h2>

      <div className="bar-wrapper">
        <div
          className="bar-fill"
          style={{ width: `${predictedMarks}%` }}
        >
          <span className="bar-text">{predictedMarks}%</span>
        </div>
      </div>

      <p className="bar-caption">
        Your predicted marks based on the provided data.
      </p>
    </div>
  );
}
