import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LazyMotion } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';
import '@fontsource-variable/manrope';
import '@fontsource-variable/inter';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import './styles/index.css';

const root = document.documentElement;

// Animation features load on demand. If they fail to load, `no-anim` makes every element visible (see index.css).
const loadFeatures = () =>
  import('./animations/features.js')
    .then((r) => { root.classList.add('anim-ready'); return r.default; })
    .catch(() => { root.classList.add('no-anim'); return {}; });
setTimeout(() => { if (!root.classList.contains('anim-ready')) root.classList.add('no-anim'); }, 4000);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <LazyMotion features={loadFeatures} strict>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <App />
          <Analytics />
        </BrowserRouter>
      </LazyMotion>
    </HelmetProvider>
  </React.StrictMode>
);
