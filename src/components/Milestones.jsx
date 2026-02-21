import React from 'react';

const Milestones = ({ totalEntries = 0, streak = 0 }) => {
    const milestones = [
        { id: 'first_entry', label: 'Seedling', icon: '🌱', requirement: 1, desc: 'Wrote your first entry' },
        { id: 'streak_3', label: 'Consistency', icon: '🔥', requirement: 3, type: 'streak', desc: '3-day journaling streak' },
        { id: 'entries_10', label: 'Reflector', icon: '💎', requirement: 10, desc: 'Reached 10 total entries' },
        { id: 'zen_master', label: 'Zen Master', icon: '🧘', requirement: 5, desc: 'Completed 5 exercises' }, // Generic check
    ];

    const achieved = milestones.filter(m => {
        if (m.type === 'streak') return streak >= m.requirement;
        return totalEntries >= m.requirement;
    });

    return (
        <div className="card fade-in" style={{ padding: '20px' }}>
            <h3 style={{ margin: '0 0 15px 0', fontFamily: 'var(--font-hand)', fontSize: '1.2rem' }}>Achievements</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {achieved.map(m => (
                    <div key={m.id} style={{
                        background: 'rgba(205, 180, 219, 0.1)',
                        border: '1px solid rgba(205, 180, 219, 0.3)',
                        borderRadius: '12px',
                        padding: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        width: '70px',
                        textAlign: 'center'
                    }} title={m.desc}>
                        <span style={{ fontSize: '1.5rem' }}>{m.icon}</span>
                        <span style={{ fontSize: '0.65rem', fontWeight: '700', marginTop: '4px' }}>{m.label}</span>
                    </div>
                ))}
                {achieved.length === 0 && (
                    <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', fontStyle: 'italic' }}>
                        Your first badge is waiting for you... ✨
                    </p>
                )}
            </div>
        </div>
    );
};

export default Milestones;
