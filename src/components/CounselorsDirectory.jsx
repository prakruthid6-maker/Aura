import React, { useState, useEffect } from 'react';

const counselorsData = [
    {
        id: 9,
        name: 'Mysore Mental Health Center',
        specialty: 'Clinical Psychology',
        phone: '0821-2444444',
        email: 'info@mysurementalhealth.com',
        address: 'Jayalakshmipuram',
        city: 'Mysuru',
        state: 'Karnataka',
        lat: 12.3168,
        lon: 76.6346,
        available: 'Mon-Sat, 9am-6pm'
    },
    {
        id: 1,
        name: 'NIMHANS Helpline',
        specialty: 'Mental Health & Neurology',
        phone: '080-46110007',
        email: 'help@nimhans.ac.in',
        address: 'Hosur Road, Lakkasandra, Wilson Garden',
        city: 'Bangalore',
        state: 'Karnataka',
        lat: 12.9431,
        lon: 77.5970,
        available: '24/7'
    },
    {
        id: 6,
        name: 'Parivarthan',
        specialty: 'Counselling & Training',
        phone: '080-65333344',
        email: 'parivarthan_blr@yahoo.com',
        address: 'Indiranagar, Bangalore',
        city: 'Bangalore',
        state: 'Karnataka',
        lat: 12.9784,
        lon: 77.6408,
        available: 'Mon-Fri, 10am-5pm'
    },
    {
        id: 7,
        name: 'Sahai Helpline',
        specialty: 'Emotional Support',
        phone: '080-25497777',
        email: 'sahaihelpline@gmail.com',
        address: 'Kalyan Nagar, Bangalore',
        city: 'Bangalore',
        state: 'Karnataka',
        lat: 13.0232,
        lon: 77.6384,
        available: 'Daily, 10am-8pm'
    },
    {
        id: 9,
        name: 'Mysore Mental Health Center',
        specialty: 'Clinical Psychology',
        phone: '0821-2444444',
        email: 'info@mysurementalhealth.com',
        address: 'Jayalakshmipuram',
        city: 'Mysuru',
        state: 'Karnataka',
        lat: 12.3168,
        lon: 76.6346,
        available: 'Mon-Sat, 9am-6pm'
    },
    {
        id: 10,
        name: 'Asha Kirana Hospital',
        specialty: 'Counselling & Rehabilitation',
        phone: '0821-2488888',
        email: 'contact@ashakirana.org',
        address: 'Hebbal Industrial Area',
        city: 'Mysuru',
        state: 'Karnataka',
        lat: 12.3526,
        lon: 76.6191,
        available: '24/7'
    },
    {
        id: 11,
        name: 'Vivekananda Memorial Hospital',
        specialty: 'Psychiatric Care',
        phone: '0821-2455555',
        email: 'vmh@svym.org.in',
        address: 'Sargur (near Mysuru)',
        city: 'Mysuru',
        state: 'Karnataka',
        lat: 12.0125,
        lon: 76.4025,
        available: 'Daily, 8am-8pm'
    }
];

