function ResultDisplay({ result }) {
  if (!result) return null;
  return (
    <div>
      <h3>Predicted Marks: {result.predicted_marks}</h3>
      <p>Suggestion: {result.suggestion}</p>
    </div>
  );
}

export default ResultDisplay;
