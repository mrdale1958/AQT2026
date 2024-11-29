import React from 'react';
import OpenSeadragon from 'openseadragon';
import SearchBox from './SearchBox.js';
//import FactsList from './FactsList.js';
const FullSizeBlockZoomLevel = 23;

// function loadImage(src) {
//     return new Promise(function(resolve, reject) {
//       var img = document.createElement('img')
//       img.addEventListener('load', function() {
//         resolve(img)
//       })
//       img.addEventListener('error', function(err) {
//         reject(404)
//       })
//       img.src = src;
//     });
// }
     
class ExploreBox extends React.Component{

    constructor(props) {
         super(props);
         this.state = {viewer: null };
         this.newRedRibbon = this.newRedRibbon.bind(this);
         this.flyHome = this.flyHome.bind(this);
         this.showBlock = this.showBlock.bind(this);
         this.clearOverlays = this.clearOverlays.bind(this);
         this.addOverlay = this.addOverlay.bind(this);
    }

    flyHome() {
        this.state.viewer.viewport.goHome(true);

    }
    clearOverlays() {
        this.state.viewer.clearOverlays();    
    }
    newRedRibbon(block_num) {
        var img = document.createElement("img");
        img.src = "https://upload.wikimedia.org/wikipedia/commons/6/64/Red_Ribbon.svg";
        img.width = 20;
        img.id = block_num + 1;
        return img;
    }

    addOverlay(overlay) {
        this.state.viewer.addOverlay(overlay);
    }

    showBlock(block) {
        let block_column = (block % 100) - 0.5;
        let block_x = block_column / 100.0;
        let block_row = (( block - block_column) / 100) + 0.5;
        let block_y = block_row / 100.0;
        this.state.viewer.viewport.goHome(true);
        this.state.viewer.viewport.panTo(new OpenSeadragon.Point(block_x,block_y), false);
        this.state.viewer.viewport.zoomTo(FullSizeBlockZoomLevel);
    }

    render() {
        // let self = this;
        // let { id } = this.props
        return (
            <div>
                <div>
                    <div className="ocd-div" ref={node => {this.el = node;}}>
                    
                        <div className="openseadragon" id="openseadragon1"></div>
                        <ul className="ocd-toolbar">
                    
                        </ul>
                    </div>
                </div>
                <SearchBox flyHome={this.flyHome} viewer={this.state.viewer} clearOverlays={this.clearOverlays} addOverlay={this.addOverlay} showBlock={this.showBlock} />

            </div>
        )
    }

    // initSeaDragonIIIF(){
    //   // let { id, tileSources } = this.props
    //     //let image = "css/heididesigns/AQT_LA_TouchScreen_bg_v3.png" ;
    //     //loadImage(image).then(data => {
    //     self.viewer = OpenSeaDragon({
    //         id: "openseadragon1", //id + "osd",
    //       //let self = this
    //         showNavigationControl: false,
    //         prefixUrl: "css/openseadragon/images/",
    //         tileSources: [],
    //         visibilityRatio: 1.0,
    //         constrainDuringPan: true,
    //         overlays: [],
    //     });
    //     var vpArea = 872 / 1920; // in vp coordinates
    //     var floorColumnCount = Math.floor(1 / Math.sqrt(vpArea/this.props.blockCount));
    //     var floorRowCount = Math.floor(this.props.blockCount/floorColumnCount);
    //     var rowNum = 0;
    //     for (var imgnum = 0; imgnum < this.props.blockCount; imgnum++ ) {
    //         var str = "" + (1+imgnum);
    //         var pad = "00000"
    //         var imageName = pad.substring(0, pad.length - str.length) + str
    //         var curCol = imgnum % floorColumnCount;
    //         if (imgnum > 0 && curCol === 0) rowNum++;
    //         var ts = '/fcgi-bin/iipsrv.fcgi?DeepZoom=pyramids32/'+imageName+'.tiff.dzi';
    //         console.log('tileSource',imgnum,imageName,ts,floorColumnCount,floorRowCount,curCol, rowNum);
    //         self.viewer.addTiledImage({
    //             tileSource: ts,
    //             x: curCol , /// floorColumnCount,
    //             y: rowNum , /// floorRowCount,
    //             //width: 1 // / floorColumnCount
    //         });
    //     }
    //     self.viewer.viewport.fitHorizontally(true);
    // }

    initSeaDragonDZI(){
        let viewer = OpenSeadragon({
                id: "openseadragon1", //id + "osd",
                showNavigationControl: false,
                prefixUrl: "css/seadragon_images/",
                tileSources:  this.props.tileSources,
                visibilityRatio: 1.0,
                constrainDuringPan: true,
                overlays: [
                /*{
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
                },*/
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
            ],
            });
            this.setState({viewer: viewer});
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
     shouldComponentUpdate(nextProps, nextState){
        return false
    }
}

//ExploreBox.defaultProps = { id:            "2012",
//                tileSources:   "dz.xml"
//                }
//ExploreBox.defaultProps = { id:            "2023",
//              tileSources:  "https://aidsquilttouch.org/pyramids/uber_quilt.dzi"
//               }
ExploreBox.defaultProps = { id:            "2024",
                tileSources:  "https://aidsquilttouch.org/pyramids/uber_quilt_100x61.dzi"
                 }
//ExploreBox.defaultProps = { id:            "2021",
 //               tileSources:  "pyramids6000/uber_quilt_19.dzi"
 //               }
export default ExploreBox;
