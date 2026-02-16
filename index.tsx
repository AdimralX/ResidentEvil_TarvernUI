import React from 'react';
import ReactDOM from 'react-dom/client';
import { waitUntil } from 'async-wait-until';
import App from './App';
import './index.css';

async function prepareMessageFrame() {
  try {
    await waitGlobalInitialized('Mvu');
    await waitUntil(() => _.has(getVariables({ type: 'message' }), 'stat_data'), { timeout: 1500, interval: 100 });
  } catch (error) {
    console.warn('[biohazard] MVU not ready, rendering with local state.', error);
  }
}

function mountApp() {
  const rootElement = document.getElementById('app');
  if (!rootElement) {
    throw new Error('Could not find root element to mount to');
  }

  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

$(() => {
  void (async () => {
    await prepareMessageFrame();
    mountApp();
  })();
});
