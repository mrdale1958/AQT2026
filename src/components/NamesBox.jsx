import React from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import Name from './Name.js';
import Alphabet from './Alphabet.js';
import InfiniteScroll from 'react-infinite-scroll-component';
//import marked from 'marked';
//import PropTypes from 'react';
//import Component from 'react';


//var global_junk = { lastNameRendered:0, anchor_rows: {} };

const cache_fetch_window = 50;

const dummynames = [[
                     {	"xloc" : 9,
                     "data":
                     {"PanelFirst":"Ron",
                     "PanelLast":"Cornecale",
                     "PanelNumber":"05556-1to8",
                     "BlockNumber":"5556",
                     "AlphaAnchor":""},
                     },
                     {	"xloc" : 9, "data":
                     {"PanelFirst":"Dee Dee","PanelLast":"Fields","PanelNumber":"05615-3","BlockNumber":"5615"},
                     },
                     {	"xloc" : 9, "data":
                     {"PanelFirst":"Jaburn Ron","PanelLast":"Kelly","PanelNumber":"05682-7","BlockNumber":"5682"},
                     },
                     {		"xloc" : 9, "data":
                     {"PanelFirst":"Eric ","PanelLast":"S.","PanelNumber":"05722-8","BlockNumber":"5722"},
                     },
                     {	"xloc" : 9, "data":
                     {"PanelFirst":"","PanelLast":"Glenn","PanelNumber":"05800-2","BlockNumber":"5800"},
                     },
                     {	"xloc" : 9, "data":
                     {"PanelFirst":"","FullName":"Mark",
                     "AlphaAnchor":"1","PanelLast":"Mark","PanelNumber":"00839-1","BlockNumber":"839"}
                     }				]];

const style = {
display: 'flex',
alignItems: 'center',
fontSize: 40
};

//const colors = ['#9bc95b', '#ffd47b', '#95a9d6', '#ffa8e1'];

const divs = [
              <div key={1} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={2} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={3} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={4} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={5} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={6} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={7} style={{height: 200, background: '#d14414', ...style}}> </div>,
              <div key={8} style={{height: 200, background: '#d14414', ...style}}> </div>,
              ];

class NamesBox extends React.Component {
    
    
    constructor () {
        super();
        this.state = {
        divs: divs,
        records: dummynames,
        lastNameRendered: 0,
        topRow: 0,
        newTopRowP: true
        };
        console.log("NamesList constructor");
        this.generateDivs = this.generateDivs.bind(this);
        this.generateNextRow = this.generateNextRow.bind(this);
        this.handleclicks = this.handleclicks.bind(this);
        this.pullDownMore = this.pullDownMore.bind(this);
        this.scrollToRow = this.scrollToRow.bind(this);
    }
    
    
    getDefaultState(props) {
        //var recordHeight = 36;
        //var recordsPerBody = Math.floor((props.height - 2) / recordHeight);
        // var top = this.props.topRow;
        this.setState({divs: divs,
                      records: dummynames,
                      lastNameRendered: 0,
                      topRow: this.props.topRow,
                      newTopRowP: true});
        console.log("NamesList getDefaultState",props);
        return {//(line:"5000") ;
            /* total: props.records.length,
             records: props.records,
             recordHeight: recordHeight,
             recordsPerBody: recordsPerBody,
             visibleStart: 0,
             visibleEnd: recordsPerBody,
             displayStart: 0,
             displayEnd: recordsPerBody * 2,
             lastNameRendered: 0,
             rows: [],*/
            
        };
    }
    componentDidUpdate() {
        if (this.state.newTopRowP) {this.generateDivs();}
        
    }
    
    backToPosition(props){
        return(<h1>Helloooooooooo</h1>
               /* this.props.divs.key*/);
    }
    
    UNSAFE_componentWillReceiveProps(nextProps) {
        if (nextProps.index.line)
        {
            
            //for setting the scroll position
            /*if(this.props.topRow !== undefined  && this.props.topRow !== 0 )
             {
             this.setState({topRow: this.props.topRow});
             }*/
            if(this.props.index.line !== undefined && this.props.index.line !== 0 )
                this.setState({topRow: this.props.topRow}, function(){
                              //console.log(this.state.topRow);
                              });
            
            //this.state;
            this.scrollToRow(nextProps.index.line);
            // this.setState({ topRow: parseInt(rownum), divs: [], newTopRowP: true });
        }
   }
    
    
    
