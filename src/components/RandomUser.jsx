import React, { useState } from 'react';

const RandomUser = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchUser = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://randomuser.me/api/');
            if (!response.ok) throw new Error('Failed to fetch user');
            const data = await response.json();
            setUser(data.results[0]);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>👤 Random User</h2>
                <button className="btn-primary" onClick={fetchUser}>Get User</button>
            </div>

            <div className="card-content">
                {loading && (
                    <div className="loader-overlay">
                        <div className="spinner"></div>
                    </div>
                )}

                {error && <p className="error-message">⚠️ {error}</p>}

                {user ? (
                    <div className="user-profile">
                        <img src={user.picture.large} alt={user.name.first} className="user-avatar" />
                        <h3 className="user-name">{user.name.first} {user.name.last}</h3>
                        <p className="user-detail">📧 {user.email}</p>
                        <p className="user-detail">📍 {user.location.country}</p>
                        <div style={{ margin: '1rem 0', width: '100%', borderTop: '1px solid rgba(255,255,255,0.1)' }}></div>
                        <p className="user-detail">🎂 Age: {user.dob.age}</p>
                        <p className="user-detail">📞 {user.phone}</p>
                    </div>
                ) : (
                    !loading && !error && <p className="placeholder-text">Meet someone new! Click "Get User".</p>
                )}
            </div>
        </div>
    );
};

export default RandomUser;
