import { analyzeSentiment } from './sentiment';

// Friend-like diary responses based on mood & context
const exercises = {
    anxious: "Try this: Breathe in for 4s, hold for 4s, exhale for 4s. 🌬️",
    stress: "Suggestion: Set a timer for 5 mins and focus on just one thing. ⏱️",
    sad: "Gentle thought: Treat yourself with the same kindness you'd show a friend. 💙",
    happy: "Idea: Write down three things you're grateful for right now. 🌟"
};

// --- CARE MODE: Risk Detection ---
const riskKeywords = [
    'end it all', 'kill myself', 'want to die', 'no reason to live',
    'better off dead', 'can\'t go on', 'suicide', 'self harm', 'self-harm',
    'hurt myself', 'give up on life', 'no point in living', 'don\'t want to be here',
    'want to disappear', 'hopeless', 'nothing matters anymore', 'end my life'
];

export const detectRisk = (text) => {
    const lower = text.toLowerCase();
    return riskKeywords.some(keyword => lower.includes(keyword));
};

export const careResponses = [
    "I'm really glad you told me. You're not alone. 💙\nYour safety matters. Let's take this one small step at a time.",
    "Thank you for trusting me with this. What you're feeling is valid. 💙\nYou don't have to face this alone. Let's take a breath together.",
    "I hear you, and I'm here with you right now. 💙\nYour wellbeing matters more than anything. Let's slow down together."
];

// 4. Intent Detection to steer conversation
const detectIntent = (text) => {
    const lower = text.toLowerCase();

    // Off-topic / Factual / Entertainment requests
    const offTopicKeywords = [
        'joke', 'fact', 'weather', 'news', 'code', 'politics', 'sports',
        'who is', 'what is', 'where is', 'when did', 'how many', 'capital of',
        'who are you', 'what are you', 'pm of', 'president of', 'prime minister',
        'tell me about', 'search for'
    ];

    // Check for app-related features (Aura, Garden, Achievements, etc.)
    const appKeywords = ['aura', 'garden', 'achievement', 'streak', 'insight', 'diary', 'journal', 'music', 'song', 'listen'];
    const isAppRelated = appKeywords.some(w => lower.includes(w));

    // Check if the input looks like a factual question rather than a personal reflection
    const looksLikeFactualQuestion = (lower.startsWith('who') || lower.startsWith('what') || lower.startsWith('when') || lower.startsWith('where') || lower.startsWith('how')) &&
        !lower.includes(' i ') && !lower.includes(' my ') && !lower.includes(' me ') && !isAppRelated;

    if ((offTopicKeywords.some(w => lower.includes(w)) && !isAppRelated) || looksLikeFactualQuestion) return 'off_topic';
    if (isAppRelated) return 'app_feature';

    // General activities (sharing an event without explicit emotion)
    const generalKeywords = ['watched', 'ate', 'went', 'played', 'read', 'cooked', 'saw', 'visited', 'bought'];
    if (generalKeywords.some(w => lower.includes(w))) return 'general_activity';

    return 'emotional';
};

