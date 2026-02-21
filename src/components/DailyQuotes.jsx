import React, { useMemo } from 'react';

const quotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { text: "Your speed doesn't matter, forward is forward.", author: "Unknown" },
    { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
    { text: "May your choices reflect your hopes, not your fears.", author: "Nelson Mandela" },
    { text: "Small steps in the right direction can turn out to be the biggest step of your life.", author: "Unknown" },
    { text: "You are enough just as you are.", author: "Meghan Markle" },
    { text: "Every day may not be good, but there is something good in every day.", author: "Alice Morse Earle" },
    { text: "You are capable of amazing things.", author: "Unknown" },
    { text: "Grow through what you go through.", author: "Unknown" }
];

const DailyQuotes = () => {
    const quote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);

    return (
        <div className="card fade-in" style={{
            padding: '40px 60px',
            background: 'linear-gradient(135deg, rgba(255, 218, 224, 0.15), rgba(162, 210, 255, 0.15))',
            border: '1px solid rgba(162, 210, 255, 0.3)',
            textAlign: 'center',
            position: 'relative',
            marginTop: '40px',
            minHeight: '180px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div className="tape-strip" style={{ top: '-10px', left: '10%', background: 'rgba(255, 183, 178, 0.4)' }}></div>
            <div className="tape-strip" style={{ top: '-10px', right: '10%', background: 'rgba(162, 210, 255, 0.4)' }}></div>


            <p style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '1.8rem',
                lineHeight: '2.5rem',
                color: '#6d597a',
                margin: '10px 0',
                fontStyle: 'italic',
                maxWidth: '800px'
            }}>
                "{quote.text}"
            </p>
            <p style={{
                fontFamily: 'var(--font-body-hand)',
                fontSize: '1.1rem',
                fontWeight: 'bold',
                color: 'hsl(var(--primary))',
                margin: '10px 0 0 0'
            }}>
                — {quote.author}
            </p>
        </div>
    );
};

export default DailyQuotes;
