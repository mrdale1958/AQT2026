import React from 'react';
//import NavButton from './NavButton.js';

class SearchButton extends React.Component{
    render(){
        return(
        <button className="naviBtn searchIcon" onClick={() => this.props.onClick('SEARCH')}><img id="searchBug" src="assets/images/icons/searchblack.png"/>SEARCH FOR NAMES OR BLOCK NUMBERS</button>
        );
    }
}

export default SearchButton;