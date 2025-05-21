import React, { useState, useContext } from 'react';
import InfoBox from './InfoBox.jsx';
import facts from '../locales/en/aboutFacts.js';
import histories from '../locales/en/aboutHistories.js';
import credits from '../locales/en/aboutCredits.js';
import aboutSections from '../locales/en/aboutSections.json';
import { ConfigContext } from '../ConfigContext';

const infoMap = {
  FACTS: facts,
  HISTORY: histories,
  CREDITS: credits
};

const AboutPage = () => {
  const { aboutSectionsOrder } = useContext(ConfigContext);
  const [infoblock, setInfoblock] = useState(aboutSectionsOrder[0] || 'FACTS');

  const section = aboutSections[infoblock] || {};
  const info = infoMap[infoblock] || [{ text: 'wtf' }];
  const video = infoblock === 'CREDITS' ? '<iframe ... />' : undefined;
 
  return (
    <div id="about">
      <InfoBox
        info={info}
        title={section.title || 'WTF'}
        subtitle={section.subtitle || 'sWTF'}
        video={video}
      />
      <div id="infobuttons">
        {aboutSectionsOrder.map(key => (
          <button
            key={key}
            className={`innerNaviBtn ${key.toLowerCase()}inner`}
            onClick={() => setInfoblock(key)}
          >
            {aboutSections[key]?.buttonLabel || key}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AboutPage;