const CounselorsDirectory = ({ onClose }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [userLocation, setUserLocation] = useState(null);
    const [counselors, setCounselors] = useState(counselorsData);
    const [status, setStatus] = useState('idle'); // idle | loading | found | denied

    const getDistance = (lat1, lon1, lat2, lon2) => {
        const R = 6371;
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) ** 2;
        return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    const handleDetectLocation = () => {
        if (!navigator.geolocation) {
            setStatus('denied');
            return;
        }
        setStatus('loading');
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setUserLocation({ lat: latitude, lon: longitude });

                const sorted = [...counselorsData].map(c => ({
                    ...c,
                    distance: Math.round(getDistance(latitude, longitude, c.lat, c.lon))
                })).sort((a, b) => a.distance - b.distance);

                setCounselors(sorted);
                setStatus('found');
            },
            () => {
                setStatus('denied');
            }
        );
    };

    const filteredCounselors = counselors.filter(c => {
        const query = searchQuery.toLowerCase();
        const cityLower = c.city.toLowerCase();
        const nameLower = c.name.toLowerCase();
        const specialtyLower = c.specialty.toLowerCase();
        const stateLower = c.state.toLowerCase();

        // Support variations: Mysore -> Mysuru
        const isMysoreQuery = query.includes('mysor') || query.includes('mysuru');
        const isMysoreCity = cityLower.includes('mysuru') || cityLower.includes('mysore');

        let cityMatch = cityLower.includes(query);
        if (isMysoreQuery && isMysoreCity) cityMatch = true;

        return nameLower.includes(query) ||
            cityMatch ||
            specialtyLower.includes(query) ||
            stateLower.includes(query);
    });

    return (
        <div className="fade-in" style={{
            background: 'hsl(var(--card-bg))',
            borderRadius: '24px',
            boxShadow: '0 15px 50px rgba(0,0,0,0.15)',
            width: '100%',
            maxWidth: '800px',
            margin: '20px auto',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '2px solid hsl(var(--primary) / 0.1)',
            maxHeight: '85vh'
        }}>
            {/* Header */}
            <div style={{
                padding: '24px 32px',
                background: 'linear-gradient(135deg, #e0f2f1 0%, #e8eaf6 100%)',
                borderBottom: '1px solid rgba(0,0,0,0.05)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <div>
                    <h2 style={{
                        margin: 0,
                        fontFamily: 'var(--font-hand)',
                        fontSize: '2rem',
                        color: 'hsl(var(--primary))'
                    }}>
                        📍 Professional Support
                    </h2>
                    <p style={{ margin: '4px 0 0 0', color: '#666', fontSize: '0.9rem' }}>
                        Find counselors and helplines near your location
                    </p>
                </div>
                {onClose && (
                    <button onClick={onClose} style={{
                        background: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '40px',
                        height: '40px',
                        cursor: 'pointer',
                        fontSize: '1.2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                    }}>✕</button>
                )}
            </div>

            {/* Controls */}
            <div style={{
                padding: '20px 32px',
                background: 'white',
                borderBottom: '1px solid #eee',
                display: 'flex',
                gap: '16px',
                flexWrap: 'wrap',
                alignItems: 'center'
            }}>
                <div style={{ flex: 1, position: 'relative', minWidth: '250px' }}>
                    <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }}>🔍</span>
                    <input
                        type="text"
                        placeholder="Search by name, city, or specialty..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '12px 12px 12px 40px',
                            borderRadius: '12px',
                            border: '1px solid #ddd',
                            fontSize: '0.95rem',
                            outline: 'none',
                            transition: 'border-color 0.2s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = 'hsl(var(--primary))'}
                        onBlur={(e) => e.target.style.borderColor = '#ddd'}
                    />
                </div>

                <button
                    onClick={handleDetectLocation}
                    disabled={status === 'loading'}
                    style={{
                        padding: '12px 24px',
                        background: status === 'found' ? 'hsl(var(--primary))' : 'white',
                        color: status === 'found' ? 'white' : 'hsl(var(--primary))',
                        border: `2px solid hsl(var(--primary))`,
                        borderRadius: '12px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'all 0.2s'
                    }}
                >
                    {status === 'loading' ? '⌛ Searching...' : '📍 Use My Location'}
                </button>
            </div>

            {/* Counselors List */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '24px 32px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                gap: '20px',
                background: '#f9fbfb'
            }}>
                {filteredCounselors.length > 0 ? (
                    filteredCounselors.map(c => (
                        <div key={c.id} className="counselor-card" style={{
                            background: 'white',
                            borderRadius: '20px',
                            padding: '20px',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
                            border: '1px solid #eee',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px',
                            transition: 'transform 0.2s, box-shadow 0.2s'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#333' }}>{c.name}</h3>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        background: 'hsl(var(--primary) / 0.1)',
                                        color: 'hsl(var(--primary))',
                                        padding: '2px 8px',
                                        borderRadius: '50px',
                                        fontWeight: '600',
                                        marginTop: '4px',
                                        display: 'inline-block'
                                    }}>
                                        {c.specialty}
                                    </span>
                                </div>
                                {c.distance !== undefined && (
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '1.1rem', fontWeight: '700', color: 'hsl(var(--primary))' }}>
                                            {c.distance} km
                                        </div>
                                        <div style={{ fontSize: '0.7rem', color: '#999' }}>away</div>
                                    </div>
                                )}
                            </div>

                            <div style={{ fontSize: '0.9rem', color: '#666' }}>
                                <div style={{ marginBottom: '4px' }}>📍 {c.address}, {c.city}</div>
                                <div>🕒 {c.available}</div>
                            </div>

                            <div style={{
                                display: 'flex',
                                gap: '10px',
                                marginTop: '8px',
                                borderTop: '1px solid #f0f0f0',
                                paddingTop: '15px'
                            }}>
                                <a href={`tel:${c.phone.replace(/[-\s]/g, '')}`} style={{
                                    flex: 1,
                                    padding: '10px',
                                    background: 'hsl(var(--primary))',
                                    color: 'white',
                                    borderRadius: '10px',
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px'
                                }}>
                                    📞 Call
                                </a>
                                <a href={`mailto:${c.email}`} style={{
                                    flex: 1,
                                    padding: '10px',
                                    background: 'white',
                                    color: 'hsl(var(--primary))',
                                    border: '1.5px solid hsl(var(--primary))',
                                    borderRadius: '10px',
                                    textAlign: 'center',
                                    textDecoration: 'none',
                                    fontSize: '0.9rem',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '6px'
                                }}>
                                    📧 Email
                                </a>
                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.name + ' ' + c.address + ' ' + c.city)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        width: '42px',
                                        height: '42px',
                                        background: '#f0f0f0',
                                        color: '#666',
                                        borderRadius: '10px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        textDecoration: 'none'
                                    }}
                                    title="View on Maps"
                                >
                                    🗺️
                                </a>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{
                        gridColumn: '1 / -1',
                        textAlign: 'center',
                        padding: '40px',
                        color: '#999',
                        fontFamily: 'var(--font-hand)',
                        fontSize: '1.2rem'
                    }}>
                        No counselors found matching your search. 😔
                    </div>
                )}
            </div>

            {/* Footer */}
            <div style={{
                padding: '16px 32px',
                background: 'white',
                borderTop: '1px solid #eee',
                fontSize: '0.8rem',
                color: '#999',
                display: 'flex',
                justifyContent: 'space-between'
            }}>
                <span>Emergency? Please call 112 or local emergency services.</span>
                <span>Data stored locally • Respecting your privacy</span>
            </div>

            <style>{`
                .counselor-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 8px 25px rgba(0,0,0,0.1);
                }
                .fade-in {
                    animation: modalFadeIn 0.5s ease-out forwards;
                }
                @keyframes modalFadeIn {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default CounselorsDirectory;
