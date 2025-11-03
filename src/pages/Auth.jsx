import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Auth({ onAuthSuccess }) {
    const { login, API_BASE_URL } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ 
        username: '', password: '', firstName: '', secondName: '', email: '' 
    });
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setLoading(true);

        if (isLogin) {
            const result = await login(formData.username, formData.password);
            if (result.success) {
                onAuthSuccess();
            } else {
                setMessage(result.message || "Login failed. Check credentials.");
            }
        } else {
            // Sign Up Logic (POST /api/auth/signup)
            try {
                const signupData = {
                    username: formData.username,
                    password: formData.password,
                    firstName: formData.firstName,
                    secondName: formData.secondName,
                    email: formData.email,
                };
                const response = await fetch(`${API_BASE_URL}/api/auth/signup`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(signupData),
                });

                if (response.ok) {
                    setMessage("Registration successful! You can now log in.");
                    setIsLogin(true); // Switch to login after successful registration
                } else {
                    const errorText = await response.text();
                    setMessage(`Registration failed: ${errorText}`);
                }
            } catch (error) {
                setMessage(`Network error: ${error.message}`);
            }
        }
        setLoading(false);
    };

    return (
        <div className="card auth-container">
            <h2>{isLogin ? 'Login' : 'Sign Up'}</h2>
            <p className="api-info">
                **API Endpoint:** <code>/api/auth/{isLogin ? 'login' : 'signup'}</code>
            </p>
            <form onSubmit={handleSubmit}>
                <input name="username" type="text" placeholder="Username" required value={formData.username} onChange={handleChange} />
                {!isLogin && (
                    <>
                        <input name="firstName" type="text" placeholder="First Name" required value={formData.firstName} onChange={handleChange} />
                        <input name="secondName" type="text" placeholder="Last Name" required value={formData.secondName} onChange={handleChange} />
                        <input name="email" type="email" placeholder="Email" required value={formData.email} onChange={handleChange} />
                    </>
                )}
                <input name="password" type="password" placeholder="Password" required value={formData.password} onChange={handleChange} />
                
                <button type="submit" disabled={loading}>
                    {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
                </button>
            </form>
            <p className="message-box">{message}</p>
            <button className="secondary" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Login'}
            </button>
        </div>
    );
}

export default Auth;