import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
    const { protectedApi, logout } = useAuth();
    const [helloMessage, setHelloMessage] = useState('Loading...');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHello = async () => {
            try {
                // GET /api/user/hello
                const response = await protectedApi.get('/api/user/hello');
                setHelloMessage(response.data);
            } catch (error) {
                console.error("Failed to fetch hello message:", error);
                setHelloMessage(`Error: ${error.response?.data || 'Could not connect to API.'}`);
            } finally {
                setLoading(false);
            }
        };

        fetchHello();
    }, [protectedApi]);

    return (
        <div className="page-container">
            <h2>User Dashboard (Protected Route)</h2>
            <p className="api-info">**Authenticated API Test:** <code>GET /api/user/hello</code> </p>
            <p>This project is currently in development. Login, Signup and FIle upload APIs are working perfectly fine.</p>
            
            <div className="card">
                <h3>Backend Response:</h3>
                <p style={{ fontWeight: 'bold', fontSize: '1.2em' }}>
                    {loading ? 'Testing authentication...' : helloMessage}
                </p>
            </div>

            <button onClick={logout} style={{ marginTop: '20px' }}>
                Logout
            </button>
        </div>
    );
}

export default Dashboard;