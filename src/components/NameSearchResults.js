import React from 'react';
import OpenSeadragon from 'openseadragon';
const FullSizeBlockZoomLevel = 23;

class NameSearchResults extends React.Component{
    constructor(props) {
      super(props);
      this.newRedRibbon = this.newRedRibbon.bind(this);
	  this.showBlockData = this.showBlockData.bind(this);
	  this.onlyUnique = this.onlyUnique.bind(this);
      this.state = {
        resultDescription: 'none', 
        nameSearchResults: {}
    }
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
    componentDidMount(){
        if (this.props.data && this.props.data.length){
            
            // let uniqueNames = names.filter(this.onlyUnique);
            // uniqueNames.map((datum) => {
            //         namesList += "<li>" + datum + "</li>";
            //     return;
            // });
            this.setState({resultDescription: "Found " + 
                this.props.data.length +
                " names on Block # " +  this.props.searchTerm });
            let blockNum = this.props.searchTerm - 1;
            let columnCount = 100;
            let column = blockNum % columnCount;
            let ribbonColumn = blockNum  % columnCount ;
            let x = (column+0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
            let row = ( blockNum - column) / columnCount;
            let ribbonRow = ( blockNum - ribbonColumn) / columnCount;
            let y = (row + 0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
            // document.getElementById("search_term").innerHTML = "movingto: " + x + "," + y + "," + (ribbonColumn/100.0) + "," +  (ribbonRow/100.0);
            this.props.clearOverlays();
            let ribbon = this.newRedRibbon(blockNum);
            this.props.addOverlay({
                    element: ribbon,
                    location: new OpenSeadragon.Point(ribbonColumn/100.0,ribbonRow/100.0),
                } ); 
           /*  new OpenSeadragon.MouseTracker({
                    element: ribbon,
                    clickHandler: function(event) {
                        var target = event.originalEvent.target;
                        debugger;
                    }
                }); */
              
                this.props.showBlock(blockNum);
                //this.props.viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
                //this.props.viewer.viewport.zoomTo(FullSizeBlockZoomLevel);  
                //this.setState({namesList: namesList});
            }
    }   
    render() {
        if (this.props.data && this.props.data.length){     
            const namesList =  this.props.data.map((datum) => {
                const cleanName = datum.fieldData["Panel Listing"].replace('*','');
                const mykey = cleanName.concat(datum.fieldData["Panel Number"]);
                let panelIDDisplay = datum.fieldData["Panel Number"].split('-')[1];
                if (panelIDDisplay === '1/8') panelIDDisplay = 'all';
                return(<li key={mykey}>
                    {cleanName} ({panelIDDisplay})
                </li>)
            });
            return(
                <div>
                 <div className="results" id="results-box">
                 <div id={"search_window_close_btn"} onClick={this.props.closeResults}>
					<img id={"search_window_close_icon"} src={"assets/images/icons/close.png"}/>
				</div>
                <div id="result-description" dangerouslySetInnerHTML={{__html: this.state.resultDescription}}></div>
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
