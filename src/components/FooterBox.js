import React from 'react';
//import NavButton from './NavButton.js';

class FooterBox extends React.Component{
	
    render() {
    	var style = { display : 'none' };
		var homeStyle = { display : 'none' };
		var homeDisplayStyle={ margin: "3px 6px -32px -1633px" };
    	if (this.props.page === 'ABOUT') {
			style = {  fill:"rgb(255, 255, 255)", borderRadius:"13px", left:"203px", zIndex: "-2"  };
			homeStyle=homeDisplayStyle;
		}
    	else if (this.props.page === 'EXPLORE') {
			style = {  fill:"rgb(255, 255, 255)", borderRadius:"13px", left:"543px"  };
			homeStyle=homeDisplayStyle;
		}
    	else if (this.props.page === 'NAMES'){
			 style = {  fill:"rgb(255, 255, 255)", borderRadius:"13px", left:"889px"  };
 			homeStyle=homeDisplayStyle;
 		}
    	else if (this.props.page === 'STORIES') {
			style = {  fill:"rgb(255, 255, 255)", borderRadius:"13px", left:"1130px"  };
			homeStyle= homeDisplayStyle ;
		}
    	var triangleStyle = { strokeWidth: "px"};

    	var triangle = 
    			<svg className="triangle" style={style}>
		  			<polygon points="0,0 54,0 27,50" style={triangleStyle} />
				</svg>;
		var home=
				<img alt='' src="/assets/images/icons/AIDS_Quilt_Touch_homebutton_112924.png" style= {homeStyle} onClick={() => this.props.onClick('AQTTable')}/>;
	  return (
	  		<div className="button_holder">
 				{triangle}
				<button className="naviBtn aboutBtn" onClick={() => this.props.onClick('ABOUT')}>ABOUT</button>
	            <button className="naviBtn exploreBtn" onClick={() => this.props.onClick('EXPLORE')}>EXPLORE</button>
				<button className="naviBtn namesBtn" onClick={() => this.props.onClick('NAMES')}>NAMES</button>

				{home}
            </div>
            );
	}
}
 	//<!--
	           //	<button className="naviBtn namesBtn" onClick={() => this.props.onClick('NAMES')}>NAMES</button>
	           // <button className="naviBtn storiessBtn" onClick={() => this.props.onClick('STORIES')}>STORIES</button>
	           // -->
			   export default FooterBox;