// Start of generateAuraResponse
// eslint-disable-next-line no-unused-vars
export const generateAuraResponse = (text, mood, userContext, history = []) => {
    const intent = detectIntent(text);
    const lowerText = text.toLowerCase();

    // Handle Off-topic
    if (intent === 'off_topic') {
        const offTopicResponses = [
            "I'm here to support your mental wellbeing and journaling, not for general facts. Would you like to talk about your day?",
            "That's outside my focus! I'm your self-reflection companion. How are you feeling right now?",
            "I'm specialized in helping you navigate your thoughts and feelings. Shall we get back to your reflection?"
        ];
        return offTopicResponses[Math.floor(Math.random() * offTopicResponses.length)];
    }

    // Handle App Features
    if (intent === 'app_feature') {
        if (lowerText.includes('garden')) {
            return "Aura's Garden is a visual representation of your growth! 🌿 Every time you journal or complete an exercise, your garden grows from a small seed into a mighty tree. It's a reminder of the beautiful consistency you're building.";
        }
        if (lowerText.includes('insight')) {
            return "AI Insights analyze your entries to help you spot patterns in your mood. 📊 It's like having a mirror for your mind, showing you what brings you joy and what might be causing stress.";
        }
        if (lowerText.includes('music') || lowerText.includes('song') || lowerText.includes('listen')) {
            return "I have a collection of calming tracks to help you relax! 🎵 [SHOW_MUSIC]\n\nYou can also find these in the sidebar menu (tap the 🪷 icon) under 'Calm Music'.";
        }
        return "I'm Aura, your AI journaling companion. I'm here to help you reflect, grow your garden, and navigate your emotions with empathy. 💙";
    }

    // 1. Reflective Listening Keyword Extraction
    // Filter out very short words and common stop words to find a "theme"
    const stopWords = ['about', 'doing', 'feeling', 'think', 'thought', 'going', 'really', 'just', 'today', 'wanted', 'share', 'listen', 'listen to'];
    const words = text.split(/\s+/)
        .map(w => w.replace(/[.,!?]/g, '').toLowerCase())
        .filter(w => w.length > 4 && !stopWords.includes(w));
    const reflectionKeyword = words.length > 0 ? words[Math.floor(Math.random() * words.length)] : null;

    // Handle General Activity (Steer to emotion)
    if (intent === 'general_activity' && mood === 'neutral') {
        const generalResponses = [
            `It sounds like ${reflectionKeyword ? 'focusing on ' + reflectionKeyword : 'that activity'} was a significant part of your day. How did it make you feel?`,
            `Thanks for sharing that with me. What was the most meaningful part of ${reflectionKeyword ? reflectionKeyword : 'your experience'}?`,
            `It's good to note these moments. Did ${reflectionKeyword ? reflectionKeyword : 'that'} leave you feeling rested or energized?`
        ];
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
    }

    // 2. Empathic Templates with optional reflection
    const empathyPool = {
        sad: [
            `I'm really glad you shared this path with me. Your feelings about ${reflectionKeyword || 'what happened'} are so valid. 💙`,
            `That sounds like a heavy burden to carry. I'm sitting here with you.`,
            `It's okay to not be okay right now. What would help you feel even a tiny bit lighter?`,
            `I hear the pain in your words. You are being very brave by being honest about this.`
        ],
        anxious: [
            `I can feel the tension in this moment. Let's take it one step at a time, starting with ${reflectionKeyword || 'here'}. 🌬️`,
            `You're safe in this space. What's one small thing about ${reflectionKeyword || 'your day'} that you can control?`,
            `That sounds overwhelming to navigate. Your worries matter, but they don't have to define your whole day.`,
            `I'm here. Breathe with me. We can look at ${reflectionKeyword || 'this'} together when you're ready.`
        ],
        stress: [
            `That's an incredible amount to manage. It's no wonder you're feeling the weight of ${reflectionKeyword || 'everything'}.`,
            `I hear how hard you're working. What's one small boundary you could set for yourself today?`,
            `You're doing your absolute best with a lot on your plate. What can we let go of for just five minutes?`,
            `Take a pause. You've handle so much already. ${reflectionKeyword ? 'This ' + reflectionKeyword : 'Your progress'} is still worth noticing.`
        ],
        happy: [
            `I love the energy in this entry! What's the best part about ${reflectionKeyword || 'your day'}? ✨`,
            `Your joy is radiant! Hold onto this feeling—you've earned it.`,
            `This is wonderful to hear! What's something you want to remember most about ${reflectionKeyword || 'this experience'}?`,
            `I'm so happy for you! It sounds like ${reflectionKeyword || 'this'} really brought a smile to your face.`
        ],
        neutral: [
            `Thank you for trusting me with these thoughts. What else are you noticing about ${reflectionKeyword || 'your day'}?`,
            `I'm listening. It's interesting to hear about ${reflectionKeyword || 'your experience'}. How does it sit with you?`,
            `What's one thing you learned or felt deeply today?`,
            `I'm here for you, no matter what's on your mind.`
        ],
        calm: [
            `This peaceful energy is so centering. What's working well for you regarding ${reflectionKeyword || 'your current space'}?`,
            `I'm glad you're in such a grounded space. What are you most grateful for in ${reflectionKeyword || 'this moment'}?`,
            `This sounds incredibly serene. What's helping you maintain this steady feeling?`,
            `Beautiful. Let's carry this stillness forward together.`
        ]
    };

    const moodResponses = empathyPool[mood] || empathyPool.neutral;
    let baseResponse = moodResponses[Math.floor(Math.random() * moodResponses.length)];

    // 3. Context Awareness (Refined injection)
    if (userContext) {
        const lowerContext = userContext.toLowerCase();
        if ((lowerContext.includes('student') || lowerContext.includes('study')) && (mood === 'stress' || mood === 'anxious')) {
            baseResponse += " Being a student is often much harder than people realize.";
        } else if (lowerContext.includes('work') && (mood === 'stress')) {
            baseResponse += " Work pressure can feel relentless sometimes. Please remember to breathe.";
        } else if (lowerContext.includes('parent') && (mood === 'stress' || mood === 'sad')) {
            baseResponse += " Parenting is a journey of both love and limits. You're doing enough.";
        }
    }

    // 4. Exercise Suggestion (Inline)
    if (exercises[mood]) {
        baseResponse += ` ${exercises[mood]}`;
    }

    return baseResponse;
};

