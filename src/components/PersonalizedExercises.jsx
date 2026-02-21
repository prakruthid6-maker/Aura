import React, { useState, useEffect } from 'react';
import { getExercise } from '../utils/exercises';

const PersonalizedExercises = ({ mood, onSaveToDiary }) => {
    const [exercise, setExercise] = useState('');
    const [response, setResponse] = useState('');
    const [isDone, setIsDone] = useState(false);
    const [isThinking, setIsThinking] = useState(false);
    const [analysisResult, setAnalysisResult] = useState('');

    useEffect(() => {
        if (mood) {
            const selectedExercise = getExercise(mood);
            setExercise(selectedExercise);
            setIsDone(false);
            setResponse('');
            setAnalysisResult('');
            setIsThinking(false);
        }
    }, [mood]);

    const getMoodConfig = (mood) => {
        switch (mood) {
            case 'happy': return { bg: '#E0F2E9', color: '#1B5E20', icon: '✨', label: 'Boost your joy' };
            case 'neutral': return { bg: '#F5F5F5', color: '#424242', icon: '🔍', label: 'Gentle reflection' };
            case 'stress': return { bg: '#FFEBEE', color: '#C62828', icon: '📝', label: 'Release tension' };
            case 'sad': return { bg: '#E3F2FD', color: '#1565C0', icon: '💙', label: 'Self-care moment' };
            case 'anxious': return { bg: '#FFF3E0', color: '#E65100', icon: '🌬️', label: 'Ground yourself' };
            case 'calm': return { bg: '#E8F5E9', color: '#2E7D32', icon: '🌿', label: 'Hold the peace' };
            default: return { bg: '#F5F5F5', color: '#424242', icon: '✨', label: 'Reflection' };
        }
    };

    const config = getMoodConfig(mood);

    const handleMarkDone = () => {
        if (!response.trim()) return;

        setIsThinking(true);

        // Simulate analysis delay
        setTimeout(() => {
            if (onSaveToDiary) {
                const result = onSaveToDiary(exercise, response);
                if (result) {
                    const moodLabel = result.dominant === 'neutral' ? 'balanced' : result.dominant;
                    setAnalysisResult(`Aura noticed a ${moodLabel} tone in your reflection. Processing this in detail is a great step for your growth.`);
                }
            }
            setIsThinking(false);
            setIsDone(true);
        }, 1500);
    };

    if (!exercise) return null;

    return (
        <div className="exercise-card fade-in" style={{
            background: config.bg,
            padding: '20px',
            borderRadius: '15px',
            marginTop: '20px',
            border: `2px solid ${config.color}20`,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            position: 'relative'
        }}>
            {/* "Why is this here?" Help Tooltip */}
            <div
                title={`Aura suggests this ${config.label} to help you process your current ${mood} mood.`}
                style={{
                    position: 'absolute',
                    top: '15px',
                    right: '15px',
                    fontSize: '0.9rem',
                    cursor: 'help',
                    opacity: 0.5
                }}
            >
                ❓
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '10px'
            }}>
                <span style={{ fontSize: '1.5rem' }}>{config.icon}</span>
                <h4 style={{
                    color: config.color,
                    margin: 0,
                    fontWeight: '600',
                    fontSize: '1.1rem'
                }}>
                    Coping Exercise
                </h4>
            </div>

            <p style={{
                color: config.color,
                fontSize: '0.95rem',
                lineHeight: '1.4',
                marginBottom: '15px',
                fontWeight: '600'
            }}>
                {exercise}
            </p>

            {!isDone ? (
                <>
                    <textarea
                        value={response}
                        onChange={(e) => setResponse(e.target.value)}
                        placeholder="Write your reflection here..."
                        style={{
                            width: '100%',
                            minHeight: '80px',
                            padding: '12px',
                            borderRadius: '10px',
                            border: `1px solid ${config.color}30`,
                            background: 'rgba(255,255,255,0.6)',
                            fontSize: '0.9rem',
                            fontFamily: 'var(--font-body)',
                            resize: 'none',
                            marginBottom: '12px',
                            outline: 'none',
                            transition: 'border-color 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = config.color}
                        onBlur={(e) => e.target.style.borderColor = `${config.color}30`}
                    />
                    <button
                        onClick={handleMarkDone}
                        disabled={isThinking || !response.trim()}
                        className="btn-primary"
                        style={{
                            background: config.color,
                            width: '100%',
                            padding: '12px',
                            borderRadius: '10px',
                            color: 'white',
                            fontWeight: '600',
                            fontSize: '0.95rem',
                            border: 'none',
                            cursor: response.trim() ? 'pointer' : 'not-allowed',
                            opacity: response.trim() ? 1 : 0.6
                        }}
                    >
                        {isThinking ? 'Aura is thinking...' : 'Mark as Done ✓'}
                    </button>
                    <p style={{
                        margin: '8px 0 0 0',
                        fontSize: '0.75rem',
                        opacity: 0.6,
                        textAlign: 'center',
                        color: config.color
                    }}>
                        Your note will be saved to your diary
                    </p>
                </>
            ) : (
                <div style={{
                    textAlign: 'center',
                    padding: '10px',
                    background: 'rgba(255,255,255,0.7)',
                    borderRadius: '10px',
                    color: config.color,
                    fontWeight: '600',
                    animation: 'fadeIn 0.3s ease-out'
                }}>
                    <div style={{ fontSize: '1.2rem', marginBottom: '8px' }}>🎉</div>
                    <p style={{ margin: '0 0 10px 0', fontSize: '0.95rem' }}>Great job on completing this!</p>
                    <p style={{
                        margin: 0,
                        fontSize: '0.85rem',
                        fontWeight: '400',
                        fontStyle: 'italic',
                        lineHeight: '1.4'
                    }}>
                        {analysisResult}
                    </p>
                </div>
            )}
        </div>
    );
};

export default PersonalizedExercises;
