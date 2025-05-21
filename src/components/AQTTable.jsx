import React, { useState } from 'react';
//import ReactDOM from 'react-dom';
//import  InstructionsBox from './InstructionsBox.js';
//import  HistoriesBox from './HistoriesBox.js';
//import  AboutBox from './AboutBox.js';
//import  NamesBox from './NamesBox.js';
import  AboutPage from './AboutPage.jsx';
import  ExplorePage from './ExplorePage.jsx';
import  NamesPage from './NamesPage.jsx';
import  StoriesPage from './StoriesPage.jsx';
import FooterBox from './FooterBox.js';
import QuickFact from './QuickFact.js';



const AQTTable = () => {
  const [page, setPage] = useState('ABOUT');
  const [showQFp, setShowQFp] = useState(false);

  const handleClick = (newPage) => {
    setPage(newPage);
  };

  const toggleQF = () => {
    setShowQFp((prev) => !prev);
  };

  let content;
  if (page === 'NAMES') {
    content = <NamesPage />;
  } else if (page === 'ABOUT') {
    content = <AboutPage />;
  } else if (page === 'EXPLORE') {
    content = (
      <ExplorePage
        image={process.env.PUBLIC_URL + "pyramids/uber_quilt_100x65.dzi"}
      />
    );
  } else if (page === 'STORIES') {
    content = <StoriesPage />;
  } else {
    content = (
      <div id="innerMain">
        <div id="main_title" className="home">
          <span className="thick_title">AIDS</span>
          <span className="thick_title">QUILT</span>
          <span className="thin_title">TOUCH</span>
          <span>
            <img
              alt=""
              src="css/heididesigns/AQT_LA_TouchScreen_logo_v3-01.png"
              onClick={toggleQF}
              style={{ cursor: 'pointer' }}
            />
          </span>
          {showQFp ? <QuickFact /> : <div></div>}
        </div>
      </div>
    );
  }

  return (
    <div id="main">
      {content}
      <FooterBox className="footer" page={page} onClick={handleClick} />
    </div>
  );
};


export default AQTTable;

