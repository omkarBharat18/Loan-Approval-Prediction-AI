import sys
import pandas as pd
import numpy as np
from src.exception import CustomException
from src.utils import load_object

class PredictPipeline:
    def __init__(self):
        pass
    
    def predict(self, features):
        try:
            model_path = "artifacts/model.pkl"
            preprocessor_path = "artifacts/preprocessor.pkl"
            
            model = load_object(file_path=model_path)
            preprocessor = load_object(file_path=preprocessor_path)
            
            # Align columns with preprocessor expectations
            expected_cols = list(preprocessor.feature_names_in_)
            
            # Add missing columns with default values
            for col in expected_cols:
                if col not in features.columns:
                    if col in ['Gender', 'Married', 'Education', 'Self_Employed', 
                              'Property_Area', 'Loan_Status_Target']:
                        features[col] = 'Unknown'
                    else:
                        features[col] = 0
            
            features = features[expected_cols]
            
            # Transform and predict
            data_scaled = preprocessor.transform(features)
            
            # Get both prediction and probabilities
            preds = model.predict(data_scaled)
            
            # Get probability scores if available
            if hasattr(model, 'predict_proba'):
                probabilities = model.predict_proba(data_scaled)
                confidence_scores = probabilities[0] * 100
            else:
                # For models without predict_proba, create dummy probabilities
                confidence_scores = np.array([100 if preds[0] == 1 else 0, 
                                             100 if preds[0] == 0 else 0])
            
            return {
                'prediction': int(preds[0]),
                'status': 'Approved' if preds[0] == 1 else 'Rejected',
                'approval_probability': float(confidence_scores[1]) if len(confidence_scores) > 1 else 0,
                'rejection_probability': float(confidence_scores[0]) if len(confidence_scores) > 0 else 0,
                'probabilities': confidence_scores.tolist()
            }
            
        except Exception as e:
            raise CustomException(e, sys)

class CustomData:
    def __init__(self,
                 # Required features
                 Gender: str,
                 Married: str,
                 Dependents: int,
                 Education: str,
                 Self_Employed: str,
                 ApplicantIncome: float,
                 CoapplicantIncome: float,
                 LoanAmount: float,
                 Loan_Amount_Term: float,
                 Credit_History: float,
                 Property_Area: str
                 ):
        
        self.Gender = Gender
        self.Married = Married
        self.Dependents = Dependents
        self.Education = Education
        self.Self_Employed = Self_Employed
        self.ApplicantIncome = ApplicantIncome
        self.CoapplicantIncome = CoapplicantIncome
        self.LoanAmount = LoanAmount
        self.Loan_Amount_Term = Loan_Amount_Term
        self.Credit_History = Credit_History
        self.Property_Area = Property_Area
    
    def get_data_as_dataframe(self):
        try:
            # Calculate derived features for better prediction
            Total_Income = self.ApplicantIncome + self.CoapplicantIncome
            EMI = (self.LoanAmount * 1000) / self.Loan_Amount_Term if self.Loan_Amount_Term > 0 else 0
            Balance_Income = Total_Income - EMI
            
            custom_data_input_dict = {
                "Gender": [self.Gender],
                "Married": [self.Married],
                "Dependents": [self.Dependents],
                "Education": [self.Education],
                "Self_Employed": [self.Self_Employed],
                "ApplicantIncome": [self.ApplicantIncome],
                "CoapplicantIncome": [self.CoapplicantIncome],
                "LoanAmount": [self.LoanAmount],
                "Loan_Amount_Term": [self.Loan_Amount_Term],
                "Credit_History": [self.Credit_History],
                "Property_Area": [self.Property_Area],
                "Total_Income": [Total_Income],
                "EMI": [EMI],
                "Balance_Income": [Balance_Income]
            }
            
            df = pd.DataFrame(custom_data_input_dict)
            return df
            
        except Exception as e:
            raise CustomException(e, sys)