import React from 'react';
//import NavButton from './NavButton.js';

class SearchButton extends React.Component{
    render(){
        return(
        <button className="naviBtn searchIcon" onClick={() => this.props.onClick('SEARCH')}>search names</button>
        );
    }
}

export default SearchButton;