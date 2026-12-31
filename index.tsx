import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { firstPage } from './lib/motion';
import { repairMissingParts } from './lib/repair';
import './styles/fonts.css';
import './styles/base.css';
import './styles/manga.css';
import './styles/pages.css';
import './styles/sections.css';
import './styles/reader.css';
import './styles/story.css';
import './styles/motion.css';
import './styles/arabic.css';

repairMissingParts();

const root = document.getElementById('root')!;
const app = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>;

// A built page arrives already drawn, so React only wakes it up. During development, or on an unknown address, it draws.
if (root.dataset.path === (location.pathname.replace(/\/$/, '') || '/')) {
  firstPage.path = location.pathname;
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
