import React, { useState } from 'react';

const DogFinder = () => {
    const [dog, setDog] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchDog = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            if (!response.ok) throw new Error('Failed to fetch dog image');
            const data = await response.json();
            setDog(data.message);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const extractBreed = (url) => {
        if (!url) return '';
        const parts = url.split('/');
        const breedIdx = parts.indexOf('breeds') + 1;
        return parts[breedIdx].split('-').reverse().join(' ');
    };

    const copyToClipboard = () => {
        if (dog) {
            navigator.clipboard.writeText(dog);
            alert('Image URL copied to clipboard!');
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>🐶 Dog Finder</h2>
                <button className="btn-primary" onClick={fetchDog}>Get Dog</button>
            </div>

            <div className="card-content">
                {loading && (
                    <div className="loader-overlay">
                        <div className="spinner"></div>
                    </div>
                )}

                {error && <p className="error-message">⚠️ {error}</p>}

                {dog ? (
                    <>
                        <img src={dog} alt="Random Dog" className="dog-image" />
                        <h3 className="breed-badge">{extractBreed(dog)}</h3>
                        <button className="btn-secondary" style={{ marginTop: '1rem', width: '100%' }} onClick={copyToClipboard}>
                            📋 Copy Image URL
                        </button>
                    </>
                ) : (
                    !loading && !error && <p className="placeholder-text">Click "Get Dog" to find a furry friend!</p>
                )}
            </div>
        </div>
    );
};

export default DogFinder;
