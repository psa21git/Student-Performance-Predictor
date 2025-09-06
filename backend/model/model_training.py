import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# Load data
df = pd.read_csv('../../dataset/student_data.csv')

# Features & Target
X = df[['attendance_percentage', 'study_hours', 'past_score']]
y = df['marks']

# Train model
model = LinearRegression()
model.fit(X, y)

# Save trained model
joblib.dump(model, 'performance_model.pkl')
