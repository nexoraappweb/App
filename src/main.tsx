import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './app/App'
import { CartProvider } from './features/cart'
import { ContentProvider } from './features/content'
import './styles/index.css'
createRoot(document.getElementById('root')!).render(<HashRouter><ContentProvider><CartProvider><App /></CartProvider></ContentProvider></HashRouter>)
