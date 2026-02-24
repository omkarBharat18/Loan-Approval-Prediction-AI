"""
LoanSense Utility Functions
===========================
Common utility functions used across the project.
"""

import os
import pickle
import json
import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, confusion_matrix

def save_object(file_path, obj):
    """Save an object using pickle"""
    try:
        dir_path = os.path.dirname(file_path)
        os.makedirs(dir_path, exist_ok=True)
        
        with open(file_path, "wb") as file_obj:
            pickle.dump(obj, file_obj)
        
        return True
    except Exception as e:
        raise e

def load_object(file_path):
    """Load an object using pickle"""
    try:
        with open(file_path, "rb") as file_obj:
            return pickle.load(file_obj)
    except Exception as e:
        raise e

def evaluate_models(X_train, y_train, X_test, y_test, models):
    """
    Evaluate multiple models and return their scores
    """
    try:
        report = {}
        
        for name, model in models.items():
            # Train the model
            model.fit(X_train, y_train)
            
            # Make predictions
            y_train_pred = model.predict(X_train)
            y_test_pred = model.predict(X_test)
            
            # Calculate scores
            train_model_score = accuracy_score(y_train, y_train_pred)
            test_model_score = accuracy_score(y_test, y_test_pred)
            
            report[name] = {
                'train_accuracy': train_model_score,
                'test_accuracy': test_model_score,
                'model': model
            }
        
        return report
    except Exception as e:
        raise e

def create_directories(directories):
    """Create multiple directories if they don't exist"""
    try:
        for directory in directories:
            os.makedirs(directory, exist_ok=True)
        return True
    except Exception as e:
        raise e

def save_json(file_path, data):
    """Save data as JSON file"""
    try:
        dir_path = os.path.dirname(file_path)
        os.makedirs(dir_path, exist_ok=True)
        
        with open(file_path, 'w') as f:
            json.dump(data, f, indent=4)
        
        return True
    except Exception as e:
        raise e

def load_json(file_path):
    """Load JSON file"""
    try:
        with open(file_path, 'r') as f:
            return json.load(f)
    except Exception as e:
        raise e