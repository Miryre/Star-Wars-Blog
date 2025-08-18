import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { StarWarsProvider } from './context/StarWarsContext';
import { Router } from './components/routes';  // ← Fixed this line
import App from './components/App';

const Main = () => {
    return (
        <React.StrictMode>  
            <StarWarsProvider> 
                <Router>
                    <App />
                </Router>
            </StarWarsProvider>
        </React.StrictMode>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Main />)