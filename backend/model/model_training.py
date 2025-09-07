import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import OneHotEncoder
import joblib

def remove_outliers_iqr(df, columns=None):
    # If columns not specified, use all numerical columns
    if columns is None:
        columns = df.select_dtypes(include=['number']).columns

    # For each column, create a mask of True/False for outlier status
    mask = pd.DataFrame(True, index=df.index, columns=columns)
    for col in columns:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        lower = Q1 - 2.5 * IQR
        upper = Q3 + 2.5 * IQR
        mask[col] = df[col].between(lower, upper)

    # Keep only rows that are not outliers in any specified column
    # (use .all(axis=1) for all columns, .any(axis=1) if you want to keep rows if they are not outliers in any one column)
    return df[mask.all(axis=1)]

# # Load data
# df = pd.read_csv('../../dataset/student_data.csv')
dataset = pd.read_csv('../../dataset/student_marks_dataset.csv')

encoder = OneHotEncoder(sparse_output=False, handle_unknown='ignore')
encoded_data = encoder.fit_transform(dataset[['School_type']])
encoded_df = pd.DataFrame(encoded_data, columns=encoder.get_feature_names_out(['School_type']))
final_df = pd.concat([dataset, encoded_df], axis=1).drop(['School_type'], axis=1)

numerical_features = final_df.drop(columns=['Marks'])

from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
scaled_numerical_features = numerical_features.copy()
scaled_numerical_features[numerical_features.columns] = scaler.fit_transform(numerical_features[numerical_features.columns])

final_cleaned_df = remove_outliers_iqr(final_df, numerical_features.columns)

# # Features & Target
X = final_cleaned_df.drop(columns='Marks')
y = final_cleaned_df['Marks']

# Train model
model = LinearRegression()
model.fit(X, y)

# Save trained model
joblib.dump(model, 'performance_model.pkl')
