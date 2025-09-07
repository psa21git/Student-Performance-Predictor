from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

# Load trained ML model
model = joblib.load('./model/performance_model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    # Handle categorical feature School_type
    school_type = data['School_type']
    School_type_Private = 1 if school_type == "Private" else 0
    School_type_Public = 1 if school_type == "Public" else 0
    School_type_Residential = 1 if school_type == "Residential" else 0

    features = [
        data['Hours_of_study_per_day'],
        data['Attendance_percentage'],
        data['Past_academic_performance'],
        data['Number_of_subjects_taken'],
        data['Group_study_frequency'],
        data['Private_coaching_tutoring'],
        data['Sleep_hours_per_day'],
        data['Time_spent_on_social_media_gaming'],
        data['Educational_screen_time'],
        data['Extracurricular_activities_involvement'],
        data['Internet_computer_availability_at_home'],
        School_type_Private,
        School_type_Public,
        School_type_Residential
    ]

    prediction = model.predict([features])[0]
    prediction = round(float(prediction), 2)

    if(prediction < 0):
        prediction = 0.0
    elif(prediction > 100):
        prediction = 100.0

    suggestion = "Good job!" if prediction >= 75 else "Needs improvement."

    return jsonify({
        'predicted_marks': prediction,
        'suggestion': suggestion
    })


if __name__ == '__main__':
    app.run(debug=True)
