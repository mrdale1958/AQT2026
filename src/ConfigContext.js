// filepath: /Volumes/2025Sandisk2T/aqt_cra2022/src/ConfigContext.js
import React, { createContext } from 'react';

const config = {
  osd: {
    showNavigationControl: false,
    prefixUrl: "css/seadragon_images/",
    visibilityRatio: 1.0,
    constrainDuringPan: true
  },
  redRibbonImgSrc: "https://upload.wikimedia.org/wikipedia/commons/6/64/Red_Ribbon.svg",
  blockCount: 6000,
  namesUrl: "all.json",
  // ...other config values

  navButtons: [
    { key: 'about', className: 'aboutBtn', route: 'ABOUT', labelKey: 'about' },
    { key: 'explore', className: 'exploreBtn', route: 'EXPLORE', labelKey: 'explore' },
    { key: 'names', className: 'namesBtn', route: 'NAMES', labelKey: 'names' },
    { key: 'stories', className: 'storiesBtn', route: 'STORIES', labelKey: 'stories' }
  ],
  homeButton: {
    icon: '/assets/images/icons/AIDS_Quilt_Touch_homebutton_112924.png',
    route: 'AQTTable',
    homeAlt: 'Home',
  },
  aboutSectionsOrder: ["FACTS", "HISTORY", "CREDITS"],
};

export const ConfigContext = createContext(config);

export const ConfigProvider = ({ children }) => (
  <ConfigContext.Provider value={config}>
    {children}
  </ConfigContext.Provider>
);