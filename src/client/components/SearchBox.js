import React from 'react';
import SearchBar from './SearchBar.js';
import SearchButton from './SearchButton.js';
import Keyboard from 'react-simple-keyboard';
import 'react-simple-keyboard/build/css/index.css';

class SearchBox extends React.Component{
    constructor(props) {
        super(props);
    	this.buttonClickHandler = this.buttonClickHandler.bind(this);
    	this.onChange = this.onChange.bind(this);
    	this.onKeyPress = this.onKeyPress.bind(this);
        this.state = {searching: false};
      }
      doSearch = term => {
        fetch('https://reqbin.com/echo/post/json', {
    method: 'POST',
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ "id": 78912 })
})
.then(response => response.json())
.then(response => console.log(JSON.stringify(response)))

      }
      buttonClickHandler(buttonMessage) {
        console.log("search button clicked")
        this.setState({searching:true})
      }
      onChange = input => {
        this.setState({ input });
        console.log("Input changed", input);
      };
    
      onKeyPress = button => { 
        console.log("Button pressed", button);
    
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
            <div>
                <input
          value={this.state.input}
          placeholder={"Tap on the virtual keyboard to start"}
          onChange={this.onChangeInput}
        /><SearchBar />
                <Keyboard onChange={this.onChange}
			                onKeyPress={this.onKeyPress}
                            layout={{
                                'default': [
                                    '1 2 3 4 5 6 7 8 9 0 {bksp}',
                                    'Q W E R T Y U I O P',
                                    'A S D F G H J K L {search}',
                                    'Z X C V B N M',
                                    '{space}'
                                ],
                                'shift': [
                                    '1 2 3 4 5 6 7 8 9 0 {bksp}',
                                    'Q W E R T Y U I O P',
                                    'A S D F G H J K L {search}',
                                    'Z X C V B N M',
                                    '{space}'
                                ]
                            }}/>
            </div>
            );
        }
        return (
            <SearchButton  onClick={this.buttonClickHandler}/>
            );
    }
}
export default SearchBox;