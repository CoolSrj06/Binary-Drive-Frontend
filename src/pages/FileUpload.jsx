import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function FileUpload() {
    const { protectedApi } = useAuth();
    const [selectedFile, setSelectedFile] = useState(null);
    const [uploadMessage, setUploadMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
        setUploadMessage('');
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!selectedFile) {
            setUploadMessage('Please select a file first.');
            return;
        }

        setLoading(true);
        setUploadMessage('Uploading...');
        
        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            // POST /api/files/upload
            const response = await protectedApi.post('/api/files/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setUploadMessage(`Success: ${response.data}`);
        } catch (error) {
            console.error("File upload failed:", error);
            setUploadMessage(`Upload Failed: ${error.response?.data || 'Server error or file rejected.'}`);
        } finally {
            setLoading(false);
            setSelectedFile(null); // Clear file input
            document.getElementById('file-input').value = null;
        }
    };

    return (
        <div className="page-container">
            <h2>Secure File Upload</h2>
            <p className="api-info">
                **Protected API Endpoint:** <code>POST /api/files/upload</code>
            </p>
            <p>This tests the entire authenticated file storage service (requires the backend to be running).</p>
            <p> The API connected to file upload service converts files to SHA256 which ensures that duplicate file if upload are not stored in database, but a reference is created.</p>
            <p>The aim of this feature is the save database from storing redundant files.</p>
            <form onSubmit={handleUpload} className="card">
                <input 
                    type="file" 
                    id="file-input"
                    onChange={handleFileChange} 
                    style={{ marginBottom: '20px' }}
                />
                
                <button type="submit" disabled={loading || !selectedFile}>
                    {loading ? 'Uploading...' : 'Upload File'}
                </button>
            </form>
            
            <p className="message-box" style={{ marginTop: '15px' }}>
                {uploadMessage}
            </p>
        </div>
    );
}

export default FileUpload;