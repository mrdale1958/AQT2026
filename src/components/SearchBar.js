import React from 'react';
import SearchButton from './SearchButton.js';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';

class SearchBar extends React.Component{
        render(){
            return(
                <input
                    className="search_bar"
                    value={this.props.input}
                    placeholder={"Tap on the virtual keyboard to start"}
                    onChange={this.props.onChangeInput}
                />
            );
        }
    }
    
    export default SearchBar;