import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PatientApp from './patient/PatientApp.jsx';
import Portal from './portal/Portal.jsx';
import { Toasts } from './lib/ui.jsx';
import { ErrorBoundary } from './lib/ErrorBoundary.jsx';
import { resetProgress } from './patient/state.js';
import './styles.css';

createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/optometrist" element={<ErrorBoundary home="/optometrist"><Portal /></ErrorBoundary>} />
        <Route path="/optometrist/p/:id" element={<ErrorBoundary home="/optometrist"><Portal /></ErrorBoundary>} />
        <Route path="/optometrist/analytics" element={<ErrorBoundary home="/optometrist"><Portal view="analytics" /></ErrorBoundary>} />
        <Route path="/optometrist/centres" element={<ErrorBoundary home="/optometrist"><Portal view="centres" /></ErrorBoundary>} />
        <Route path="*" element={<ErrorBoundary onReset={resetProgress}><PatientApp /></ErrorBoundary>} />
      </Routes>
      <Toasts />
    </BrowserRouter>
  </React.StrictMode>,
);
