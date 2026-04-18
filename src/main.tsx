import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';

import { Provider } from 'react-redux';
import store from './tools/store/index.ts';
import Router from './App.tsx';
import "../src/assets/styles/style.scss"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <Router/>
    </Provider>
  </StrictMode>,
)
