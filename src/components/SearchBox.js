import React from 'react';
import SearchBar from './SearchBar.js';
import SearchButton from './SearchButton.js';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';
import QuiltDataService from "../services/quilt.service";

class SearchBox extends React.Component{
    constructor(props) {
      super(props);
    	this.buttonClickHandler = this.buttonClickHandler.bind(this);
    	this.doSearch = this.doSearch.bind(this);
    	this.onChange = this.onChange.bind(this);
    	this.onKeyPress = this.onKeyPress.bind(this);
      this.state = {searching: false};
    }
    doSearch = () => {
      switch  (this.state.input) {
        case 'string':
          QuiltDataService.getName(this.state.input)
          .then(response => response.data)
          .then(response => console.log(JSON.stringify(response)))
        case 'number':
          QuiltDataService.getBlock(this.state.input)
          .then(response => response.data)
          .then(response => console.log(JSON.stringify(response)))

      }
    }
    buttonClickHandler = buttonMessage => {
      console.log("search button clicked")
      this.setState({searching:true})
    }
    onChange = input => {
      this.setState({ input });
      console.log("Input changed", input);
    };
    
    onKeyPress = button => { 
      console.log("Button pressed", button);
      if (button === "{enter}") {
        this.doSearch()
      }
      /**
       * If you want to handle the shift and caps lock buttons
       */
      if (button === "{shift}" || button === "{lock}") this.handleShift();
    };
    onChangeInput = event => {
      const input = event.target.value;
      this.setState({ input });
      this.keyboard.setInput(input);
    };
    render() {
        if (this.state.searching) {
            return (
            <div className="search_box">
                
                <SearchBar onChangeInput={this.onChangeInput} input={this.state.input} />
                <Keyboard onChange={this.onChange}
                  onKeyPress={this.onKeyPress}
                  layout={{
                      'default': [
                          '1 2 3 4 5 6 7 8 9 0 {bksp}',
                          'Q W E R T Y U I O P',
                          'A S D F G H J K L {enter}',
                          'Z X C V B N M',
                          '{space}'
                      ],
                      'shift': [
                          '1 2 3 4 5 6 7 8 9 0 {bksp}',
                          'Q W E R T Y U I O P',
                          'A S D F G H J K L {enter}',
                          'Z X C V B N M',
                          '{space}'
                      ]
                  }}
                  display= {{
                    '{enter}': 'search'
                  }} />
            </div>
            );
        }
        return (
            <SearchButton  onClick={this.buttonClickHandler}/>
            );
    }
}
export default SearchBox;