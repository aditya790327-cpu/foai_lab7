import React, { useState } from 'react';

const JsonPlaceholder = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts');
            if (!response.ok) throw new Error('Failed to fetch posts');
            const data = await response.json();
            setPosts(data.slice(0, 5)); // Get first 5 posts
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h2>📝 Posts Explorer</h2>
                <button className="btn-primary" onClick={fetchPosts}>Load Posts</button>
            </div>

            <div className="card-content">
                {loading && (
                    <div className="loader-overlay">
                        <div className="spinner"></div>
                    </div>
                )}

                {error && <p className="error-message">⚠️ {error}</p>}

                {posts.length > 0 ? (
                    <div className="posts-list">
                        {posts.map(post => (
                            <div key={post.id} className="post-card">
                                <h4 className="post-title">{post.id}. {post.title}</h4>
                                <p className="post-body">{post.body.substring(0, 80)}...</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    !loading && !error && <p className="placeholder-text">Click "Load Posts" to fetch dummy data.</p>
                )}
            </div>
        </div>
    );
};

export default JsonPlaceholder;
