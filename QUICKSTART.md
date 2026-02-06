# 🚀 Quick Start Guide

## Sleep Quality Predictor - Get Started in 5 Minutes

---

## Option 1: Standalone HTML (Easiest - No Installation)

Perfect if you just want to try the predictor interface.

### Steps:
1. Open `sleep_quality_predictor.html` in any web browser
2. Fill in your sleep data
3. Click "Predict Sleep Quality"
4. View results and recommendations

**Note**: This uses client-side predictions. For ML-powered predictions, use Option 2.

---

## Option 2: Full Python ML System (Recommended)

### Prerequisites:
- Python 3.8 or higher
- pip package manager

### Installation Steps:

#### 1. Install Dependencies
```bash
pip install -r requirements.txt
```

Or manually:
```bash
pip install scikit-learn pandas numpy matplotlib seaborn joblib --break-system-packages
```

#### 2. Train the Model
```bash
python train_model.py
```

**Expected Output**:
- Training progress for 4 models
- Model evaluation metrics
- Best model selection (typically Gradient Boosting)
- Saved model file: `sleep_quality_model.pkl`
- Visualization: `model_evaluation.png`

**Training Time**: ~30-60 seconds

#### 3. Test the Predictor
```python
from predictor import SleepPredictor

# Load trained model
predictor = SleepPredictor('sleep_quality_model.pkl')

# Example prediction
input_data = {
    'sleep_duration': 7.5,
    'bedtime_hour': 23,
    'wakeup_hour': 7,
    'caffeine_intake': 1,
    'exercise_duration': 45,
    'screen_time': 30,
    'stress_level': 4,
    'mood_score': 3,
    'sleep_interruptions': 0,
    'room_temperature': 21,
    'age': 30
}

# Get prediction
result = predictor.predict(input_data)
print(f"Predicted Quality: {result['prediction']}")
print(f"Confidence: {result['confidence']:.2%}")
print(f"Health Score: {result['health_score']}/100")
```

---

## Option 3: React Web Application

### Prerequisites:
- Node.js 14+ and npm

### Setup Steps:

#### 1. Create React App
```bash
npx create-react-app sleep-predictor
cd sleep-predictor
```

#### 2. Install Dependencies
```bash
npm install lucide-react
```

#### 3. Copy Component
```bash
cp sleep_quality_app.jsx src/App.jsx
```

#### 4. Update Tailwind (if not using CDN)
Add to `src/index.css`:
```css
@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';
```

Or add Tailwind CDN to `public/index.html`:
```html
<script src="https://cdn.tailwindcss.com"></script>
```

#### 5. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

---

## 📊 What You'll Get

### After Training:
1. **Model File**: `sleep_quality_model.pkl` (5-10 MB)
2. **Visualizations**: `model_evaluation.png` showing:
   - Confusion Matrix
   - Feature Importance
   - Model Comparison
   - Performance Metrics

### Model Performance:
- **Accuracy**: 75-80% on test set
- **Best Model**: Usually Gradient Boosting
- **Training Data**: 2000 synthetic samples
- **Classes**: Good, Average, Poor

---

## 🎯 Usage Tips

### For Best Results:
1. **Be Consistent**: Enter data at the same time each day
2. **Be Accurate**: Use realistic values
3. **Track Daily**: Regular predictions show trends
4. **Follow Recommendations**: Implement suggested changes

### Input Guidelines:
- **Sleep Duration**: 3-12 hours
- **Bedtime**: 20:00-02:00 (next day)
- **Caffeine**: Count cups of coffee/tea
- **Exercise**: Total minutes of activity
- **Screen Time**: Last hour before bed
- **Stress**: Subjective 0-10 scale

---

## 🐛 Troubleshooting

### Common Issues:

#### "ModuleNotFoundError: No module named 'sklearn'"
```bash
pip install scikit-learn --break-system-packages
```

#### "FileNotFoundError: sleep_quality_model.pkl"
Run the training script first:
```bash
python train_model.py
```

#### React App Won't Start
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

#### Visualization Not Showing
Check matplotlib backend:
```python
import matplotlib
matplotlib.use('Agg')  # For headless systems
```

---

## 📁 Project Structure

```
sleep-quality-predictor/
├── train_model.py              # ML training pipeline ⭐
├── predictor.py                # Prediction API
├── sleep_quality_app.jsx       # React frontend
├── sleep_quality_predictor.html # Standalone HTML
├── requirements.txt            # Python dependencies
├── README.md                   # Full documentation
├── QUICKSTART.md              # This file
├── sleep_quality_model.pkl    # Trained model (generated)
└── model_evaluation.png       # Visualizations (generated)
```

---

## 🎨 Customization

### Change Dataset Size:
Edit `train_model.py`:
```python
df = predictor.create_synthetic_dataset(n_samples=5000)  # Default: 2000
```

### Adjust Recommendation Thresholds:
Edit `predictor.py` in `get_recommendations()`:
```python
if input_data['sleep_duration'] < 6.5:  # Was: < 7
    recommendations.append(...)
```

### Modify UI Colors:
Edit `sleep_quality_app.jsx` or HTML file CSS:
```javascript
// Change primary gradient
from-indigo-600 to-purple-600  →  from-blue-600 to-cyan-600
```

---

## 📚 Next Steps

1. ✅ **Complete Quick Start** (you're here!)
2. 📖 **Read Full Documentation** - See `README.md`
3. 🧪 **Experiment with Parameters** - Try different inputs
4. 📊 **Analyze Your Data** - Track sleep patterns
5. 🚀 **Deploy** - Share with friends or deploy online

---

## 💡 Pro Tips

### Improving Model Accuracy:
1. Use real sleep data if available
2. Increase training dataset size
3. Add more features (diet, alcohol, etc.)
4. Try ensemble methods
5. Perform hyperparameter tuning

### Better User Experience:
1. Add data validation
2. Implement local storage for history
3. Add data export (CSV/PDF)
4. Create mobile app version
5. Integrate with wearable devices

---

## 🤝 Need Help?

### Resources:
- **Full Documentation**: `README.md`
- **Code Comments**: Check source files
- **Scikit-learn Docs**: https://scikit-learn.org/
- **React Docs**: https://react.dev/

### Common Questions:

**Q: Can I use my own sleep data?**
A: Yes! Replace the synthetic data generation with your CSV file.

**Q: How accurate are the predictions?**
A: 75-80% with synthetic data. Real data may vary.

**Q: Can I deploy this online?**
A: Yes! HTML version works anywhere. React app can be deployed to Vercel/Netlify.

**Q: Is this medically accurate?**
A: No. This is an educational tool, not medical advice.

---

## ⏱️ Time Estimates

- **HTML Setup**: 1 minute
- **Python Setup**: 5 minutes
- **React Setup**: 10 minutes
- **Model Training**: 1 minute
- **First Prediction**: Instant!

---

**🎉 You're all set! Start predicting and improving your sleep quality today!**

*Remember: Consistency is key. Track daily for best insights.*
