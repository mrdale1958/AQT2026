// the client-side entry point for webpack, 
// where we “hydrate” the HTML rendered on the server-side.
import { ConfigProvider } from './ConfigContext';
import AQTTable from './components/Table.jsx';
import './index.css';
import reportWebVitals from './reportWebVitals';
import React from 'react';
import { createRoot } from 'react-dom/client';
const container = document.getElementById('aqttable');
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(
  <ConfigProvider>
  <AQTTable />
  </ConfigProvider>
);
//root.render(<React.StrictMode>
//  <AQTTable />
//</React.StrictMode>);
////

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
