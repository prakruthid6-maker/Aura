import React, { useState, useEffect, useRef } from 'react';

const BubbleGame = ({ onClose }) => {
    const canvasRef = useRef(null);
    const [score, setScore] = useState(0);
    const [gameStarted, setGameStarted] = useState(false);
    const [gameEnded, setGameEnded] = useState(false);
    const [timeLeft, setTimeLeft] = useState(30);
    const bubblesRef = useRef([]);
    const particlesRef = useRef([]);
    const requestRef = useRef();
    const startTimeRef = useRef();

    // Bubble Colors (Pastel)
    const bubbleColors = [
        'rgba(205, 180, 219, 0.45)', // Purple
        'rgba(255, 175, 204, 0.45)', // Pink
        'rgba(189, 224, 254, 0.45)', // Blue
        'rgba(162, 210, 255, 0.45)', // Light Blue
        'rgba(181, 234, 215, 0.45)'  // Mint
    ];

    const createBubble = (width, height, isInitial = false) => {
        const radius = 25 + Math.random() * 25;
        return {
            x: Math.random() * (width - radius * 2) + radius,
            y: Math.random() * (height - radius * 2) + radius,
            targetRadius: radius,
            currentRadius: isInitial ? radius : 0,
            vx: (Math.random() - 0.5) * 1.4,
            vy: (Math.random() - 0.5) * 1.4,
            wobble: Math.random() * Math.PI * 2,
            color: bubbleColors[Math.floor(Math.random() * bubbleColors.length)],
            isPopping: false,
            popAnimation: 0, // 0 to 1
            replacementDone: false
        };
    };

    const createParticles = (x, y, color) => {
        for (let i = 0; i < 10; i++) {
            particlesRef.current.push({
                x,
                y,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                radius: Math.random() * 3 + 1,
                color,
                life: 1.0,
                decay: 0.02 + Math.random() * 0.02
            });
        }
    };

    const startGame = () => {
        setScore(0);
        setGameStarted(true);
        setGameEnded(false);
        setTimeLeft(30);
        startTimeRef.current = Date.now();
        particlesRef.current = [];
    };

    const gameLoop = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const { width, height } = canvas;

        const elapsed = (Date.now() - startTimeRef.current) / 1000;
        const remaining = Math.max(0, 30 - Math.floor(elapsed));
        setTimeLeft(remaining);

        if (remaining <= 0) {
            setGameEnded(true);
            return;
        }

        // Clear with slight trail effect
        ctx.fillStyle = '#FAF9F6'; // Default background color
        ctx.fillRect(0, 0, width, height);

        // Update and draw Particles
        particlesRef.current = particlesRef.current.filter(p => p.life > 0);
        particlesRef.current.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.98;
            p.vy *= 0.98;
            p.life -= p.decay;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color.replace(/[\d\.]+\)$/g, `${p.life * 0.5})`);
            ctx.fill();
        });

        // Update and draw Bubbles
        bubblesRef.current.forEach((bubble, index) => {
            if (bubble.isPopping) {
                bubble.popAnimation += 0.15;
                if (bubble.popAnimation >= 1 && !bubble.replacementDone) {
                    bubble.replacementDone = true;
                    bubblesRef.current[index] = createBubble(width, height);
                }
            } else {
                // Growth effect
                if (bubble.currentRadius < bubble.targetRadius) {
                    bubble.currentRadius += 2;
                }

                // Floating movement
                bubble.wobble += 0.04;
                bubble.x += bubble.vx + Math.sin(bubble.wobble) * 0.3;
                bubble.y += bubble.vy + Math.cos(bubble.wobble) * 0.3;

                // Soft Bounce
                if (bubble.x < bubble.currentRadius || bubble.x > width - bubble.currentRadius) bubble.vx *= -1;
                if (bubble.y < bubble.currentRadius || bubble.y > height - bubble.currentRadius) bubble.vy *= -1;
            }

            // Draw Bubble
            const drawRadius = bubble.isPopping
                ? bubble.currentRadius * (1 + bubble.popAnimation * 0.5)
                : bubble.currentRadius;
            const drawOpacity = bubble.isPopping ? (1 - bubble.popAnimation) : 1;

            if (drawOpacity > 0) {
                ctx.beginPath();
                ctx.arc(bubble.x, bubble.y, drawRadius, 0, Math.PI * 2);
                ctx.fillStyle = bubble.color.replace(/[\d\.]+\)$/g, `${drawOpacity * 0.45})`);
                ctx.fill();

                ctx.strokeStyle = `rgba(255, 255, 255, ${drawOpacity * 0.7})`;
                ctx.lineWidth = 2;
                ctx.stroke();

                // Reflection Shine
                ctx.beginPath();
                ctx.arc(bubble.x - drawRadius / 3, bubble.y - drawRadius / 3, drawRadius / 4, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${drawOpacity * 0.3})`;
                ctx.fill();
            }
        });

        requestRef.current = requestAnimationFrame(gameLoop);
    };

    const handleCanvasClick = (e) => {
        if (!gameStarted || gameEnded) return;

        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) * (canvas.width / rect.width);
        const mouseY = (e.clientY - rect.top) * (canvas.height / rect.height);

        // Check for hits from top to bottom (last drawn is top)
        for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
            const bubble = bubblesRef.current[i];
            if (bubble.isPopping) continue;

            const dist = Math.sqrt((mouseX - bubble.x) ** 2 + (mouseY - bubble.y) ** 2);

            if (dist < bubble.currentRadius) {
                setScore(prev => prev + 10);
                createParticles(bubble.x, bubble.y, bubble.color);
                bubble.isPopping = true;
                break; // Only pop one bubble per click
            }
        }
    };

    useEffect(() => {
        if (gameStarted && !gameEnded) {
            const canvas = canvasRef.current;
            if (canvas) {
                bubblesRef.current = Array.from({ length: 12 }, () => createBubble(canvas.width, canvas.height, true));
                requestRef.current = requestAnimationFrame(gameLoop);
            }
        }
        return () => cancelAnimationFrame(requestRef.current);
    }, [gameStarted, gameEnded]);

    if (gameEnded) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', animation: 'fadeIn 0.6s cubic-bezier(0.23, 1, 0.32, 1)' }}>
                <div style={{ fontSize: '4.5rem', marginBottom: '20px' }}>🫧</div>
                <h2 style={{ fontFamily: 'var(--font-hand)', fontSize: '2.2rem', color: 'hsl(var(--primary))' }}>Gently Done.</h2>
                <p style={{ fontSize: '1.2rem', margin: '15px 0', opacity: 0.8 }}>You mindfully popped <strong>{score / 10}</strong> bubbles.</p>
                <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '35px' }}>
                    <button onClick={startGame} className="btn-primary" style={{ padding: '14px 40px' }}>Try Again</button>
                    <button onClick={onClose} style={{ padding: '14px 30px', background: 'transparent', border: '1px solid var(--divider)', borderRadius: '50px', cursor: 'pointer', fontWeight: '600' }}>Close</button>
                </div>
            </div>
        );
    }

    if (!gameStarted) {
        return (
            <div style={{ padding: '40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ fontSize: '5.5rem', animation: 'float 4s ease-in-out infinite' }}>🫧</div>
                <h2 style={{ fontFamily: 'var(--font-hand)', fontSize: '2.4rem', color: 'hsl(var(--primary))' }}>Bubble Breathing</h2>
                <p style={{ color: 'hsl(var(--text-muted))', maxWidth: '380px', lineHeight: '1.7', fontSize: '1.05rem' }}>
                    A quiet space to let go. Tap the drifting bubbles and visualize each one as a passing thought or tension leaving your body.
                </p>
                <button onClick={startGame} className="btn-primary" style={{ padding: '16px 50px', fontSize: '1.15rem', marginTop: '15px', boxShadow: '0 10px 25px rgba(220, 180, 240, 0.4)' }}>Begin Softly</button>
                <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-muted))', fontStyle: 'italic', marginTop: '10px' }}>30 seconds of calm • Tap to pop</p>
                <style>{`
                    @keyframes float {
                        0%, 100% { transform: translateY(0) rotate(0deg) scale(1); }
                        50% { transform: translateY(-20px) rotate(8deg) scale(1.05); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '20px', animation: 'fadeIn 0.8s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', background: 'linear-gradient(90deg, rgba(255,255,255,0.7), rgba(255,255,255,0.3))', padding: '12px 25px', borderRadius: '40px', backdropFilter: 'blur(10px)', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                <span style={{ color: 'hsl(var(--primary))', fontWeight: '800', fontSize: '1.1rem', letterSpacing: '0.5px' }}>SCORE: {score}</span>
                <span style={{ color: timeLeft < 10 ? '#ff5f5f' : 'hsl(var(--text-muted))', fontWeight: '800', fontSize: '1.2rem', fontFamily: 'monospace' }}>{timeLeft >= 10 ? '0:' : '0:0'}{timeLeft}</span>
            </div>
            <canvas
                ref={canvasRef}
                width={500}
                height={400}
                onClick={handleCanvasClick}
                style={{
                    background: '#FAF9F6',
                    borderRadius: '28px',
                    border: '1px solid rgba(205, 180, 219, 0.2)',
                    cursor: 'pointer',
                    width: '100%',
                    height: 'auto',
                    aspectRatio: '5/4',
                    boxShadow: '0 15px 45px rgba(0,0,0,0.05), inset 0 0 40px rgba(0,0,0,0.01)',
                    transition: 'all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1)'
                }}
            />
        </div>
    );
};

export default BubbleGame;
