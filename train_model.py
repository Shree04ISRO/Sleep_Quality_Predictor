"""
Sleep Quality Predictor - Model Training Pipeline (Windows Compatible)
A professional machine learning system for predicting sleep quality
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score
import matplotlib.pyplot as plt
import seaborn as sns
import joblib
import warnings
import os
warnings.filterwarnings('ignore')

# Set style for visualizations
plt.style.use('seaborn-v0_8-darkgrid')
sns.set_palette("husl")

class SleepQualityPredictor:
    """
    Professional Sleep Quality Prediction System
    Implements multiple ML algorithms with comprehensive evaluation
    """
    
    def __init__(self):
        self.models = {}
        self.best_model = None
        self.scaler = StandardScaler()
        self.feature_names = None
        self.label_encoder = LabelEncoder()
        
    def create_synthetic_dataset(self, n_samples=1000):
        """
        Creates a realistic synthetic dataset for sleep quality prediction
        """
        np.random.seed(42)
        
        data = {
            'sleep_duration': np.random.normal(7, 1.5, n_samples).clip(3, 12),
            'bedtime_hour': np.random.normal(23, 1.5, n_samples).clip(20, 26) % 24,
            'wakeup_hour': np.random.normal(7, 1.5, n_samples).clip(4, 11),
            'caffeine_intake': np.random.choice([0, 1, 2, 3], n_samples, p=[0.2, 0.3, 0.3, 0.2]),
            'exercise_duration': np.random.gamma(2, 15, n_samples).clip(0, 120),
            'screen_time': np.random.gamma(3, 20, n_samples).clip(0, 180),
            'stress_level': np.random.beta(2, 5, n_samples) * 10,
            'mood_score': np.random.choice([1, 2, 3, 4], n_samples, p=[0.1, 0.2, 0.4, 0.3]),
            'sleep_interruptions': np.random.choice([0, 1], n_samples, p=[0.6, 0.4]),
            'room_temperature': np.random.normal(22, 2, n_samples).clip(18, 26),
            'age': np.random.normal(35, 12, n_samples).clip(18, 70)
        }
        
        df = pd.DataFrame(data)
        
        # Create target variable based on logical rules
        df['quality_score'] = (
            (df['sleep_duration'] >= 6) * 2 +
            (df['sleep_duration'] >= 7) * 1 +
            (df['caffeine_intake'] <= 1) * 1.5 +
            (df['exercise_duration'] >= 30) * 2 +
            (df['screen_time'] <= 60) * 2 +
            (df['stress_level'] <= 5) * 2 +
            (df['mood_score'] >= 3) * 1.5 +
            (df['sleep_interruptions'] == 0) * 2 +
            np.random.normal(0, 1, n_samples)  # Add some randomness
        )
        
        # Convert to categorical labels
        df['sleep_quality'] = pd.cut(
            df['quality_score'],
            bins=[-np.inf, 5, 8, np.inf],
            labels=['Poor', 'Average', 'Good']
        )
        
        df = df.drop('quality_score', axis=1)
        
        return df
    
    def preprocess_data(self, df):
        """
        Preprocesses the dataset with feature engineering
        """
        # Feature engineering
        df['sleep_efficiency'] = (df['sleep_duration'] / 
                                 ((df['wakeup_hour'] - df['bedtime_hour']) % 24)) * 100
        df['total_daily_activity'] = df['exercise_duration'] + df['screen_time']
        df['caffeine_stress_interaction'] = df['caffeine_intake'] * df['stress_level']
        
        # Handle any missing values
        df = df.fillna(df.median(numeric_only=True))
        
        return df
    
    def train_models(self, X_train, y_train):
        """
        Trains multiple ML models and performs hyperparameter tuning
        """
        print("Training multiple models...")
        
        # Define models
        model_configs = {
            'Logistic Regression': {
                'model': LogisticRegression(max_iter=1000, random_state=42),
                'params': {
                    'C': [0.1, 1, 10],
                    'solver': ['lbfgs', 'liblinear']
                }
            },
            'Random Forest': {
                'model': RandomForestClassifier(random_state=42),
                'params': {
                    'n_estimators': [100, 200],
                    'max_depth': [10, 20, None],
                    'min_samples_split': [2, 5]
                }
            },
            'Decision Tree': {
                'model': DecisionTreeClassifier(random_state=42),
                'params': {
                    'max_depth': [5, 10, 15],
                    'min_samples_split': [2, 5, 10]
                }
            },
            'Gradient Boosting': {
                'model': GradientBoostingClassifier(random_state=42),
                'params': {
                    'n_estimators': [100, 200],
                    'learning_rate': [0.01, 0.1],
                    'max_depth': [3, 5]
                }
            }
        }
        
        results = {}
        
        for name, config in model_configs.items():
            print(f"\nTraining {name}...")
            
            # Perform grid search
            grid_search = GridSearchCV(
                config['model'],
                config['params'],
                cv=5,
                scoring='accuracy',
                n_jobs=-1
            )
            
            grid_search.fit(X_train, y_train)
            
            # Store best model
            self.models[name] = grid_search.best_estimator_
            
            # Cross-validation score
            cv_scores = cross_val_score(
                grid_search.best_estimator_,
                X_train,
                y_train,
                cv=5,
                scoring='accuracy'
            )
            
            results[name] = {
                'best_params': grid_search.best_params_,
                'cv_score_mean': cv_scores.mean(),
                'cv_score_std': cv_scores.std()
            }
            
            print(f"  Best params: {grid_search.best_params_}")
            print(f"  CV Score: {cv_scores.mean():.4f} (+/- {cv_scores.std():.4f})")
        
        return results
    
    def evaluate_models(self, X_test, y_test):
        """
        Evaluates all trained models and selects the best one
        """
        print("\n" + "="*60)
        print("MODEL EVALUATION RESULTS")
        print("="*60)
        
        best_score = 0
        best_model_name = None
        
        for name, model in self.models.items():
            y_pred = model.predict(X_test)
            accuracy = accuracy_score(y_test, y_pred)
            
            print(f"\n{name}:")
            print(f"Accuracy: {accuracy:.4f}")
            print("\nClassification Report:")
            print(classification_report(y_test, y_pred))
            
            if accuracy > best_score:
                best_score = accuracy
                best_model_name = name
                self.best_model = model
        
        print("\n" + "="*60)
        print(f"BEST MODEL: {best_model_name} (Accuracy: {best_score:.4f})")
        print("="*60)
        
        return best_model_name, best_score
    
    def visualize_results(self, X_test, y_test, save_path='./'):
        """
        Creates comprehensive visualizations of model performance
        """
        if self.best_model is None:
            print("No model trained yet!")
            return
        
        # Ensure save_path ends with separator
        if not save_path.endswith(os.sep):
            save_path += os.sep
            
        y_pred = self.best_model.predict(X_test)
        
        # Create figure with subplots
        fig = plt.figure(figsize=(16, 12))
        
        # 1. Confusion Matrix
        ax1 = plt.subplot(2, 3, 1)
        cm = confusion_matrix(y_test, y_pred)
        sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', ax=ax1)
        ax1.set_title('Confusion Matrix', fontsize=14, fontweight='bold')
        ax1.set_ylabel('True Label')
        ax1.set_xlabel('Predicted Label')
        
        # 2. Feature Importance (if available)
        ax2 = plt.subplot(2, 3, 2)
        if hasattr(self.best_model, 'feature_importances_'):
            importance_df = pd.DataFrame({
                'feature': self.feature_names,
                'importance': self.best_model.feature_importances_
            }).sort_values('importance', ascending=False).head(10)
            
            sns.barplot(data=importance_df, y='feature', x='importance', ax=ax2)
            ax2.set_title('Top 10 Feature Importances', fontsize=14, fontweight='bold')
            ax2.set_xlabel('Importance Score')
        else:
            ax2.text(0.5, 0.5, 'Feature importance\nnot available\nfor this model',
                    ha='center', va='center', fontsize=12)
            ax2.set_title('Feature Importance', fontsize=14, fontweight='bold')
        
        # 3. Model Comparison
        ax3 = plt.subplot(2, 3, 3)
        model_scores = {}
        for name, model in self.models.items():
            y_pred_temp = model.predict(X_test)
            model_scores[name] = accuracy_score(y_test, y_pred_temp)
        
        models_df = pd.DataFrame(list(model_scores.items()), 
                                columns=['Model', 'Accuracy'])
        sns.barplot(data=models_df, x='Accuracy', y='Model', ax=ax3)
        ax3.set_title('Model Accuracy Comparison', fontsize=14, fontweight='bold')
        ax3.set_xlim([0, 1])
        
        # 4. Class Distribution
        ax4 = plt.subplot(2, 3, 4)
        class_counts = pd.Series(y_test).value_counts()
        colors = ['#ff6b6b', '#ffd93d', '#6bcf7f']
        ax4.pie(class_counts.values, labels=class_counts.index, autopct='%1.1f%%',
               colors=colors, startangle=90)
        ax4.set_title('Test Set Class Distribution', fontsize=14, fontweight='bold')
        
        # 5. Prediction Distribution
        ax5 = plt.subplot(2, 3, 5)
        pred_counts = pd.Series(y_pred).value_counts()
        ax5.pie(pred_counts.values, labels=pred_counts.index, autopct='%1.1f%%',
               colors=colors, startangle=90)
        ax5.set_title('Prediction Distribution', fontsize=14, fontweight='bold')
        
        # 6. Accuracy by Class
        ax6 = plt.subplot(2, 3, 6)
        from sklearn.metrics import classification_report
        report = classification_report(y_test, y_pred, output_dict=True)
        classes = ['Poor', 'Average', 'Good']
        f1_scores = [report[cls]['f1-score'] for cls in classes if cls in report]
        
        sns.barplot(x=classes[:len(f1_scores)], y=f1_scores, ax=ax6, palette='viridis')
        ax6.set_title('F1-Score by Sleep Quality Class', fontsize=14, fontweight='bold')
        ax6.set_ylabel('F1-Score')
        ax6.set_ylim([0, 1])
        
        plt.tight_layout()
        
        # Save to current directory or specified path
        output_file = os.path.join(save_path, 'model_evaluation.png')
        plt.savefig(output_file, dpi=300, bbox_inches='tight')
        print(f"\nVisualization saved to {output_file}")
        
        plt.close()
    
    def save_model(self, filepath='./sleep_quality_model.pkl'):
        """
        Saves the trained model and preprocessing objects
        """
        model_package = {
            'model': self.best_model,
            'scaler': self.scaler,
            'feature_names': self.feature_names,
            'label_encoder': self.label_encoder
        }
        
        joblib.dump(model_package, filepath)
        print(f"\nModel saved successfully to {filepath}")
    
    def predict_single(self, input_data):
        """
        Makes prediction for a single input
        """
        if self.best_model is None:
            raise ValueError("Model not trained yet!")
        
        # Convert to DataFrame
        df = pd.DataFrame([input_data])
        
        # Apply same preprocessing
        df = self.preprocess_data(df)
        
        # Scale features
        X = self.scaler.transform(df[self.feature_names])
        
        # Predict
        prediction = self.best_model.predict(X)[0]
        probabilities = self.best_model.predict_proba(X)[0]
        
        return prediction, probabilities


def main():
    """
    Main training pipeline
    """
    print("="*60)
    print("SLEEP QUALITY PREDICTOR - TRAINING PIPELINE")
    print("="*60)
    
    # Initialize predictor
    predictor = SleepQualityPredictor()
    
    # Create dataset
    print("\nGenerating synthetic sleep quality dataset...")
    df = predictor.create_synthetic_dataset(n_samples=2000)
    print(f"Dataset created: {df.shape[0]} samples, {df.shape[1]} features")
    
    # Preprocess
    print("\nPreprocessing data...")
    df = predictor.preprocess_data(df)
    
    # Prepare features and target
    X = df.drop('sleep_quality', axis=1)
    y = df['sleep_quality']
    
    predictor.feature_names = X.columns.tolist()
    
    # Encode target variable
    y_encoded = predictor.label_encoder.fit_transform(y)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded
    )
    
    # Scale features
    X_train_scaled = predictor.scaler.fit_transform(X_train)
    X_test_scaled = predictor.scaler.transform(X_test)
    
    print(f"Training set: {X_train.shape[0]} samples")
    print(f"Test set: {X_test.shape[0]} samples")
    
    # Train models
    training_results = predictor.train_models(X_train_scaled, y_train)
    
    # Evaluate models
    y_test_original = predictor.label_encoder.inverse_transform(y_test)
    best_model_name, best_score = predictor.evaluate_models(X_test_scaled, y_test)
    
    # Create visualizations - save to current directory
    print("\nGenerating visualizations...")
    current_dir = os.getcwd()
    predictor.visualize_results(X_test_scaled, y_test, save_path=current_dir)
    
    # Save model - save to current directory
    model_path = os.path.join(current_dir, 'sleep_quality_model.pkl')
    predictor.save_model(filepath=model_path)
    
    # Example prediction
    print("\n" + "="*60)
    print("EXAMPLE PREDICTION")
    print("="*60)
    
    example_input = {
        'sleep_duration': 7.5,
        'bedtime_hour': 23,
        'wakeup_hour': 6.5,
        'caffeine_intake': 1,
        'exercise_duration': 45,
        'screen_time': 30,
        'stress_level': 4,
        'mood_score': 3,
        'sleep_interruptions': 0,
        'room_temperature': 21,
        'age': 30
    }
    
    prediction, probabilities = predictor.predict_single(example_input)
    classes = predictor.label_encoder.classes_
    
    print("\nInput:")
    for key, value in example_input.items():
        print(f"  {key}: {value}")
    
    print(f"\nPredicted Sleep Quality: {prediction}")
    print("\nProbabilities:")
    for cls, prob in zip(classes, probabilities):
        print(f"  {cls}: {prob:.2%}")
    
    print("\n" + "="*60)
    print("TRAINING COMPLETED SUCCESSFULLY!")
    print("="*60)
    print(f"\nFiles saved in: {current_dir}")
    print("  - sleep_quality_model.pkl")
    print("  - model_evaluation.png")


if __name__ == "__main__":
    main()