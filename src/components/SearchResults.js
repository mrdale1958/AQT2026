import React from 'react';
import BlockSearchResults from './BlockSearchResults.js';
import NameSearchResults from './NameSearchResults.js';

class SearchResults extends React.Component{
    constructor(props) {
      super(props);
	  //this.buttonClickHandler = this.buttonClickHandler.bind(this);
	  this.onlyUnique = this.onlyUnique.bind(this);
    	
      this.state = {
		 pageSize: 100,
		 pagingThreshold: 100,
		 nameSearchResults: {},
		 pageQueue: []
		};
	}
	
//
// helper functions
//
 

	onlyUnique(value, index, self)  { 
			return self.indexOf(value) === index;
	}



	addNameToResults(name, blockNumber) {
		let cleanName = name.trim().replace(/\*$/, '').trim();
		let cleanBlockNumber = parseInt(blockNumber);
		let nameSearchResults = this.state.nameSearchResults;
		if (isNaN(cleanBlockNumber)) return;
		if ( nameSearchResults[cleanName] === undefined) {
			nameSearchResults[cleanName] = [ cleanBlockNumber ];
		} else if ( ! nameSearchResults[cleanName].includes(cleanBlockNumber)) {
			nameSearchResults[cleanName].push(cleanBlockNumber);
		}
		this.setState({nameSearchResults: nameSearchResults});
	}

	reportStatus(status) {
		this.setState({status: status});
		//document.getElementById("status").style.display="block";

	}

	updateStatus(status) {
		this.setState({status: this.state.status + status});
		//("status").innerHTML = document.getElementById("status").innerHTML.concat(status);
		//document.getElementById("status").style.display="block";

	}

	clearStatus(status) {
		this.setState({status: ""});
		//document.getElementById("status").style.display="none";

	}

	clearResultsList() {
		this.setState({
			nameSearchResults: {},
			namesList: "",
		//document.getElementById("results-box").style.display="none";
			resultDescription: ""});
	}

	addNewResults( namesList ) {
		//document.getElementById("results-box").style.display="block";
		this.setState({namesList: this.state.namesList + namesList});
	}



	buildBlockLink(blockNum) {
		let paddedBlockNum = String(blockNum).padStart(4, "0");
		// using blocknum to call flyToBlock because sometimes 0 padded strings get interpreted as octal
		let blockLink = "<a href=# onClick='flyToBlock(" + blockNum + ")' >" + paddedBlockNum + "</a>";
		return(blockLink);

	}



    render() {
		//let namesList = "";
		//let resultDescription = "";
	// one or more blocks by name
	console.log('rendering results', this.props.results);
	const blockData = this.props.results['blocks'];
		const namesData = this.props.results['names'];
		
	
    // individual block data
		
		
		return (
			<div>
				
				<BlockSearchResults flyHome={this.props.flyHome} data={blockData} searchTerm={this.props.searchTerm} closeResults={this.props.closeResults} clearOverlays={this.props.clearOverlays} addOverlay={this.props.addOverlay} showBlock={this.props.showBlock}/>
				<NameSearchResults data={namesData} searchTerm={this.props.searchTerm} closeResults={this.props.closeResults} clearOverlays={this.props.clearOverlays} addOverlay={this.props.addOverlay} showBlock={this.props.showBlock}/>
			</div>
		);
	}
}

export default SearchResults;
