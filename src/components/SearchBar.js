import React from 'react';
import SearchButton from './SearchButton.js';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';

class SearchBar extends React.Component{
    constructor(props) {
        super(props);
        this.state = {value: props.input};
    
        this.handleChange = this.handleChange.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
      }
    
      handleChange(event) {
        this.setState({value: event.target.value});
        console.log("input hadnler", event.target.value)
      }
    
      handleSubmit(event) {
        alert('A name was submitted: ' + this.state.value);
        event.preventDefault();
      }
          
    render(){
        return(
            <input 
                type="text" 
                value={this.props.input} 
                onChange={this.handleChange}
                className="search_bar"
                placeholder={"Tap on the virtual keyboard to start"}
            />
        );
    }
}
    
export default SearchBar;