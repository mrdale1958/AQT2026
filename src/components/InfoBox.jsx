import React from 'react';
import InfoList from './InfoList.js';

const InfoBox = ({ title, subtitle, info, video }) => (
  <div className="info-box">
    <h1>{title}</h1>
    <h2>{subtitle}</h2>
    <InfoList info={info} />
    {video && (
      <div className="info-video" dangerouslySetInnerHTML={{ __html: video }} />
    )}
  </div>
);

export default InfoBox;
