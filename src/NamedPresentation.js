import React from 'react';
import NamePanel from './NamePanel.js';
import OpenSeaDragon from 'openseadragon';

class NamedPresentation extends React.Component{
	initSeaDragonDZI(){
        let self = this;
		var thePanel = this.props.paneldata;

        // let { id, tileSources } = this.props
        // let image = "css/heididesigns/AQT_LA_TouchScreen_bg_v3.png" ;
        //loadImage(image).then(data => {
            self.viewer = OpenSeaDragon({
                id: "openseadragon-blockview", //id + "osd",
                showNavigationControl: false,
                prefixUrl: "css/seadragon_images/",
                tileSources:  this.props.tileSources + ('00000'+thePanel.BlockNumber).substring(thePanel.BlockNumber.length)+".dzi",
                visibilityRatio: 1.0,
                constrainDuringPan: true
                /*overlays: [
                {
                    id: 'overlay2890',
                    x: 0.039, 
                    y: 0.2185, 
                    lastx: 0.039452, 
                    lasty: 0.218675, 
                    width: 0.0081, 
                    height: 0.0081,
                    className: 'highlight'
                },
                {
                    id: 'overlay4174',
                    x: 0.414, 
                    y: 0.3125, 
                    lastx: 0.413702, 
                    lasty: 0.313700, 
                    width: 0.0081, 
                    height: 0.0081,
                    className: 'highlight'
                },
                {
                    id: 'overlay0335',
                    x: 0.1952, 
                    y: 0.02328, 
                    lastx: 0.193452, 
                    lasty: 0.024675, 
                    width: 0.0081, 
                    height: 0.0081,
                    className: 'highlight'
                },
                {
                    id: 'overlay1321',
                    x: 0.6561, 
                    y: 0.0936, 
                    lastx: 0.551702, 
                    lasty: 0.103700, 
                    width: 0.0081, 
                    height: 0.0081, 
                    className: 'highlight'
                }
                {
                    id: 'overlay3877',
                    x: 0.5076, 
                    y: 0.2891, 
                    lastx: 0.4870, 
                    lasty: 0.2691, 
                    width: 0.0081, 
                    height: 0.0081,
                    className: 'highlight'
                },
                {
                    id: 'overlay2052',
                    x: 0.5100, 
                    y: 0.2001, 
                    lastx: 0.4100, 
                    lasty: 0.3001, 
                    width: 0.0100, 
                    height: 0.0100,
                    className: 'highlight'
                },
                {
                    id: 'overlay4483',
                    x: 0.8200, 
                    y: 0.4400, 
                    lastx: 0.7200, 
                    lasty: 0.5400, 
                    width: 0.0100, 
                    height: 0.0100,
                    className: 'highlight'
                },
                {
                    id: 'overlay4460',
                    x: 0.5900, 
                    y: 0.4400, 
                    lastx: 0.4900, 
                    lasty: 0.5400, 
                    width: 0.0100, 
                    height: 0.0100,
                    className: 'highlight'
                }
            ],*/
            });
         //});
    }

    initSeaDragon() {
        //console.log("this.props.useIIIF=",this.props.useIIIF);
        if (this.props.useIIIF==='yes') {
            this.initSeaDragonIIIF();
        } else {
            this.initSeaDragonDZI();
        }
    }
    componentDidMount(){
        //debugger;
        this.initSeaDragon()
    }
    
	render() {
		//console.log("NamedPresentation   rendering ", this.props);
		// var secondaryNodes;
		// var theName = this.props.name;
		var thePanel = this.props.paneldata;
        var theRow = this.props.rownumber;
      
		//var imgsrc = 'http://quilt.utdallas.edu/quiltdata/quilt512/'+('00000'+thePanel.BlockNumber).substring(thePanel.BlockNumber.length)+'_512.jpg';
       // var link = LetterLink.props.linkletter ? LetterLink.props.linkletter.toString() : "0";
	   //<img  alt='' src={imgsrc} width={512} height={512}  />
	   return (
		  <div id="NamePanelView">
			  <h1>{thePanel.FullName}</h1>
			  <div className="nameData">
			  	<div className="block_image">
				  <div className="ocd-block-div" ref={node => {this.el = node;}}>
                
                <div className="openseadragon" id="openseadragon-blockview"></div>
                <ul className="ocd-toolbar">
                   
                </ul>
				</div>
				</div>
			  	<NamePanel paneldata={thePanel} >  </NamePanel>
			  </div>
                <div id="namedBack" onClick={() => this.props.onClick('BROWSE',{line: theRow},{theRow})}>
                <svg id="namedBackTriangle">
						<polygon points="28,48 71,22 71,74"  />
				</svg>
			   </div>
		  </div>
		  );
	  }
};
NamedPresentation.defaultProps = { id:            "2021",
                tileSources:  "http://localhost:8099/pyramids/"
                }

export default NamedPresentation;

/*  <div id="namedBack" onClick={() => this.props.onClick(theSource)}>
				<svg id="namedBackTriangle">
						<polygon points="28,48 71,22 71,74"  />
				</svg>
			   </div>
			 */
