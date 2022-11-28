import React from 'react';
import OpenSeadragon from 'openseadragon';

class BlockSearchResults extends React.Component{
    constructor(props) {
        super(props);
        this.newRedRibbon = this.newRedRibbon.bind(this);
        this.showBlockData = this.showBlockData.bind(this);
        this.onlyUnique = this.onlyUnique.bind(this);
        this.showBlock = this.showBlock.bind(this);
        //this.buildBlockLink = this.buildBlockLink.bind(this);
        this.addNameToResults = this.addNameToResults.bind(this);
        this.state = {
            resultDescription: 'none', 
            nameSearchResults: {}
        }
    }

    showBlock(blockNum) {
        this.props.showBlock(blockNum);
    }
     
    /*buildBlockLink(blockNum) {
        let paddedBlockNum = String(blockNum).padStart(4, "0");
        // using blocknum to call flyToBlock because sometimes 0 padded strings get interpreted as octal
        let blockLink = <a href={'#'} onClick={this.flyToBlock(blockNum)} >{paddedBlockNum}</a>;
        return(blockLink);
    
    }*/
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
        console.log("what is showBlockData Supposed to do?");
    }

    addNameToResults(name, blockNumber)  {
        let cleanName = name.trim().replace(/\*$/, '').trim();
        let cleanBlockNumber = parseInt(blockNumber);
        let nsr = this.state.nameSearchResults;
        if (isNaN(cleanBlockNumber)) return;
        if ( nsr[cleanName] === undefined) {
            nsr[cleanName] = [ cleanBlockNumber ];
        } else if ( ! nsr[cleanName].includes(cleanBlockNumber)) {
            nsr[cleanName].push(cleanBlockNumber);
        }
        this.setState({nameSearchResults: nsr});
    }
    componentDidMount(){
        if (this.props.data && this.props.data.length) {
            let namesList = "";
			let blocks = this.props.data.map((datum) => {
                    namesList += "<li><a href=#" +
                    datum.fieldData["Block #"] + ">" +
                    datum.fieldData["Panel Listing"] + "</a></li>";
                    this.addNameToResults(datum.fieldData["Panel Listing"],datum.fieldData["Block #"]);

                    return(parseInt(datum.fieldData["Block #"]));
                        });
                // console.log("block count", blocks.length);
            let uniqueBlocks = blocks.filter(this.onlyUnique);
			
			//this.props.clearOverlays();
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
                    this.setState({resultDescription: "found " + "searchTerm" + " on block # " + block + "."});
                    this.props.showBlock(block);
                    
			} else {
                this.props.flyHome();
                //this.props.viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
                //this.props.viewer.viewport.zoomTo(FullSizeBlockZoomLevel);
            }
            namesList = [];
            let sortedNames = [];
            for (var name in this.state.nameSearchResults)  {
                sortedNames.push(name);
            }
            sortedNames.sort();
    
            for (var nameIndex in sortedNames)  {
                let name = sortedNames[nameIndex];
                if (this.state.nameSearchResults.hasOwnProperty(name)) {
                    let blockList = /*[];
                    if (this.state.nameSearchResults[name].length === 1) {
                       let blockLink = this.buildBlockLink(this.state.nameSearchResults[name][0]);
                       blockList.push(blockLink);                    
                    } else {
                        let sortedBlocks =*/ this.state.nameSearchResults[name];
                        blockList.sort(function(a,b){return(a-b)});
                        /*sortedBlocks.sort(function(a,b){return(a-b)});
                        for (var block=0; block<(sortedBlocks.length); block++) {
                            let blockLink = this.buildBlockLink(sortedBlocks[block]);
                            blockList.push(blockLink);
                        }
                    }*/
                    if (Object.keys(this.state.nameSearchResults).length === 1) {
                        namesList = [{name:name, blockList:blockList }];
                    } else {
                        namesList.push ({name:name, blockList:blockList });
                    }
                }
            }
            this.setState({resultDescription: 'Names(block numbers) matching &ldquo;' +  this.props.searchTerm + '&rdquo;'});
            this.setState({namesList: namesList});
        }
    }

    render() {
        if (this.props.data && this.props.data.length && this.state.namesList && this.state.namesList.length) {
            const resultList = this.state.namesList.map((name) => 
                <li key={name.name}>{name.name} ({
                    name.blockList.map((blockNum,index) => 
                    <div className='blockListItem' key={name.name.concat(blockNum)}>
                        <button 
                            onClick={() => this.showBlock(blockNum)}>
                                {String(blockNum).padStart(4, "0")}
                        </button>
                        {(index<name.blockList.length-1) ? ', ' : null}
                    </div>
                    )
                })</li>
            );
        
            return(
                <div>
                    <div className="results" id="results-box">
                    <div id={"search_window_close_btn"} onClick={this.props.closeResults}>
                        <img id={"search_window_close_icon"} alt={"close results panel"}src={"assets/images/icons/close.png"}/>
                    </div>
                    <div id="result-description" dangerouslySetInnerHTML={{__html: this.state.resultDescription}}></div>
                        <div id="result-list"><ul><div id="namesList">{resultList}</div></ul></div>
                    </div>
                </div>
            );
        } else {
            return null;
        }
    }
}
export default BlockSearchResults;
