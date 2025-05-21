import React, { useState } from 'react';
import InfoBox from './InfoBox.jsx';
import facts from '../locales/en/aboutFacts.js';
import histories from '../locales/en/aboutHistories.js';
import credits from '../locales/en/aboutCredits.js';

const factsTitle = "About The AIDS Memorial Quilt";
const factsSubTitle = "as of Winter 2024";
const historiesTitle = "History of the AIDS Memorial Quilt";
const historiesSubTitle = "as of Winter 2024";
const creditsTitle = "AIDS Quilt Touch Team";
const creditsSubTitle = "";

const AboutPage = () => {
  const [infoblock, setInfoblock] = useState('FACTS');

  let info, title, subtitle, video;
  if (infoblock === 'FACTS') {
    info = facts;
    title = factsTitle;
    subtitle = factsSubTitle;
  } else if (infoblock === 'HISTORY') {
    info = histories;
    title = historiesTitle;
    subtitle = historiesSubTitle;
  } else if (infoblock === 'CREDITS') {
    info = credits;
    title = creditsTitle;
    subtitle = creditsSubTitle;
    video = '<iframe ... />';
  } else {
    info = [{ text: 'wtf' }];
    title = 'WTF';
    subtitle = 'sWTF';
  }

  return (
    <div id="about">
      <InfoBox info={info} title={title} subtitle={subtitle} video={video} />
      <div id="infobuttons">
        <button className="innerNaviBtn factsinner" onClick={() => setInfoblock('FACTS')}>FACTS</button>
        <button className="innerNaviBtn historyinner" onClick={() => setInfoblock('HISTORY')}>HISTORY</button>
        <button className="innerNaviBtn creditsinner" onClick={() => setInfoblock('CREDITS')}>CREDITS</button>
      </div>
    </div>
  );
};

export default AboutPage;