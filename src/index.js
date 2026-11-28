import { createRoot } from 'react-dom/client';
import App from './app';
import './app.css';

// Mount the React application once into the root element in public/index.html.
createRoot(document.getElementById('root')).render(<App />);
