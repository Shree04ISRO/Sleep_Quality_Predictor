"""
Sleep Quality Predictor - Prediction API
Handles real-time predictions and provides recommendations
"""

import joblib
import pandas as pd
import numpy as np
from datetime import datetime


class SleepPredictor:
    """
    Production-ready prediction class for sleep quality
    """
    
    def __init__(self, model_path='sleep_quality_model.pkl'):
        """
        Loads the trained model and preprocessing objects
        """
        try:
            model_package = joblib.load(model_path)
            self.model = model_package['model']
            self.scaler = model_package['scaler']
            self.feature_names = model_package['feature_names']
            self.label_encoder = model_package['label_encoder']
            print("Model loaded successfully!")
        except FileNotFoundError:
            raise FileNotFoundError(
                f"Model file not found at {model_path}. Please train the model first."
            )
    
    def preprocess_input(self, input_data):
        """
        Preprocesses user input with feature engineering
        """
        df = pd.DataFrame([input_data])
        
        # Feature engineering (same as training)
        df['sleep_efficiency'] = (df['sleep_duration'] / 
                                 ((df['wakeup_hour'] - df['bedtime_hour']) % 24)) * 100
        df['total_daily_activity'] = df['exercise_duration'] + df['screen_time']
        df['caffeine_stress_interaction'] = df['caffeine_intake'] * df['stress_level']
        
        # Ensure all features are present
        for feature in self.feature_names:
            if feature not in df.columns:
                df[feature] = 0
        
        # Select only the features used in training
        df = df[self.feature_names]
        
        return df
    
    def predict(self, input_data):
        """
        Makes prediction and returns detailed results
        """
        # Preprocess
        df = self.preprocess_input(input_data)
        
        # Scale
        X_scaled = self.scaler.transform(df)
        
        # Predict
        prediction_encoded = self.model.predict(X_scaled)[0]
        prediction = self.label_encoder.inverse_transform([prediction_encoded])[0]
        
        # Get probabilities
        probabilities = self.model.predict_proba(X_scaled)[0]
        classes = self.label_encoder.classes_
        
        # Create probability dictionary
        prob_dict = {cls: float(prob) for cls, prob in zip(classes, probabilities)}
        
        # Get recommendations
        recommendations = self.get_recommendations(input_data, prediction)
        
        # Calculate health score
        health_score = self.calculate_health_score(input_data)
        
        return {
            'prediction': prediction,
            'probabilities': prob_dict,
            'confidence': float(max(probabilities)),
            'recommendations': recommendations,
            'health_score': health_score,
            'timestamp': datetime.now().isoformat()
        }
    
    def calculate_health_score(self, input_data):
        """
        Calculates overall sleep health score (0-100)
        """
        score = 0
        
        # Sleep duration (0-25 points)
        if 7 <= input_data['sleep_duration'] <= 9:
            score += 25
        elif 6 <= input_data['sleep_duration'] < 7 or 9 < input_data['sleep_duration'] <= 10:
            score += 18
        else:
            score += 10
        
        # Exercise (0-20 points)
        if input_data['exercise_duration'] >= 30:
            score += 20
        elif input_data['exercise_duration'] >= 15:
            score += 12
        else:
            score += 5
        
        # Screen time (0-20 points)
        if input_data['screen_time'] <= 30:
            score += 20
        elif input_data['screen_time'] <= 60:
            score += 12
        else:
            score += 5
        
        # Stress level (0-15 points)
        if input_data['stress_level'] <= 3:
            score += 15
        elif input_data['stress_level'] <= 6:
            score += 10
        else:
            score += 3
        
        # Caffeine (0-10 points)
        if input_data['caffeine_intake'] <= 1:
            score += 10
        elif input_data['caffeine_intake'] == 2:
            score += 6
        else:
            score += 2
        
        # Sleep interruptions (0-10 points)
        if input_data['sleep_interruptions'] == 0:
            score += 10
        else:
            score += 3
        
        return min(100, score)
    
    def get_recommendations(self, input_data, prediction):
        """
        Provides personalized recommendations based on input data
        """
        recommendations = []
        
        # Sleep duration recommendations
        if input_data['sleep_duration'] < 7:
            recommendations.append({
                'category': 'Sleep Duration',
                'priority': 'High',
                'message': f"You're sleeping {input_data['sleep_duration']:.1f} hours. Aim for 7-9 hours for optimal health.",
                'icon': '🛏️'
            })
        elif input_data['sleep_duration'] > 10:
            recommendations.append({
                'category': 'Sleep Duration',
                'priority': 'Medium',
                'message': "Oversleeping can affect sleep quality. Try maintaining 7-9 hours.",
                'icon': '⏰'
            })
        
        # Caffeine recommendations
        if input_data['caffeine_intake'] >= 2:
            recommendations.append({
                'category': 'Caffeine Intake',
                'priority': 'High',
                'message': "Reduce caffeine intake, especially after 2 PM, to improve sleep quality.",
                'icon': '☕'
            })
        
        # Exercise recommendations
        if input_data['exercise_duration'] < 30:
            recommendations.append({
                'category': 'Physical Activity',
                'priority': 'Medium',
                'message': "Increase daily exercise to at least 30 minutes. Try walking, jogging, or yoga.",
                'icon': '🏃'
            })
        
        # Screen time recommendations
        if input_data['screen_time'] > 60:
            recommendations.append({
                'category': 'Screen Time',
                'priority': 'High',
                'message': f"Reduce screen time before bed to under 30 minutes. Current: {input_data['screen_time']} min.",
                'icon': '📱'
            })
        elif input_data['screen_time'] > 30:
            recommendations.append({
                'category': 'Screen Time',
                'priority': 'Medium',
                'message': "Try to limit screen time to 30 minutes before bed for better sleep.",
                'icon': '📱'
            })
        
        # Stress recommendations
        if input_data['stress_level'] > 6:
            recommendations.append({
                'category': 'Stress Management',
                'priority': 'High',
                'message': "High stress detected. Try meditation, deep breathing, or journaling before bed.",
                'icon': '🧘'
            })
        elif input_data['stress_level'] > 4:
            recommendations.append({
                'category': 'Stress Management',
                'priority': 'Medium',
                'message': "Consider relaxation techniques to reduce stress levels.",
                'icon': '🧘'
            })
        
        # Bedtime recommendations
        if input_data['bedtime_hour'] > 24 or input_data['bedtime_hour'] < 21:
            recommendations.append({
                'category': 'Sleep Schedule',
                'priority': 'Medium',
                'message': "Try to maintain a consistent bedtime between 9 PM and 11 PM.",
                'icon': '🌙'
            })
        
        # Sleep interruptions
        if input_data['sleep_interruptions'] == 1:
            recommendations.append({
                'category': 'Sleep Environment',
                'priority': 'Medium',
                'message': "Minimize sleep interruptions. Ensure a dark, quiet, and cool bedroom.",
                'icon': '🌃'
            })
        
        # Room temperature
        if 'room_temperature' in input_data:
            if input_data['room_temperature'] < 18 or input_data['room_temperature'] > 22:
                recommendations.append({
                    'category': 'Room Temperature',
                    'priority': 'Low',
                    'message': "Optimal room temperature is 18-22°C (64-72°F) for better sleep.",
                    'icon': '🌡️'
                })
        
        # Mood-based recommendations
        if input_data.get('mood_score', 3) <= 2:
            recommendations.append({
                'category': 'Mental Wellbeing',
                'priority': 'Medium',
                'message': "Poor mood can affect sleep. Consider talking to someone or practicing gratitude.",
                'icon': '💙'
            })
        
        # If everything is good
        if len(recommendations) == 0:
            recommendations.append({
                'category': 'Great Job!',
                'priority': 'Info',
                'message': "You're maintaining excellent sleep habits. Keep it up!",
                'icon': '⭐'
            })
        
        return recommendations
    
    def get_sleep_insights(self, history_data):
        """
        Analyzes sleep history and provides insights
        """
        if not history_data or len(history_data) == 0:
            return {"message": "No history data available"}
        
        df = pd.DataFrame(history_data)
        
        insights = {
            'average_sleep_duration': float(df['sleep_duration'].mean()),
            'average_stress_level': float(df['stress_level'].mean()),
            'screen_time_trend': 'increasing' if df['screen_time'].diff().mean() > 0 else 'decreasing',
            'most_common_quality': df['prediction'].mode()[0] if 'prediction' in df else 'Unknown',
            'total_records': len(df)
        }
        
        return insights


# Example usage
if __name__ == "__main__":
    # This would be used by the web application
    print("Sleep Quality Prediction API Ready")
    print("Use this module to make predictions from the web interface")
