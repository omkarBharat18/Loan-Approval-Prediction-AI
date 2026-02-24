import sys
from dataclasses import dataclass

import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score
from sklearn.model_selection import GridSearchCV

from src.exception import CustomException
from src.logger import logging
from src.utils import save_object


@dataclass
class ModelTrainerConfig:
    trained_model_file_path = "artifacts/model.pkl"


class ModelTrainer:
    def initiate_model_trainer(self, train_array, test_array):
        try:
            logging.info("Splitting training and test input data")

            X_train, y_train = train_array[:, :-1], train_array[:, -1]
            X_test, y_test = test_array[:, :-1], test_array[:, -1]

            logging.info("Initializing Logistic Regression model")

            model = LogisticRegression(max_iter=1000, random_state=42)

            # 🔥 Hyperparameters
            params = {
                "penalty": ["l1", "l2"],
                "C": [0.01, 0.1, 1, 10, 100],
                "solver": ["liblinear"]
            }

            logging.info("Applying GridSearchCV for hyperparameter tuning")

            grid_search = GridSearchCV(
                estimator=model,
                param_grid=params,
                cv=5,
                scoring="accuracy",
                n_jobs=-1
            )

            grid_search.fit(X_train, y_train)

            best_model = grid_search.best_estimator_

            logging.info(f"Best Parameters: {grid_search.best_params_}")

            y_pred = best_model.predict(X_test)
            acc = accuracy_score(y_test, y_pred)

            logging.info(f"Logistic Regression accuracy: {acc}")

            save_object(
                file_path=ModelTrainerConfig.trained_model_file_path,
                obj=best_model
            )

            return acc

        except Exception as e:
            raise CustomException(e, sys)
