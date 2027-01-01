import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter as Router} from 'react-router-dom';
import { WindowProvider } from './pages/context/WindowSize';
import CartContextFun from './pages/context/CartContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <WindowProvider>
      <CartContextFun>
      <Router>
        <App />
      </Router>
      </CartContextFun>
    </WindowProvider>
  </React.StrictMode>
);