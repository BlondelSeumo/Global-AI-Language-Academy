import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App';
import './styles.css';
import {initialize} from './backend';
void initialize().finally(()=>createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>));
