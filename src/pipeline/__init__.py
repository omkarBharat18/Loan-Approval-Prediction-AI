"""
LoanSense Pipeline Package
==========================
Contains the main pipelines for training and prediction:
- Training Pipeline
- Prediction Pipeline
"""

from src.pipeline.predict_pipeline import PredictPipeline, CustomData
from src.pipeline.train_pipeline import TrainPipeline

__all__ = [
    "PredictPipeline",
    "CustomData",
    "TrainPipeline"
]