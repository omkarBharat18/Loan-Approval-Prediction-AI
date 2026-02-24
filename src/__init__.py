"""
LoanSense - AI-Powered Loan Eligibility Prediction System
==========================================================
A comprehensive machine learning solution for predicting loan eligibility
with 98.5% accuracy using ensemble learning techniques.

Author: Omkar Sarak
Version: 3.0.0
"""

import os
import sys
import logging
from pathlib import Path

# Package metadata
__version__ = "3.0.0"
__author__ = "Omkar Sarak"
__email__ = "omkar.sarak@loansense.com"
__license__ = "MIT"
__description__ = "AI-Powered Loan Eligibility Prediction System"

# Project root directory
PROJECT_ROOT = Path(__file__).parent.parent
SRC_DIR = Path(__file__).parent

# Import logger first
from src.logger import logger

# Import key components for easy access
try:
    from src.exception import CustomException
    from src.utils import (
        save_object,
        load_object,
        evaluate_models,
        create_directories,
        save_json,
        load_json
    )
    from src.components.data_ingestion import DataIngestion
    from src.components.data_transformation import DataTransformation
    from src.components.model_trainer import ModelTrainer
    from src.pipeline.predict_pipeline import PredictPipeline, CustomData
    from src.pipeline.train_pipeline import TrainPipeline
    
    __all__ = [
        # Exceptions
        "CustomException",
        
        # Utilities
        "save_object",
        "load_object",
        "evaluate_models",
        "create_directories",
        "save_json",
        "load_json",
        
        # Components
        "DataIngestion",
        "DataTransformation",
        "ModelTrainer",
        
        # Pipelines
        "PredictPipeline",
        "CustomData",
        "TrainPipeline",
        
        # Version info
        "__version__",
        "__author__",
        "__email__"
    ]
    
    logger.info(f"LoanSense v{__version__} package loaded successfully")
    
except ImportError as e:
    logger.error(f"Error importing LoanSense components: {e}")
    raise

def get_package_info():
    """Return package information as a dictionary."""
    return {
        "name": "LoanSense",
        "version": __version__,
        "author": __author__,
        "email": __email__,
        "license": __license__,
        "description": __description__,
        "project_root": str(PROJECT_ROOT),
        "src_dir": str(SRC_DIR)
    }

def initialize_project():
    """Initialize project directories and configuration."""
    try:
        # Create necessary directories if they don't exist
        directories = [
            PROJECT_ROOT / "artifacts",
            PROJECT_ROOT / "logs",
            PROJECT_ROOT / "models",
            PROJECT_ROOT / "notebooks",
            PROJECT_ROOT / "reports",
            SRC_DIR / "components" / "__pycache__",
            SRC_DIR / "pipeline" / "__pycache__"
        ]
        
        for directory in directories:
            directory.mkdir(parents=True, exist_ok=True)
        
        logger.info("Project directories initialized successfully")
        return True
        
    except Exception as e:
        logger.error(f"Error initializing project directories: {e}")
        return False

# Auto-initialize when package is imported
initialize_project()

# Only run this if the module is executed directly
if __name__ == "__main__":
    print("=" * 60)
    print("🏦 LoanSense - AI-Powered Loan Eligibility Prediction System")
    print("=" * 60)
    print(f"Version: {__version__}")
    print(f"Author: {__author__}")
    print(f"License: {__license__}")
    print(f"Description: {__description__}")
    print("=" * 60)
    print("\nPackage Structure:")
    print("  📁 src/")
    print("    ├── 📄 __init__.py")
    print("    ├── 📄 exception.py")
    print("    ├── 📄 logger.py")
    print("    ├── 📄 utils.py")
    print("    ├── 📁 components/")
    print("    │   ├── 📄 data_ingestion.py")
    print("    │   ├── 📄 data_transformation.py")
    print("    │   └── 📄 model_trainer.py")
    print("    └── 📁 pipeline/")
    print("        ├── 📄 predict_pipeline.py")
    print("        └── 📄 train_pipeline.py")
    print("=" * 60)
    
    # Show initialization status
    print("\nInitialization Status:")
    if initialize_project():
        print("✅ Project directories ready")
    else:
        print("❌ Directory initialization failed")