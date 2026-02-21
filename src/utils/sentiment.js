// Basic local sentiment analysis (keyword-based)

const keywords = {
  stress: ['stress', 'overwhelmed', 'deadline', 'exam', 'fail', 'pressure', 'burnout', 'busy', 'workload', 'burdened', 'hectic', 'frantic', 'struggling', 'too much'],
  anxious: ['anxious', 'worried', 'panic', 'nervous', 'scared', 'dread', 'fret', 'uneasy', 'tense', 'apprehensive', 'shaking', 'heart racing', 'fear', 'terrified'],
  calm: ['relax', 'peace', 'calm', 'breathe', 'meditate', 'quiet', 'sleep', 'rest', 'serene', 'tranquil', 'mindful', 'content', 'steady', 'soft'],
  sad: ['sad', 'depressed', 'lonely', 'cry', 'hopeless', 'tired', 'exhausted', 'gloomy', 'miserable', 'heartbroken', 'hurt', 'pain', 'empty', 'unhappy', 'low'],
  happy: ['happy', 'joy', 'excited', 'good', 'great', 'love', 'proud', 'accomplished', 'wonderful', 'fantastic', 'amazing', 'brilliant', 'grateful', 'blessed', 'thriving']
};

export const analyzeSentiment = (text, voiceEmotion = null) => {
  const lowerText = text.toLowerCase();
  const scores = {
    stress: 0,
    anxious: 0,
    calm: 0,
    sad: 0,
    happy: 0
  };

  const negations = ['not', "don't", "isn't", "aren't", "wasn't", "weren't", 'never', 'no', 'without'];

  Object.keys(keywords).forEach(category => {
    keywords[category].forEach(word => {
      const index = lowerText.indexOf(word);
      if (index !== -1) {
        // Check for negation words immediately preceding this word
        const wordsBefore = lowerText.substring(Math.max(0, index - 20), index).split(/\s+/);
        const hasNegation = wordsBefore.some(w => negations.includes(w.trim()));

        if (hasNegation) {
          if (category === 'happy' || category === 'calm') {
            scores['sad'] += 1.5; // "Not happy" -> Sad
          } else {
            // "Not sad" -> neutral/calm (minor weight)
            scores['calm'] += 0.5;
          }
        } else {
          scores[category]++;
        }
      }
    });
  });

  // Incorporate voice emotion if available
  if (voiceEmotion && voiceEmotion.emotion) {
    const voiceWeight = voiceEmotion.confidence / 100 || 0.5;
    const emotionMap = {
      'stressed': 'stress',
      'excited': 'happy',
      'sad': 'sad',
      'calm': 'calm'
    };

    const mappedEmotion = emotionMap[voiceEmotion.emotion];
    if (mappedEmotion && scores[mappedEmotion] !== undefined) {
      scores[mappedEmotion] += voiceWeight * 2;
    }
  }

  // Calculate dominant emotion
  let dominant = 'neutral';
  let maxScore = 0;

  Object.entries(scores).forEach(([emotion, score]) => {
    if (score > maxScore) {
      maxScore = score;
      dominant = emotion;
    }
  });

  // Simple logic to determine if intervention is needed
  // If stress, sad, or anxious score is high, recommend intervention
  const criticalMoods = scores.stress + scores.sad + scores.anxious;
  const positiveMoods = scores.happy + scores.calm;
  const needsIntervention = criticalMoods > 0 && criticalMoods >= positiveMoods;

  return {
    scores,
    dominant,
    needsIntervention
  };
};
