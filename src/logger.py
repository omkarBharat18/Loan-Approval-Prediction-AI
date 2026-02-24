"""
LoanSense Logging Configuration
===============================
Configures logging for the entire application.
"""

import logging
import os
from datetime import datetime
from pathlib import Path

# Create logs directory if it doesn't exist
log_dir = Path(__file__).parent.parent / "logs"
log_dir.mkdir(parents=True, exist_ok=True)

# Create log file with timestamp
log_file = log_dir / f"{datetime.now().strftime('%Y-%m-%d')}.log"

# Configure logging
logging.basicConfig(
    format="[ %(asctime)s ] %(lineno)d %(name)s - %(levelname)s - %(message)s",
    level=logging.INFO,
    handlers=[
        logging.FileHandler(log_file),
        logging.StreamHandler()  # Also print to console
    ]
)

# Create a logger instance
logger = logging.getLogger("LoanSense")

# Export the logger
__all__ = ["logger"]