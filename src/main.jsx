import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'normalize.css';
import { BrowserRouter , Route, Routes, Navigate} from 'react-router-dom'
import Dashboard from './components/dashboard/Dashboard.jsx';

createRoot(document.getElementById('root')).render(
  <App></App>
)
