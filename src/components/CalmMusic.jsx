import React, { useState } from 'react';

const musicTracks = {
    instrumental: { label: 'Soft Instrumental', id: 'DWcJFNfaw9c', icon: '🎸' },
    lofi: { label: 'Lo-fi Focus', id: 'lTRiuFIWV54', icon: '🎧' },
    nature: { label: 'Nature Sounds', id: 'eKFTSSKCzWA', icon: '🍃' },
    piano: { label: 'Piano Calm', id: '1ZYbU82GVz4', icon: '🎹' },
    meditation: { label: 'Deep Zen', id: '6p_mK_WfT6I', icon: '🧘' }
};

const CalmMusic = ({ onClose }) => {
    const [currentTrack, setCurrentTrack] = useState(null);

    return (
        <div style={{
            background: 'hsl(var(--card-bg))',
            borderRadius: '16px',
            padding: '20px',
            border: '2px solid hsl(var(--primary) / 0.2)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
            width: '100%',
            maxWidth: '400px',
            animation: 'fadeIn 0.3s ease-out'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'hsl(var(--primary))' }}>🎵 Calm Music</h3>
                {onClose && <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '10px' }}>
                {Object.entries(musicTracks).map(([key, track]) => (
                    <button
                        key={key}
                        onClick={() => setCurrentTrack(track.id)}
                        style={{
                            padding: '12px 10px',
                            background: currentTrack === track.id ? 'hsl(var(--primary) / 0.1)' : 'white',
                            border: currentTrack === track.id ? '2px solid hsl(var(--primary))' : '1px solid var(--divider)',
                            borderRadius: '12px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '5px',
                            transition: 'all 0.2s'
                        }}
                    >
                        <span style={{ fontSize: '1.5rem' }}>{track.icon}</span>
                        <span style={{ fontSize: '0.75rem', fontWeight: '600', textAlign: 'center' }}>{track.label}</span>
                    </button>
                ))}
            </div>

            {currentTrack && (
                <div style={{ marginTop: '20px', borderRadius: '12px', overflow: 'hidden', height: '180px' }}>
                    <iframe
                        key={currentTrack}
                        src={`https://www.youtube.com/embed/${currentTrack}?autoplay=1`}
                        title="Calm Music"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            )}
        </div>
    );
};

export default CalmMusic;
export { musicTracks };