// --- Storage Logic ---

export const getConversations = () => {
    return JSON.parse(localStorage.getItem('aura_journal_conversations') || '[]');
};

export const saveMessage = (role, text) => {
    const conversations = getConversations();
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD

    let todayEntry = conversations.find(c => c.date === today);

    if (!todayEntry) {
        todayEntry = { date: today, messages: [] };
        conversations.unshift(todayEntry); // Add to beginning (newest first)
    }

    todayEntry.messages.push({ role, text, timestamp: new Date().toISOString() });

    // Store updated conversations
    localStorage.setItem('aura_journal_conversations', JSON.stringify(conversations));

    // Cleanup old entries
    cleanupOldConversations();
};

export const cleanupOldConversations = () => {
    const conversations = getConversations();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const cutoffDate = thirtyDaysAgo.toISOString().split('T')[0];

    const filtered = conversations.filter(c => c.date >= cutoffDate);

    if (filtered.length !== conversations.length) {
        localStorage.setItem('aura_journal_conversations', JSON.stringify(filtered));
    }
};

export const clearTodayConversation = () => {
    const conversations = getConversations();
    const today = new Date().toISOString().split('T')[0];
    const filtered = conversations.filter(c => c.date !== today);
    localStorage.setItem('aura_journal_conversations', JSON.stringify(filtered));
}

export const saveExerciseToDiary = (exerciseType, userResponse) => {
    // 1. Save User's entry to the diary
    saveMessage('user', `[Completed ${exerciseType}]\n${userResponse}`);

    // 2. AI Analysis of the reflection
    const analysis = analyzeSentiment(userResponse);
    const mood = analysis.dominant;

    // Extract a theme word
    const words = userResponse.split(/\s+/).filter(w => w.length > 5);
    const theme = words.length > 0 ? words[Math.floor(Math.random() * words.length)].replace(/[.,!?]/g, '').toLowerCase() : 'reflection';

    // 3. Generate Analytical Empathic Response
    let reply = "";

    if (mood === 'sad' || mood === 'stress' || mood === 'anxious') {
        reply = `I've analyzed your reflection on ${theme}. It's clear that you're working through some heavy emotions, but focusing on this exercise is a powerful step in your healing. Proud of you. 💙`;
    } else if (mood === 'happy' || mood === 'calm') {
        reply = `Your thoughts about ${theme} carry a very positive energy! It's wonderful to see how this exercise helped you tap into that ${mood} headspace. Keep holding onto that. ✨`;
    } else {
        reply = `Thank you for sharing your thoughts on ${theme}. Taking the time to process this in detail is exactly what helps your mind recover and grow. 🌿`;
    }

    // Save Aura's reply slightly delayed
    setTimeout(() => {
        saveMessage('aura', reply);
    }, 500);

    return analysis; // Return for potential UI use
};
