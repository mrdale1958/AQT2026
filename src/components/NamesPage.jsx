import React, { useState, useContext } from 'react';
import NamesBox from './NamesBox.jsx';
import NamesSearchPanel from './NamesSearchPanel.js';
import NamedPanelView from './NamedPanelView.js';
import { ConfigContext } from '../ConfigContext';

const initialRecords = [
  { "PanelFirst": "Ron", "PanelLast": "Cornecale", "PanelNumber": "05556-1to8", "BlockNumber": "5556" },
  { "PanelFirst": "Dee Dee", "PanelLast": "Fields", "PanelNumber": "05615-3", "BlockNumber": "5615" },
  { "PanelFirst": "Jaburn Ron", "PanelLast": "Kelly", "PanelNumber": "05682-7", "BlockNumber": "5682" },
  { "PanelFirst": "Eric ", "PanelLast": "S.", "PanelNumber": "05722-8", "BlockNumber": "5722" },
  { "PanelFirst": "", "PanelLast": "Glenn", "PanelNumber": "05800-2", "BlockNumber": "5800" },
  { "PanelFirst": "", "PanelLast": "Mark", "PanelNumber": "00839-1", "BlockNumber": "839" }
];

const NamesPage = () => {
  const [page, setPage] = useState('BROWSE');
  const [pageInitData, setPageInitData] = useState({ line: 0 });
  const [topRow, setTopRow] = useState(0);
  const [records, setRecords] = useState(initialRecords);
  const [rownum, setRownum] = useState(undefined);

  const { namesUrl } = useContext(ConfigContext);

  // Handler for navigation between views
  const handleClick = (newPage, data, rownum) => {
    setPage(newPage);
    setPageInitData(data);
    setTopRow(data);
    setRownum(rownum);
  };

  let namedview = null;
  let namesearchview = null;
  let namesview = null;

  if (page === 'NAMED') {
    namedview = (
      <NamedPanelView
        paneldata={pageInitData}
        panelID="00001-1"
        rownumber={rownum}
        onClick={handleClick}
      />
    );
  } else if (page === 'SEARCH') {
    namesearchview = <NamesSearchPanel onClick={handleClick} />;
  } else {
    namesview = (
      <NamesBox
        url={namesUrl}
        topRow={topRow}
        records={records}
        index={pageInitData}
        onClick={handleClick}
      />
    );
  }

  return (
    <div id="names">
      {namesview}
      {namesearchview}
      {namedview}
    </div>
  );
};

export default NamesPage;




