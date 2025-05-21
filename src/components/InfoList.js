import React from 'react';
import Info from './Info.js';

const InfoList = ({ info }) => (
  <div className="infoList">
    {info.map((infoblob, idx) => (
      <Info
        key={infoblob.id || idx}
        buttontext={infoblob.buttontext}
        mdtext={infoblob.text}
      />
    ))}
  </div>
);

export default InfoList;
