import React from 'react';

const AuraGarden = ({ streak = 0, totalEntries = 0 }) => {
    // Determine plant growth based on total entries
    const getPlantStage = () => {
        if (totalEntries === 0) return '🌱';
        if (totalEntries < 5) return '🌿';
        if (totalEntries < 10) return '🪴';
        if (totalEntries < 20) return '🌻';
        return '🌳';
    };

    const getStatusMessage = () => {
        if (totalEntries === 0) return "Start journaling to plant your first seed.";
        if (totalEntries < 5) return "Your garden is starting to sprout!";
        if (totalEntries < 10) return "Look at those leaves! You're doing great.";
        if (totalEntries < 20) return "Your garden is blooming beautifully.";
        return "You've grown a mighty forest of mindfulness!";
    };

    return (
        <div className="card fade-in garden-card" style={{
            background: 'linear-gradient(135deg, rgba(181, 234, 215, 0.1), rgba(162, 210, 255, 0.1))',
            border: '1px solid rgba(181, 234, 215, 0.3)',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '200px',
            textAlign: 'center',
            padding: '20px'
        }}>
            <div className="tape-strip" style={{ top: '-10px', left: '20px', background: 'rgba(181, 234, 215, 0.4)' }}></div>

            <div style={{ fontSize: '4rem', marginBottom: '10px', filter: 'drop-shadow(0 0 10px rgba(181, 234, 215, 0.5))' }}>
                {getPlantStage()}
            </div>

            <h3 style={{ margin: '0 0 8px 0', fontFamily: 'var(--font-hand)', fontSize: '1.4rem' }}>Aura's Garden</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'hsl(var(--text-muted))', maxWidth: '200px' }}>
                {getStatusMessage()}
            </p>

            <div style={{
                marginTop: '15px',
                padding: '4px 12px',
                background: 'rgba(181, 234, 215, 0.2)',
                borderRadius: '50px',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#2E7D32'
            }}>
                🌲 {totalEntries} Life Points
            </div>

            {/* Decorative grass elements */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '10px', background: '#B5EAD7', opacity: 0.3 }}></div>
        </div>
    );
};

export default AuraGarden;
