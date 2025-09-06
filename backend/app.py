from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load trained ML model
model = joblib.load('./model/performance_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json
    features = [
        data['attendance'],
        data['study_hours'],
        data['past_score']
    ]

    prediction = model.predict([features])[0]
    prediction = round(float(prediction), 2)

    suggestion = "Good job!" if prediction >= 75 else "Needs improvement."

    return jsonify({
        'predicted_marks': prediction,
        'suggestion': suggestion
    })

if __name__ == '__main__':
    app.run(debug=True)
