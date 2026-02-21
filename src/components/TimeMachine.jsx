import React, { useMemo } from 'react';

const TimeMachine = ({ journalEntries = [] }) => {
    const memory = useMemo(() => {
        if (journalEntries.length < 2) return null;

        // Find an entry from at least 7 days ago
        const pastDate = new Date();
        pastDate.setDate(pastDate.getDate() - 7);

        const oldEntries = journalEntries.filter(e => new Date(e.date) < pastDate);
        if (oldEntries.length === 0) return null;

        // Randomly pick one
        return oldEntries[Math.floor(Math.random() * oldEntries.length)];
    }, [journalEntries]);

    if (!memory) return null;

    const memoryDate = new Date(memory.date).toLocaleDateString(undefined, {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div className="card fade-in" style={{
            background: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(205, 180, 219, 0.3)',
            padding: '20px',
            position: 'relative'
        }}>
            <h3 style={{ margin: '0 0 10px 0', fontFamily: 'var(--font-hand)', fontSize: '1.2rem', color: 'hsl(var(--primary))' }}>
                🔮 Reflection Time Machine
            </h3>
            <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', margin: '0 0 10px 0' }}>
                On {memoryDate}, you wrote:
            </p>
            <div style={{
                fontFamily: 'var(--font-body-hand)',
                fontSize: '1rem',
                lineHeight: '1.4',
                color: 'hsl(var(--text-dark))',
                fontStyle: 'italic',
                padding: '10px',
                background: 'rgba(255, 255, 255, 0.3)',
                borderRadius: '8px'
            }}>
                "{memory.text.length > 150 ? memory.text.slice(0, 150) + '...' : memory.text}"
            </div>
            <p style={{ marginTop: '12px', fontSize: '0.8rem', color: 'hsl(var(--primary))', fontWeight: '600' }}>
                A lot has changed since then. You're growing every day. 💙
            </p>
        </div>
    );
};

export default TimeMachine;
