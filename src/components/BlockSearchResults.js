import React from 'react';
import OpenSeadragon from 'openseadragon';
const FullSizeBlockZoomLevel = 23;

class BlockSearchResults extends React.Component{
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
        if (this.props.data.length) {
            let namesList = "";
			let blocks = this.props.data.map((datum) => {
                    namesList += "<li><a href=#" +
                    datum.fieldData["Block #"] + ">" +
                    datum.fieldData["Panel Listing"] + "</a></li>";
                    return(parseInt(datum.fieldData["Block #"]));
                        });
                // console.log("block count", blocks.length);
            let uniqueBlocks = blocks.filter(this.onlyUnique);
			
			this.props.clearOverlays();
			let overlayInfo = uniqueBlocks.map((blockNum)=> {
				blockNum -= 1; // fix the mortals counting from 1
				let column = blockNum % 100;
				let x = column / 100.0;
				let row = ( blockNum - column) / 100;
				let y = row / 100.0;
				let ribbon = this.newRedRibbon(blockNum);

				this.props.addOverlay({
					element: ribbon,
					location: new OpenSeadragon.Point(x,y),
				})
				new OpenSeadragon.MouseTracker({
					element: ribbon,
					clickHandler: function(event) {
						var target = event.originalEvent.target;
						this.showBlockData(target.id);
					}
				});
				return({[blockNum]: [x,y,column, row]});
			});
			if (uniqueBlocks.length === 1) {
                    let block = uniqueBlocks[0];
                    let block_column = (block % 100) - 0.5;
                    let block_x = block_column / 100.0;
                    let block_row = (( block - block_column) / 100) + 0.5;
                    let block_y = block_row / 100.0;
                    this.setState({resultDescription: "found " + "searchTerm" + " on block # " + block + "."});
                   
                    viewer.viewport.goHome(true);
                    viewer.viewport.panTo(new OpenSeadragon.Point(block_x,block_y), false);
                    viewer.viewport.zoomTo(FullSizeBlockZoomLevel);
			}
            return(
            <div>
                <div className="ctp" >a list of names and plocks</div>
            </div>
            )
        } else {
            return null;
        }
    }
}
export default BlockSearchResults;
