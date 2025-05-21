import React, { useContext } from 'react';
import ExploreBox from './ExploreBox.js';
import { ConfigContext } from '../ConfigContext';

const ExplorePage = () => {
  const { blockCount } = useContext(ConfigContext);
  return (
    <div>
      <ExploreBox blockCount={blockCount} useIIIF="no" />
    </div>
  );
};

export default ExplorePage;