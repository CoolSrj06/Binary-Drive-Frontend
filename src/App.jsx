import { useState } from 'react'
import './App.css'
import { useAuth } from './context/AuthContext'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import FileUpload from './pages/FileUpload'

function App() {
    const { isAuthenticated, logout } = useAuth()
    const [currentPage, setCurrentPage] = useState('dashboard')

    const renderAuthenticatedPage = () => {
        switch (currentPage) {
            case 'upload':
                return <FileUpload />
            case 'dashboard':
            default:
                return <Dashboard />
        }
    }

    const Nav = ({ currentPage, setCurrentPage }) => (
        <nav className="main-nav">
            <h1>BinaryDrive Frontend</h1>
            <ul>
                <li>
                    <button 
                        className={currentPage === 'dashboard' ? 'active' : ''}
                        onClick={() => setCurrentPage('dashboard')}
                    >
                        Dashboard
                    </button>
                </li>
                <li>
                    <button 
                        className={currentPage === 'upload' ? 'active' : ''}
                        onClick={() => setCurrentPage('upload')}
                    >
                        File Upload
                    </button>
                </li>
            </ul>
            <button onClick={logout} style={{ marginLeft: 'auto' }}>
                Logout
            </button>
        </nav>
    )

    if (!isAuthenticated) {
        return (
            <div className="App-container">
                <Auth onAuthSuccess={() => setCurrentPage('dashboard')} />
                <p className="read-the-docs" style={{ marginTop: '50px' }}>
                    Register and login to access the file vault.
                </p>
            </div>
        )
    }

    return (
        <>
            <Nav currentPage={currentPage} setCurrentPage={setCurrentPage} />
            <div className="content">
                {renderAuthenticatedPage()}
            </div>
        </>
    )
}

export default App