import React from 'react';
//import SearchBar from './SearchBar.js';
import SearchButton from './SearchButton.js';
import SearchResults from './SearchResults.js';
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
    	this.closeResults = this.closeResults.bind(this);
      this.state = {searching: false, results: false, value: ''};
    }
    doSearch = () => {
      this.setState({searching: false, results:false})
      console.log("searching for",this.state.value)
      if (isNaN(Number(this.state.value))) {
          console.log("searching for names including ", this.state.value)
          QuiltDataService.getName(this.state.value)
          .then(response => response.data.response.data)
          .then(searchData => {
            this.setState({results: {'blocks': searchData}})

          })
          .catch(error => console.log('error', error));
        } else {
          QuiltDataService.getBlock(this.state.value)
          .then(response => response.data.response.data)
          .then(searchData => {
            console.log(JSON.stringify(searchData));
            this.setState({results: {'names': searchData}})
          })
          .catch(error => console.log('error', error));
          
      }
    }
    buttonClickHandler = buttonMessage => {
      this.setState({searching:true})
    }
    onChange = input => {
      this.setState({ value: input });
    };
    
    onKeyPress = button => { 
      if (button === "{enter}") {
        this.doSearch();
      } else if (button === "CANCEL") {
        this.closeResults();
      }
      /**
       * If you want to handle the shift and caps lock buttons
       */
      if (button === "{shift}" || button === "{lock}") this.handleShift();
    };
    onChangeInput = event => {
      const input = event.target.value;
      this.setState({ value: input });
      //this.keyboard.setInput(input);
    };
    closeResults = () => {
      this.setState({ value: '', searching: false, results: false})
    }
    render() {
      if (this.state.searching) {
            return (
            <div className="search_box">
                <div className="search_keyboard">
                  <input 
                    type="text" 
                    value={this.state.value} 
                    onChange={this.onChangeInput}
                    className="search_bar"
                    placeholder={"Tap on the virtual keyboard to start"}
                  />
                  <Keyboard onChange={this.onChange}
                    onKeyPress={this.onKeyPress}
                    layout={{
                        'default': [
                            '1 2 3 4 5 6 7 8 9 0 {bksp}',
                            'Q W E R T Y U I O P',
                            'A S D F G H J K L {enter}',
                            'Z X C V B N M CANCEL',
                            '{space}'
                        ],
                        'shift': [
                            '1 2 3 4 5 6 7 8 9 0 {bksp}',
                            'Q W E R T Y U I O P',
                            'A S D F G H J K L {enter}',
                            'Z X C V B N M CANCEL',
                            '{space}'
                        ]
                    }}
                    display= {{
                      '{enter}': 'SEARCH',
                      '{bksp}' : '&mdash;',
                      '{space}' : 'SPACE',

                    }} />
                </div>
            </div>
            );
        } else if (this.state.results !== false) {
          console.log("trying to display", this.state.results);
          return(
            <div className="search_box">
              <SearchResults flyHome={this.props.flyHome} results= {this.state.results}  closeResults={this.closeResults} searchTerm={this.state.value} clearOverlays={this.props.clearOverlays} addOverlay={this.props.addOverlay} showBlock={this.props.showBlock} />

            </div>
          );
        }
        return (
          <div className="search_box">
         <SearchButton  onClick={this.buttonClickHandler}/>
         </div>
        );
    }
}
export default SearchBox;