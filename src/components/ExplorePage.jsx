import React from 'react';
import ExploreBox from './ExploreBox.js';

class ExplorePage extends React.Component{
	render() {
	  return (
		<div>
			<ExploreBox blockCount='6000'
										useIIIF='no'/>
		</div>
	  	);
	}
}
export default ExplorePage;