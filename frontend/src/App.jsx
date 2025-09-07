import { useState } from 'react';
import FormInput from './components/FormInput';
import ResultDisplay from './components/ResultDisplay';

function App() {
  const [result, setResult] = useState(null);

  return (
    <div>
      <h1 className="page-title">Student Performance Predictor</h1>
      <FormInput onResult={setResult} />
      <ResultDisplay result={result} />
    </div>
  );
}

export default App;