    formatNumber(number) {
        return (''+number).split('').reverse().join('').replace(/(...)/g, '$1,').split('').reverse().join('').replace(/^,/, '');
    }
    
    loadNamesFromServer() {
        console.log(this.props.url);
        
        var th = this;
        this.serverRequest =
        axios.get(this.props.url, {
                  params: {
                  action:"namelist",
                  maxnamescount:"40000"
                  }
                  })
        .then(function(data) {
              th.setState({
                          names: data
                          });
              })
    }
    
    indexclicker(fullname, panelnumber, recordnumber) {
     /*   var tempScrollTop = $(div).scrollTop();
        console.log("index click", fullname, panelnumber, recordnumber);
        this.loadPanelDataFromServer(fullname, panelnumber); */
        // var position = this.index.line;
    }
    
    
    
    handleclicks(event)
    {
        // this.scrollToRow(this.state.topNum);
        var blocknumber = ReactDOM.findDOMNode(this.refs.blocknumber).value.trim();
        var panelnumber = ReactDOM.findDOMNode(this.refs.panelnumber).value.trim();
        var recordnumber = ReactDOM.findDOMNode(this.refs.recordnumber).value.trim();
        var fullname = ReactDOM.findDOMNode(this.refs.fullnametag).value.trim();
        var displaynode = ReactDOM.findDOMNode(this.refs.fullname);
        var curYPos = displaynode.offsetParent.scrollTop - displaynode.offsetTop;
        console.log("name click " + blocknumber + " " +  panelnumber + " " + recordnumber + " ypos:" + curYPos + "content" + displaynode.children);
        this.indexclicker(fullname, panelnumber, recordnumber);
        //this.state.topRow=rownum;
    }
    
    generateNextRow(i) {
        //for (var i = lastNameRendered; i < this.state.records.length; ++i) {
        var theRow = this.state.records[i];
        var this_row = [];
        //console.log(theRow);
        if (theRow && theRow.length > 0)
        {
            //console.log("loading row", theRow, "from memory", theRow.length);
            var theRowSorted = theRow.sort(function(a,b){
                                           return a.xloc-b.xloc
                                           });
            //this_row = [];
            for (var key in theRowSorted)
            {
                var record = theRowSorted[key].data;
                //var FullNameMarkup = marked(record.FullName.toString());
                //console.log("FullNameMarkup marked", FullNameMarkup)
                //var clicker = masterclicker;
                //if (record.AlphaAnchor.toString() != "1")
                //{
                this_row[key] = (<div className="nameNode" key={key}>
                                 <Name  record={record} row={i} onClick={this.props.onClick}></Name></div>);
                /*}
                 else
                 {
                 var firstLetterLabel = 'letterIndex_' + record.FullName.toString()[0];
                 global_junk.anchor_rows[firstLetterLabel] = i;
                 this_row[key] =  (
                 <div className="nameNode"  key={key}>
            					<a id={firstLetterLabel} className="letterAnchor"/>
                 <Name  record={record} onClick={this.props.onClick}></Name>
                 
                 </div>
                 );
                 }*/
            }
            
        }
        return(this_row);
    }
    scrollToRow(rownum) {
        //console.log("scrolltorow", rownum, this.state.topRow, this.state.divs);
        this.setState({topRow:parseInt(rownum,10), divs: [], newTopRowP: true});
        
        //this.setState({topRow: "500"});
    }
    
