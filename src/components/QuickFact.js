import React, { useMemo } from 'react';
import quickFacts from '../locale/en/quickFacts.json';

const getRandomIndex = (max) => Math.floor(Math.random() * max);

const QuickFact = () => {
  // Memoize the random fact for this render
  const fact = useMemo(
    () => quickFacts[getRandomIndex(quickFacts.length)],
    []
  );

  return (
    <div id="quickfact" className="home">
      <span id="quickfact_label">QUICK FACT: </span>
      <span id="quickfact_text">{fact}</span>
    </div>
  );
};

export default QuickFact;