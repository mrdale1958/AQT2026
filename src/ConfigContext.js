// filepath: /Volumes/2025Sandisk2T/aqt_cra2022/src/ConfigContext.js
import React, { createContext } from 'react';

const config = {
  blockCount: 6000,
  namesUrl: "all.json",
  // ...other config values
};

export const ConfigContext = createContext(config);

export const ConfigProvider = ({ children }) => (
  <ConfigContext.Provider value={config}>
    {children}
  </ConfigContext.Provider>
);