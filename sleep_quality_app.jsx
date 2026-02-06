import React, { useState, useEffect } from 'react';
import { Moon, Sun, TrendingUp, Activity, Coffee, Smartphone, Brain, Heart, AlertCircle, CheckCircle, Calendar, BarChart3 } from 'lucide-react';

// Professional Sleep Quality Predictor Web Application
const SleepQualityPredictor = () => {
  const [formData, setFormData] = useState({
    sleep_duration: 7,
    bedtime_hour: 23,
    wakeup_hour: 7,
    caffeine_intake: 1,
    exercise_duration: 30,
    screen_time: 45,
    stress_level: 5,
    mood_score: 3,
    sleep_interruptions: 0,
    room_temperature: 21,
    age: 30
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('input');
  const [darkMode, setDarkMode] = useState(false);

  // Simulated ML prediction (in production, this would call your Python API)
  const predictSleepQuality = (data) => {
    // Calculate quality score based on inputs
    let score = 0;
    
    // Sleep duration scoring
    if (data.sleep_duration >= 7 && data.sleep_duration <= 9) score += 25;
    else if (data.sleep_duration >= 6) score += 15;
    else score += 5;
    
    // Exercise scoring
    if (data.exercise_duration >= 30) score += 20;
    else if (data.exercise_duration >= 15) score += 10;
    
    // Screen time scoring
    if (data.screen_time <= 30) score += 20;
    else if (data.screen_time <= 60) score += 10;
    
    // Stress scoring
    if (data.stress_level <= 3) score += 15;
    else if (data.stress_level <= 6) score += 8;
    
    // Caffeine scoring
    if (data.caffeine_intake <= 1) score += 10;
    else if (data.caffeine_intake <= 2) score += 5;
    
    // Sleep interruptions
    if (data.sleep_interruptions === 0) score += 10;
    
    // Determine quality
    let quality, probabilities;
    if (score >= 70) {
      quality = 'Good';
      probabilities = { Good: 0.85, Average: 0.12, Poor: 0.03 };
    } else if (score >= 45) {
      quality = 'Average';
      probabilities = { Good: 0.25, Average: 0.65, Poor: 0.10 };
    } else {
      quality = 'Poor';
      probabilities = { Good: 0.05, Average: 0.25, Poor: 0.70 };
    }

    // Generate recommendations
    const recommendations = [];
    
    if (data.sleep_duration < 7) {
      recommendations.push({
        category: 'Sleep Duration',
        priority: 'High',
        message: `Increase sleep to 7-9 hours. Currently: ${data.sleep_duration}h`,
        icon: '🛏️'
      });
    }
    
    if (data.caffeine_intake >= 2) {
      recommendations.push({
        category: 'Caffeine',
        priority: 'High',
        message: 'Reduce caffeine, especially after 2 PM',
        icon: '☕'
      });
    }
    
    if (data.exercise_duration < 30) {
      recommendations.push({
        category: 'Exercise',
        priority: 'Medium',
        message: 'Aim for at least 30 minutes of daily exercise',
        icon: '🏃'
      });
    }
    
    if (data.screen_time > 60) {
      recommendations.push({
        category: 'Screen Time',
        priority: 'High',
        message: `Reduce screen time before bed. Currently: ${data.screen_time} min`,
        icon: '📱'
      });
    }
    
    if (data.stress_level > 6) {
      recommendations.push({
        category: 'Stress',
        priority: 'High',
        message: 'Try meditation or relaxation techniques',
        icon: '🧘'
      });
    }

    if (recommendations.length === 0) {
      recommendations.push({
        category: 'Great!',
        priority: 'Info',
        message: 'Excellent sleep habits! Keep it up!',
        icon: '⭐'
      });
    }

    return {
      prediction: quality,
      probabilities,
      confidence: Math.max(...Object.values(probabilities)),
      recommendations,
      health_score: score,
      timestamp: new Date().toISOString()
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const result = predictSleepQuality(formData);
      setPrediction(result);
      
      // Add to history
      const newEntry = {
        ...formData,
        ...result,
        date: new Date().toLocaleDateString()
      };
      setHistory(prev => [newEntry, ...prev].slice(0, 10));
      
      setLoading(false);
      setActiveTab('results');
    }, 1500);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const resetForm = () => {
    setFormData({
      sleep_duration: 7,
      bedtime_hour: 23,
      wakeup_hour: 7,
      caffeine_intake: 1,
      exercise_duration: 30,
      screen_time: 45,
      stress_level: 5,
      mood_score: 3,
      sleep_interruptions: 0,
      room_temperature: 21,
      age: 30
    });
    setPrediction(null);
    setActiveTab('input');
  };

  const getQualityColor = (quality) => {
    const colors = {
      Good: 'from-emerald-500 to-green-600',
      Average: 'from-amber-500 to-orange-600',
      Poor: 'from-rose-500 to-red-600'
    };
    return colors[quality] || 'from-gray-500 to-gray-600';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      High: 'bg-red-100 text-red-800 border-red-300',
      Medium: 'bg-amber-100 text-amber-800 border-amber-300',
      Low: 'bg-blue-100 text-blue-800 border-blue-300',
      Info: 'bg-green-100 text-green-800 border-green-300'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode 
        ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900' 
        : 'bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50'
    }`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-slate-900/50' : 'bg-white/80'} backdrop-blur-lg border-b ${
        darkMode ? 'border-slate-700' : 'border-purple-200'
      } sticky top-0 z-50 shadow-lg`}>
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-2xl ${
                darkMode ? 'bg-gradient-to-br from-indigo-600 to-purple-600' : 'bg-gradient-to-br from-indigo-500 to-purple-600'
              } shadow-xl`}>
                <Moon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className={`text-3xl font-bold bg-gradient-to-r ${
                  darkMode ? 'from-indigo-400 to-purple-400' : 'from-indigo-600 to-purple-600'
                } bg-clip-text text-transparent`}>
                  Sleep Quality Predictor
                </h1>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-gray-600'} font-medium`}>
                  AI-Powered Sleep Analysis & Recommendations
                </p>
              </div>
            </div>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-3 rounded-xl ${
                darkMode 
                  ? 'bg-slate-800 hover:bg-slate-700' 
                  : 'bg-white hover:bg-gray-50'
              } shadow-lg transition-all duration-300 border ${
                darkMode ? 'border-slate-700' : 'border-gray-200'
              }`}
            >
              {darkMode ? <Sun className="w-6 h-6 text-yellow-400" /> : <Moon className="w-6 h-6 text-indigo-600" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8">
          {['input', 'results', 'history'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? darkMode
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-500/50'
                    : 'bg-white text-indigo-600 shadow-xl'
                  : darkMode
                    ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                    : 'bg-white/60 text-gray-600 hover:bg-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Input Tab */}
        {activeTab === 'input' && (
          <div className={`${darkMode ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl p-8 shadow-2xl backdrop-blur-sm border ${
            darkMode ? 'border-slate-700' : 'border-purple-100'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Sleep Duration */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Moon className="w-5 h-5 text-indigo-500" />
                    Sleep Duration (hours)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={formData.sleep_duration}
                    onChange={(e) => handleInputChange('sleep_duration', parseFloat(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-indigo-500' 
                        : 'bg-white border-gray-200 focus:border-indigo-500'
                    } focus:outline-none transition-colors font-medium`}
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    Current: {formData.sleep_duration}h
                  </div>
                </div>

                {/* Bedtime */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Moon className="w-5 h-5 text-purple-500" />
                    Bedtime (24h format)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="23"
                    value={formData.bedtime_hour}
                    onChange={(e) => handleInputChange('bedtime_hour', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-purple-500' 
                        : 'bg-white border-gray-200 focus:border-purple-500'
                    } focus:outline-none transition-colors font-medium`}
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {formData.bedtime_hour}:00
                  </div>
                </div>

                {/* Wake-up Time */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Sun className="w-5 h-5 text-amber-500" />
                    Wake-up Time (24h)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="23"
                    step="0.5"
                    value={formData.wakeup_hour}
                    onChange={(e) => handleInputChange('wakeup_hour', parseFloat(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-amber-500' 
                        : 'bg-white border-gray-200 focus:border-amber-500'
                    } focus:outline-none transition-colors font-medium`}
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {Math.floor(formData.wakeup_hour)}:{((formData.wakeup_hour % 1) * 60).toString().padStart(2, '0')}
                  </div>
                </div>

                {/* Caffeine Intake */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Coffee className="w-5 h-5 text-amber-600" />
                    Caffeine Intake
                  </label>
                  <select
                    value={formData.caffeine_intake}
                    onChange={(e) => handleInputChange('caffeine_intake', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-amber-500' 
                        : 'bg-white border-gray-200 focus:border-amber-500'
                    } focus:outline-none transition-colors font-medium`}
                  >
                    <option value="0">None</option>
                    <option value="1">Low (1-2 cups)</option>
                    <option value="2">Moderate (3-4 cups)</option>
                    <option value="3">High (5+ cups)</option>
                  </select>
                </div>

                {/* Exercise Duration */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Activity className="w-5 h-5 text-green-500" />
                    Exercise (minutes)
                  </label>
                  <input
                    type="number"
                    value={formData.exercise_duration}
                    onChange={(e) => handleInputChange('exercise_duration', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-green-500' 
                        : 'bg-white border-gray-200 focus:border-green-500'
                    } focus:outline-none transition-colors font-medium`}
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {formData.exercise_duration} min today
                  </div>
                </div>

                {/* Screen Time */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Smartphone className="w-5 h-5 text-blue-500" />
                    Screen Time Before Bed (min)
                  </label>
                  <input
                    type="number"
                    value={formData.screen_time}
                    onChange={(e) => handleInputChange('screen_time', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-blue-500' 
                        : 'bg-white border-gray-200 focus:border-blue-500'
                    } focus:outline-none transition-colors font-medium`}
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>
                    {formData.screen_time} min
                  </div>
                </div>

                {/* Stress Level */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Brain className="w-5 h-5 text-rose-500" />
                    Stress Level (0-10)
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={formData.stress_level}
                    onChange={(e) => handleInputChange('stress_level', parseInt(e.target.value))}
                    className="w-full h-3 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-gray-500'} text-center font-bold`}>
                    Level: {formData.stress_level}/10
                  </div>
                </div>

                {/* Mood Score */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <Heart className="w-5 h-5 text-pink-500" />
                    Mood Before Sleep
                  </label>
                  <select
                    value={formData.mood_score}
                    onChange={(e) => handleInputChange('mood_score', parseInt(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border-2 ${
                      darkMode 
                        ? 'bg-slate-800 border-slate-600 text-white focus:border-pink-500' 
                        : 'bg-white border-gray-200 focus:border-pink-500'
                    } focus:outline-none transition-colors font-medium`}
                  >
                    <option value="1">Sad</option>
                    <option value="2">Anxious</option>
                    <option value="3">Neutral</option>
                    <option value="4">Happy</option>
                  </select>
                </div>

                {/* Sleep Interruptions */}
                <div className="space-y-3">
                  <label className={`flex items-center gap-2 text-sm font-semibold ${
                    darkMode ? 'text-slate-200' : 'text-gray-700'
                  }`}>
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                    Sleep Interruptions
                  </label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => handleInputChange('sleep_interruptions', 0)}
                      className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                        formData.sleep_interruptions === 0
                          ? 'bg-green-500 text-white shadow-lg'
                          : darkMode
                            ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      No
                    </button>
                    <button
                      type="button"
                      onClick={() => handleInputChange('sleep_interruptions', 1)}
                      className={`flex-1 px-4 py-3 rounded-xl font-semibold transition-all ${
                        formData.sleep_interruptions === 1
                          ? 'bg-red-500 text-white shadow-lg'
                          : darkMode
                            ? 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Yes
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transform hover:scale-105'
                  } text-white`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center gap-3">
                      <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin" />
                      Analyzing...
                    </div>
                  ) : (
                    'Predict Sleep Quality'
                  )}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
                    darkMode
                      ? 'bg-slate-800 hover:bg-slate-700 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                  }`}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && prediction && (
          <div className="space-y-6">
            {/* Main Result Card */}
            <div className={`${darkMode ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl p-8 shadow-2xl backdrop-blur-sm border ${
              darkMode ? 'border-slate-700' : 'border-purple-100'
            }`}>
              <div className="text-center mb-8">
                <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                  Your Sleep Quality Prediction
                </h2>
                <div className={`inline-block px-8 py-4 rounded-2xl bg-gradient-to-r ${getQualityColor(prediction.prediction)} text-white text-4xl font-bold shadow-2xl`}>
                  {prediction.prediction}
                </div>
                <div className={`mt-4 text-lg ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  Confidence: {(prediction.confidence * 100).toFixed(1)}%
                </div>
              </div>

              {/* Probability Bars */}
              <div className="space-y-4 mb-8">
                <h3 className={`text-lg font-semibold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                  Probability Breakdown
                </h3>
                {Object.entries(prediction.probabilities).map(([quality, prob]) => (
                  <div key={quality} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                        {quality}
                      </span>
                      <span className={`font-bold ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                        {(prob * 100).toFixed(1)}%
                      </span>
                    </div>
                    <div className={`h-3 rounded-full ${darkMode ? 'bg-slate-800' : 'bg-gray-200'} overflow-hidden`}>
                      <div
                        className={`h-full bg-gradient-to-r ${getQualityColor(quality)} transition-all duration-1000`}
                        style={{ width: `${prob * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Health Score */}
              <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-indigo-50'} border-2 ${
                darkMode ? 'border-slate-700' : 'border-indigo-200'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-lg font-semibold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                    Overall Sleep Health Score
                  </span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {prediction.health_score}/100
                  </span>
                </div>
                <div className={`h-4 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-gray-200'} overflow-hidden`}>
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-1000"
                    style={{ width: `${prediction.health_score}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className={`${darkMode ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl p-8 shadow-2xl backdrop-blur-sm border ${
              darkMode ? 'border-slate-700' : 'border-purple-100'
            }`}>
              <h3 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                <TrendingUp className="w-7 h-7 text-indigo-500" />
                Personalized Recommendations
              </h3>
              <div className="space-y-4">
                {prediction.recommendations.map((rec, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border-2 ${getPriorityColor(rec.priority)} transition-all hover:shadow-lg`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-3xl">{rec.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-lg">{rec.category}</h4>
                          <span className="text-xs font-bold px-3 py-1 rounded-full">
                            {rec.priority}
                          </span>
                        </div>
                        <p className="font-medium">{rec.message}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div className={`${darkMode ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl p-8 shadow-2xl backdrop-blur-sm border ${
            darkMode ? 'border-slate-700' : 'border-purple-100'
          }`}>
            <h3 className={`text-2xl font-bold mb-6 flex items-center gap-3 ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
              <Calendar className="w-7 h-7 text-indigo-500" />
              Sleep History
            </h3>
            {history.length === 0 ? (
              <div className="text-center py-12">
                <BarChart3 className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-slate-600' : 'text-gray-300'}`} />
                <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-gray-600'}`}>
                  No history yet. Make your first prediction!
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {history.map((entry, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border-2 ${
                      darkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-gray-50'
                    } transition-all hover:shadow-lg`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-gray-700'}`}>
                        {entry.date}
                      </span>
                      <span className={`px-4 py-1 rounded-full font-bold text-white bg-gradient-to-r ${getQualityColor(entry.prediction)}`}>
                        {entry.prediction}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className={`${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Sleep:</span>
                        <span className={`ml-2 font-bold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                          {entry.sleep_duration}h
                        </span>
                      </div>
                      <div>
                        <span className={`${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Exercise:</span>
                        <span className={`ml-2 font-bold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                          {entry.exercise_duration}m
                        </span>
                      </div>
                      <div>
                        <span className={`${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Stress:</span>
                        <span className={`ml-2 font-bold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                          {entry.stress_level}/10
                        </span>
                      </div>
                      <div>
                        <span className={`${darkMode ? 'text-slate-400' : 'text-gray-500'}`}>Score:</span>
                        <span className={`ml-2 font-bold ${darkMode ? 'text-slate-200' : 'text-gray-800'}`}>
                          {entry.health_score}/100
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`${darkMode ? 'bg-slate-900/50' : 'bg-white/80'} backdrop-blur-lg border-t ${
        darkMode ? 'border-slate-700' : 'border-purple-200'
      } mt-12`}>
        <div className="max-w-7xl mx-auto px-6 py-6 text-center">
          <p className={`${darkMode ? 'text-slate-400' : 'text-gray-600'} font-medium`}>
            Sleep Quality Predictor © 2026 | Powered by Machine Learning
          </p>
        </div>
      </footer>
    </div>
  );
};

export default SleepQualityPredictor;