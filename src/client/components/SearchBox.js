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
{
  document.getElementById("result_description").innerHTML = "found " + json.response.data.length;
  let namesList = '';
  let blocks = json.response.data.map((datum) => {
    namesList += "<li><a href=#" +
    datum.fieldData["Block #"] + ">" +
    datum.fieldData["Panel Listing"] + "</a></li>";
    return(parseInt(datum.fieldData["Block #"]));
      });
  // console.log("block count", blocks.length);
  uniqueBlocks = blocks.filter(onlyUnique);
  document.getElementById("search").value = '';
  //viewer.clearOverlays();
  overlayInfo = uniqueBlocks.map((blockNum)=> {
    blockNum -= 1; // fix the mortals counting from 1
    let column = blockNum % 100;
    let x = column / 100.0;
    let row = ( blockNum - column) / 100;
    let y = row / 100.0;
    let ribbon = newRedRibbon(blockNum);

    //viewer.addOverlay({
    //    element: ribbon,
    //    location: new OpenSeadragon.Point(x,y),
    //})
    /* new OpenSeadragon.MouseTracker({
      element: ribbon,
      clickHandler: function(event) {
        var target = event.originalEvent.target;
        showBlockData(target.id);
      }
    }); */
    return({[blockNum]: [x,y,column, row]});
  });
  if (uniqueBlocks.length === 1) {
    let blockNum = uniqueBlocks[0];
    let column = (blockNum % 100) - 0.5;
    let x = column / 100.0;
    let row = (( blockNum - column) / 100) + 0.5;
    let y = row / 100.0;
    document.getElementById("search_term").innerHTML = "";
    document.getElementById("result_description").innerHTML = "found " + searchTerm + " on block # " + blockNum + ".";
     
    /* viewer.viewport.goHome(true);
    viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
    viewer.viewport.zoomTo(FullSizeBlockZoomLevel); */
  } else {
  document.getElementById("result_description").innerHTML = "found " + json.response.data.length + " panels on " + uniqueBlocks.length + " blocks.";
     // viewer.viewport.goHome(false);

  }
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