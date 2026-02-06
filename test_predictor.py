from predictor import SleepPredictor

# Load the trained model
predictor = SleepPredictor('sleep_quality_model.pkl')

# Test with your own data
input_data = {
    'sleep_duration': 6.5,           # Change this
    'bedtime_hour': 23,              # Change this
    'wakeup_hour': 7,                # Change this
    'caffeine_intake': 2,            # 0=None, 1=Low, 2=Moderate, 3=High
    'exercise_duration': 20,         # Minutes
    'screen_time': 90,               # Minutes before bed
    'stress_level': 7,               # 0-10
    'mood_score': 2,                 # 1=Sad, 2=Anxious, 3=Neutral, 4=Happy
    'sleep_interruptions': 1,        # 0=No, 1=Yes
    'room_temperature': 24,          # Celsius
    'age': 25
}

# Get prediction
result = predictor.predict(input_data)

print("\n" + "="*60)
print("SLEEP QUALITY PREDICTION RESULTS")
print("="*60)
print(f"\n🌙 Prediction: {result['prediction']}")
print(f"📊 Confidence: {result['confidence']:.1%}")
print(f"💯 Health Score: {result['health_score']}/100")

print("\n📋 PERSONALIZED RECOMMENDATIONS:")
print("-" * 60)
for rec in result['recommendations']:
    print(f"\n{rec['icon']} {rec['category']} [{rec['priority']}]")
    print(f"   → {rec['message']}")

print("\n" + "="*60)