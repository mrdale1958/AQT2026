import React from 'react';
import OpenSeadragon from 'openseadragon';
const FullSizeBlockZoomLevel = 23;

class NameSearchResults extends React.Component{
    constructor(props) {
      super(props);
      this.newRedRibbon = this.newRedRibbon.bind(this);
	  this.showBlockData = this.showBlockData.bind(this);
	  this.onlyUnique = this.onlyUnique.bind(this);
    }
    
    onlyUnique(value, index, self)  { 
        return self.indexOf(value) === index;
    }

    newRedRibbon(block_num) {
        var img = document.createElement("img");
        img.src = "https://upload.wikimedia.org/wikipedia/commons/6/64/Red_Ribbon.svg";
        img.width = 20;
        img.id = block_num + 1;
        return img;
    }

    showBlockData(blockID) {

    }

    render() {

        if (this.props.data && this.props.data.length){
            let namesList = "";
            let names = this.props.data.map((datum) => {
                namesList += "<li>" + datum.fieldData["Panel Listing"] +
                "(" + datum.fieldData["Panel Number"].charAt(datum.fieldData["Panel Number"].length - 1)+ ")</li>";
                return(datum.fieldData["Panel Listing"]);        
                
            });
            let uniqueNames = names.filter(this.onlyUnique);
            uniqueNames.map((datum) => {
                    namesList += "<li>" + datum + "</li>";
                return;
            });
            this.setState({resultDescription: "Found " + 
            this.props.namesData.length +
                " names on Block # " +  "searchTerm" +
                "<ul>" + namesList + "</ul>"});
            let blockNum = "searchTerm" - 1;
            let columnCount = 100;
            let column = blockNum % columnCount;
            let ribbonColumn = blockNum  % columnCount ;
            let x = (column+0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
            let row = ( blockNum - column) / columnCount;
            let ribbonRow = ( blockNum - ribbonColumn) / columnCount;
            let y = (row + 0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
            // document.getElementById("search_term").innerHTML = "movingto: " + x + "," + y + "," + (ribbonColumn/100.0) + "," +  (ribbonRow/100.0);
            this.props.viewer.clearOverlays();
            let ribbon = this.newRedRibbon(blockNum);
            this.props.viewer.addOverlay({
                    element: ribbon,
                    location: new OpenSeadragon.Point(ribbonColumn/100.0,ribbonRow/100.0),
                } ); 
            new OpenSeadragon.MouseTracker({
                    element: ribbon,
                    clickHandler: function(event) {
                        var target = event.originalEvent.target;
                        debugger;
                    }
                });
              
                this.props.viewer.viewport.goHome(true);
                this.props.viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
                this.props.viewer.viewport.zoomTo(FullSizeBlockZoomLevel);        
            return(
                <div>
                    <div class="results" id="results-box">
                        <div id="result-description">{this.state.resultDescription}</div>
                        <div id="result-list"><ul><div id="namesList">{namesList}</div></ul></div>
                    </div>
                </div>
            );
        } else {
            return null;
        }
    }
}
export default NameSearchResults;