    pullDownMore () {
        console.log("pulling down for more", this.state.topRow, this.state.divs);
        let moreDivs = [];
        let firstRow = Math.max(0, this.state.topRow - cache_fetch_window);
        if (this.state.topRow > 0)
        {
            for (let i = firstRow; i < this.state.topRow; i++) {
                moreDivs.push(
                              <div className="nameRow">
                              {this.generateNextRow(i)}
                              </div>
                              
                              /*<div key={'div' + count++} style={{height: 200, background: colors[i % 4]}}>
                               Div no {count}
                               </div>*/
                              );
            }
            setTimeout(() => {
                       this.setState({topRow: firstRow, divs: moreDivs.concat(this.state.divs)});
                       }, 100);}
        
        else
        {
            let lastRow = Math.min(this.state.records.length, firstRow + cache_fetch_window);
            for (let j = lastRow; j > this.state.topRow; j--) {
                moreDivs.push(
                              <div className="nameRow">
                              {this.generateNextRow(j)}
                              </div>);
            }
            setTimeout(() => {
                       this.setState({topRow: lastRow, divs: moreDivs.concat(this.state.divs)});
                       }, 100);}
        
        
    }
    generateDivs () {
        //for (var i = displayStart; i < displayEnd; ++i) {
        let moreDivs = [];
        let count = this.state.divs.length;
        
        // if(this.props.topRow=== undefined)
        let firstRow = count /*+ this.state.topRow */+ this.props.index.line;//rownum;
        
        
        
        let lastRow = Math.min(this.state.records.length, firstRow + cache_fetch_window);
        //console.log("generating divs", firstRow, lastRow, cache_fetch_window, this.state.newTopRowP, this.state.topRow, this.state.divs);
        for (let i = firstRow; i < lastRow; i++) {
            moreDivs.push(
                          <div className="nameRow" key={'row'+i}>
                          {this.generateNextRow(i)}
                          </div>
                          
                          /*<div key={'div' + count++} style={{height: 200, background: colors[i % 4]}}>
                           Div no {count}
                           </div>*/
                          );
        }
        console.log(" done generating divs", moreDivs);
        
        setTimeout(() => {
                   this.setState({newTopRowP: false, divs: this.state.divs.concat(moreDivs)});
                   }, 100);
    }
    
    componentWillUnmount() {
        //if (this.serverRequest) this.serverRequest.abort();
    }
    
    getInitialState() {
        console.log("NamesList getInitialState",this.props);
        return this.getDefaultState(this.props);
    } 
    /*getInitialState() {
        return {names: dummynames};
    }*/
    
    //componentDidMount() {
        
        // namesList.scrollTop(500, 0);
        //this.loadCommentsFromServer();
        //setInterval(this.loadCommentsFromServer, this.props.pollInterval);
    //}
    componentDidMount() {
    //    componentWillMount() {
        var _this = this;
        console.log("grabbing all.json");
        this.serverRequest =
        axios
        .get("all.json")
        .then(function(result) {
              //console.log("loaded all.json", result.data);
              if (_this.state.records.length !== result.data.length) {
              //console.log("loading data in state")
              _this.setState({
                             divs: [],
                             records: result.data
                             });
              //console.log("data loaded in state ready to gen divs")
              _this.generateDivs();
              }
              })
    }
    
    
    render() {
        //console.log("rendering namesBox");
        
        //var clicker = this.props.masterclicker;
        return (
                <div><div className="namesBox" id="namesbox">
                <div className="namesList"  >
                <InfiniteScroll
                dataLength={this.state.divs.length}
                next={this.generateDivs}
                refreshFunction={this.pullDownMore}
                hasMore={true}
                height={780}
                loader={<h4>Loading... </h4>}
                pullDownToRefresh={true}
                pullDownToRefreshThreshold={20}
                releaseToRefreshContent={''}
                
                >
                {this.state.divs}
                </InfiniteScroll>
                
                
                
                </div>
                </div>
                <div id="namesSearchBar">
                <Alphabet  records={this.state.records} onClick={this.props.onClick}/>
                </div>
                </div>
                );
    }
    
}

export default NamesBox;
/*
 export const scrollToRow = (n)=>{
 scrollToRow(n);
 }
 //module.exports = NamesBox;
 
 /* <NamesList
 onTouchStart={this.touchhandler}
 records={this.state.records}
 total={this.state.total}
 visibleStart={this.state.visibleStart}
 visibleEnd={this.state.visibleEnd}
 displayStart={this.state.displayStart}
 displayEnd={this.state.displayEnd}
 recordHeight={this.state.recordHeight}
 masterclicker={clicker}
 recordsPerBody={this.state.recordsPerBody}
 scrollState={this.scrollState}
 rows={this.state.rows}
 backClick={this.props.backClick}
 /> */
/* hope I don't need to deal with this  
	render: function() { //foo
 var clicker = this.props.masterclicker;
 if (this.props.listview)
 {
 console.log("NamesBody, I think ", this.getCount(), this.state.visibleStart, this.state.visibleEnd,  this.state.recordHeight);
 return(
 
 );
 }
 else if (this.props.nameview)
 {
 return(
 <div className="nameView">
 <NamedPanelView backClick={this.props.backClick}  paneldata={this.props.paneldata}  name={this.props.fullname} />
 
 </div>
 );
 }
 else if (this.props.searchview)
 {
 return(
 <div className="nameSearchView">
 <NamesSearchPanelView />
 </div>
 );
 }
 
	}
 } */