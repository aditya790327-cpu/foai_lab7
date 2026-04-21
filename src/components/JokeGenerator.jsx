import React, { useState } from 'react';

const JokeGenerator = () => {
    const [joke, setJoke] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchJoke = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            if (!response.ok) throw new Error('Failed to fetch joke');
            const data = await response.json();
            setJoke(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>😂 Joke Generator</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn-primary" onClick={fetchJoke}>
                        {joke ? 'Next Joke' : 'Get Joke'}
                    </button>
                </div>
            </div>

            <div className="card-content">
                {loading && (
                    <div className="loader-overlay">
                        <div className="spinner"></div>
                    </div>
                )}

                {error && <p className="error-message">⚠️ {error}</p>}

                {joke ? (
                    <div className="joke-container">
                        <p className="joke-setup">"{joke.setup}"</p>
                        <p className="joke-punchline">{joke.punchline}</p>
                    </div>
                ) : (
                    !loading && !error && <p className="placeholder-text">Ready for a laugh? Click the button!</p>
                )}
            </div>
        </div>
    );
};

export default JokeGenerator;
