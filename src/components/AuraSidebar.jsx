import React, { useState } from 'react';
import { getConversations } from '../utils/auraResponses';
import TrustedContactSettings from './TrustedContact';
import CalmMusic from './CalmMusic';

const AuraSidebar = ({ isOpen, onClose, onLogout, onTriggerExercise, isDarkMode, setIsDarkMode, currentUser }) => {
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    const [clearRange, setClearRange] = useState('today');

    if (!isOpen) return null;

    const exercises = [
        { id: 'breathing', name: 'Breathing Exercise', icon: '🌬️', description: 'Animated breathing guide' },
        { id: 'grounding', name: '5-4-3-2-1 Grounding', icon: '🧘', description: 'Sensory awareness technique' },
        { id: 'compassion', name: 'Self-Compassion Writing', icon: '💙', description: 'Kind words to yourself' },
        { id: 'breakdown', name: '5-Minute Task Breakdown', icon: '📝', description: 'Break overwhelming tasks' }
    ];

    const games = [
        { id: 'bubble', name: 'Bubble Breathing', icon: '🫧', description: 'Pop bubbles mindfully' },
        { id: 'focus', name: 'Focus Tap', icon: '🎯', description: 'Concentration game' },
        { id: 'color', name: 'Color Slow-Down', icon: '🎨', description: 'Calming color matching' }
    ];

    const handleClearChat = () => {
        const allConversations = getConversations();
        const todayStr = new Date().toISOString().split('T')[0];
        let filtered = [];

        if (clearRange === 'today') {
            filtered = allConversations.filter(c => c.date !== todayStr);
        } else if (clearRange === '7days') {
            const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
            filtered = allConversations.filter(c => c.date < sevenDaysAgo);
        } else if (clearRange === 'all') {
            filtered = [];
        }

        localStorage.setItem('aura_journal_conversations', JSON.stringify(filtered));
        setShowClearConfirm(false);
        window.location.reload();
    };

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={onClose}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0, 0, 0, 0.4)',
                    backdropFilter: 'blur(4px)',
                    zIndex: 2000,
                    animation: 'fadeIn 0.3s ease-out'
                }}
            />

            {/* Sidebar */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '320px',
                background: 'hsl(var(--card-bg))',
                boxShadow: '10px 0 30px rgba(0,0,0,0.1)',
                zIndex: 2001,
                display: 'flex',
                flexDirection: 'column',
                animation: 'slideInLeft 0.3s ease-out',
                borderRight: '1px solid var(--divider)'
            }}>
                {/* Header / User Info */}
                <div style={{
                    padding: '40px 25px 25px',
                    background: 'linear-gradient(135deg, rgba(205, 180, 219, 0.15), rgba(162, 210, 255, 0.15))',
                    borderBottom: '1px solid var(--divider)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                        <div style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            background: 'hsl(var(--primary))',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.5rem',
                            fontWeight: 'bold'
                        }}>
                            {currentUser?.name?.[0].toUpperCase()}
                        </div>
                        <div>
                            <h2 style={{ margin: 0, fontSize: '1.2rem', color: 'hsl(var(--primary))' }}>{currentUser?.name}</h2>
                            <p style={{ margin: 0, fontSize: '0.85rem', color: 'hsl(var(--text-muted))' }}>Aura Companion</p>
                        </div>
                    </div>
                </div>

                {/* Navigation Scroll Area */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '20px 15px' }}>

                    {/* Mode Toggle inside Sidebar */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '25px', padding: '0 10px' }}>
                        <button
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            style={{
                                flex: 1,
                                padding: '10px',
                                borderRadius: '12px',
                                border: '1px solid var(--divider)',
                                background: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '0.9rem',
                                fontWeight: '600'
                            }}
                        >
                            {isDarkMode ? '☀️ Day' : '🌙 Night'}
                        </button>
                        <button
                            onClick={() => {
                                window.dispatchEvent(new CustomEvent('open-counselors'));
                                onClose();
                            }}
                            style={{
                                flex: 1,
                                padding: '10px',
                                borderRadius: '12px',
                                border: '1px solid var(--divider)',
                                background: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '0.9rem',
                                fontWeight: '600'
                            }}
                        >
                            🏥 Help
                        </button>
                    </div>

                    <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'hsl(var(--text-muted))', padding: '0 10px 10px' }}>
                        🧘 Mental Exercises
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '25px' }}>
                        {exercises.map(ex => (
                            <button
                                key={ex.id}
                                onClick={() => { onTriggerExercise(ex.id); onClose(); }}
                                className="menu-item"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 15px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: 'transparent',
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                    width: '100%',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <span style={{ fontSize: '1.3rem' }}>{ex.icon}</span>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.95rem', color: 'hsl(var(--text-dark))' }}>{ex.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{ex.description}</div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'hsl(var(--text-muted))', padding: '0 10px 10px' }}>
                        🎮 Calm Games
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '25px' }}>
                        {games.map(game => (
                            <button
                                key={game.id}
                                onClick={() => { onTriggerExercise(game.id); onClose(); }}
                                className="menu-item"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    padding: '12px 15px',
                                    borderRadius: '12px',
                                    border: 'none',
                                    background: 'transparent',
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                    width: '100%',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <span style={{ fontSize: '1.3rem' }}>{game.icon}</span>
                                <div>
                                    <div style={{ fontWeight: '600', fontSize: '0.95rem', color: 'hsl(var(--text-dark))' }}>{game.name}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))' }}>{game.description}</div>
                                </div>
                            </button>
                        ))}
                        <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'hsl(var(--text-muted))', padding: '0 10px 10px' }}>
                            🎵 Calm Music
                        </h3>
                        <div style={{ padding: '0 10px', marginBottom: '25px' }}>
                            <CalmMusic />
                        </div>

                        {/* Settings / Controls Toggle */}
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            style={{
                                width: '100%',
                                padding: '15px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                background: 'transparent',
                                border: 'none',
                                borderTop: '1px solid var(--divider)',
                                cursor: 'pointer',
                                marginTop: '10px'
                            }}
                        >
                            <span style={{ fontWeight: '600', color: 'hsl(var(--text-muted))' }}>⚙️ Account & Settings</span>
                            <span>{showSettings ? '▾' : '▸'}</span>
                        </button>

                        {showSettings && (
                            <div style={{ padding: '10px', background: 'rgba(0,0,0,0.02)', borderRadius: '12px', marginTop: '5px' }}>
                                <h4 style={{ fontSize: '0.85rem', marginBottom: '10px' }}>Trusted Contact</h4>
                                <TrustedContactSettings />

                                <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid var(--divider)' }}>
                                    <h4 style={{ fontSize: '0.85rem', marginBottom: '10px' }}>Clear Data</h4>
                                    <div style={{ display: 'flex', gap: '5px', marginBottom: '10px' }}>
                                        {['today', '7days', 'all'].map(r => (
                                            <button
                                                key={r}
                                                onClick={() => setClearRange(r)}
                                                style={{
                                                    flex: 1, padding: '6px', borderRadius: '6px', fontSize: '0.75rem',
                                                    border: clearRange === r ? '1px solid #ff4b4b' : '1px solid var(--divider)',
                                                    background: clearRange === r ? 'rgba(255,75,75,0.1)' : 'white'
                                                }}
                                            >
                                                {r === 'all' ? 'Everything' : r}
                                            </button>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setShowClearConfirm(true)}
                                        style={{
                                            width: '100%', padding: '10px', borderRadius: '8px', background: '#ff4b4b',
                                            color: 'white', fontSize: '0.85rem', border: 'none', fontWeight: '600', cursor: 'pointer'
                                        }}
                                    >
                                        Clear History
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer / Logout */}
                    <div style={{ padding: '20px', borderTop: '1px solid var(--divider)' }}>
                        <button
                            onClick={() => setShowLogoutConfirm(true)}
                            style={{
                                width: '100%',
                                padding: '12px',
                                background: 'rgba(255,75,75,0.05)',
                                color: '#ff4b4b',
                                border: '1px solid rgba(255,75,75,0.1)',
                                borderRadius: '12px',
                                fontWeight: '600',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}
                        >
                            🚪 Logout
                        </button>
                    </div>

                    {/* Clear Confirm Modal */}
                    {showClearConfirm && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.4)', zIndex: 2005, display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div style={{ background: 'white', padding: '25px', borderRadius: '20px', maxWidth: '300px', textAlign: 'center' }}>
                                <h3>Are you sure?</h3>
                                <p>This will delete your selected reflections permanently.</p>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button onClick={handleClearChat} style={{ flex: 1, padding: '10px', background: '#ff4b4b', color: 'white', borderRadius: '10px', border: 'none' }}>Yes</button>
                                    <button onClick={() => setShowClearConfirm(false)} style={{ flex: 1, padding: '10px', background: 'var(--divider)', borderRadius: '10px', border: 'none' }}>No</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Logout confirm modal */}
                    {showLogoutConfirm && (
                        <div style={{
                            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'rgba(0,0,0,0.4)', zIndex: 2005, display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div style={{ background: 'white', padding: '25px', borderRadius: '20px', maxWidth: '300px', textAlign: 'center' }}>
                                <h3>Log out?</h3>
                                <div style={{ display: 'flex', gap: '10px' }}>
                                    <button onClick={() => { onLogout(); onClose(); }} style={{ flex: 1, padding: '10px', background: '#ff4b4b', color: 'white', borderRadius: '10px', border: 'none' }}>Logout</button>
                                    <button onClick={() => setShowLogoutConfirm(false)} style={{ flex: 1, padding: '10px', background: 'var(--divider)', borderRadius: '10px', border: 'none' }}>Stay</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                <style>{`
                @keyframes slideInLeft {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(0); }
                }
                .menu-item:hover {
                    background: rgba(205, 180, 219, 0.1) !important;
                    transform: translateX(5px);
                }
            `}</style>
            </div>
        </>
    );
};

export default AuraSidebar;
