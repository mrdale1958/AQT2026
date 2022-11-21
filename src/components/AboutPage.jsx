import React from 'react';
import InfoBox from './InfoBox.jsx';
import ChangeThePattern from './ChangeThePattern.js';

var credits = [
	{buttontext: "The Public Interactives Research Lab", text: "<b>School of Art, Humanities, and Technology, The University of Texas at Dallas</b><br>Principal Investigators: Anne Balsamo and Dale MacDonald<br>Research Faculty: Angela Ferraiolo <i>Sarah Lawrence College</i><br>Research Assistants: David Wilson, Leticia Ferreira De Souza, Sean Landers"},
	{buttontext: "The Studio for Digital Humanities and Art", text: "<b>University of Iowa</b><br>Principal Investigator: Jon Winet<br>Research-Design Team: Mark NeuCollins, Heidi Wiren Bartlett"},
	//{buttontext: "MATRIX: Center for Digital Humanities and Social Sciences", text: "<b>Michigan State University</b><br>Director:  Dean Rehberger<br>Director, The Quilt Index:  Marsha McDowell"},
	{buttontext: "Generously supported by:", text: "The National AIDS Memorial<br>National Endowment for the Humanities<br>School of Art, Technology, and Emerging Communication, The University of Texas at Dallas<br>The University of Iowa"}
	
];
var creditsTitle = "AIDS Quilt Touch Team";
var creditsSubTitle = "";

var histories = [
	                { text: "The AIDS Memorial Quilt is a unique work of cultural heritage that reflects the worldwide scope and personal impact of the AIDS pandemic." },
					{ text: "The AIDS Quilt simultaneously functions as a living memorial, an intimate tribute to lives lost, and the largest collaborative artwork in the world." },
					{ text: "The first panels of the Quilt were created in 1987 by activists to demand action by the government to address the thousands of people dying of AIDS related illnesses.  The first 1,920 panels of the Quilt were laid out on the Mall of Washington as part of the National March on Washington for Lesbian and Gay Rights held in October of that year." },
					{ text: "Today, the Quilt has grown to include more than 50,000 panels, with more than 110,000 names stitched within each of the 3 feet by 6 feet panels that are sewn into 12-foot by 12-foot Quilt blocks. " },
					{ text: "More than 700,000 lives have been lost to HIV/AIDS in the United States since in the four decades of the epidemic.  Communities of color and marginalized populations have been disproportionately impacted, with the crisis persisting today, particularly in the Southern United States." },
					{ text: "The statistics speak to the importance of the Change the Pattern initiative in the South. Today, the South comprises 38% of the U.S. population but represents 52% of new HIV diagnoses.  Racism, HIV stigma, homophobia, poverty, and barriers to health care continue to drive these disparities." },
					{ text: "Change the Pattern, led by the National AIDS Memorial and Southern AIDS Coalition, is a multi-state initiative funded through the support of Gilead Sciences and other partners to reimagine the response to ending the epidemic in the Southern U.S.   Through Quilt displays honoring Black and Brown lives lost to AIDS, quilting workshops, public programming, and an educational campaign, the initiative is using the power and beauty of the Quilt as a teaching tool for action and to support communities in the fight to end the southern epidemic.  "},
                ];

var historiesTitle = "History of the AIDS Memorial Quilt";
var historiesSubTitle = "as of Winter 2022";

var facts = [
	{text: "First Panels Created: 1987"},
	{text: "Panel Size: 3’ x 6’ -- the size of a grave site"},
	{text: "Number of Names on the Quilt: 110,000"},
	{text: "Number of Quilt Sections/Blocks: 6,007"},
	{text: "Size of each Section/Block: 12’ x 12’ -- consists of 8 panels bundled together"},
	{text: "Number of Quilt Panels: 50,000+"},
	{text: "Total Weight: 54 tons"},
	{text: "Total Length: 56 miles if each 3’ x 6’ panel laid side by side"},
	{text: "Number of Visitors to the Quilt: 35 million +"},
	{text: "Number of Quilt Displays Each year: 300 - 500"},
	{text: "Number of Archival Materials: 200,000 + Located at the Library of Congress"},
	{text: "Viewing Time: 17 days (if only spending 30 seconds per panel "},
	{text: "If the Quilt were laid out for display it would cover more than 1.3 million square feet."}, 
	{text: "If a person spent only 1 minute visiting each panel, it would take 33 days to view the Quilt in its entirety."},
	{text: "Names you may recognize on the Quilt: Arthur Ashe, tennis player - Mel Boozer, black & gay rights activist - Eazy E, rap artist - Max Robinson, newscaster - Willi Smith, fashion designer - Jermaine Stewart, singer -- Sylvester, singer - Pedro Zamora, AIDS activist, MTV's Real World …and more.  Legendary civil rights leader Rosa Parks made a panel for the Quilt, honoring her friend Debra Haines. "},
	
	{text: "Learn more at ChangeThePattern.org"},
	];

var factsTitle = "About The AIDS Memorial Quilt";
var factsSubTitle = "as of Winter 2022";


class AboutPage extends React.Component{
	constructor(props) {
    	super(props);
    	this.state = {infoblock: 'FACTS'};
    	this.handleClick = this.handleClick.bind(this);
	}

	handleClick(newinfoblock)
	{
		this.setState({infoblock: newinfoblock});
	}
	//componentWillMount() {
		//var _this = this;
		//console.log("grabbing auth");
	    // this.serverRequest = 
	    //   axios
	    //   .get("http://quilt.utdallas.edu/collectiveaccess/providence/service.php/find/ca_objects?q=*&pretty=1",
	    //     //.get("http://atecsandbox.utdallas.edu/collectiveaccess/testbed/providence-1.7.3/service.php/auth/login", 
	    //     		{ 
	    //     			//headers: {'Authorization': btoa("mobile:mobile")},
		// 	        	"bundles" : {
		// 				"access" : { "convertCodesToDisplayText" : true },
		// 				"status" : { "convertCodesToDisplayText" : true },
		// 				"ca_entities.entity_id" : {"returnAsArray" : true }
		// 	}})
	    //     .then(function(result) {  
		// 		console.log("loaded all.json", result.data);

		//         _this.setState({
		//             divs: [],
		//             records: result.data
		//         });
		//         _this.generateDivs();
	    //     })
	//}
	render() {
		var activeBox = <div></div>;
		var info, title, subtitle, video;
		if (this.state.infoblock === 'FACTS')  {
			info=facts;
			title = factsTitle;
			subtitle = factsSubTitle;
		}
		else if (this.state.infoblock === 'HISTORY')   {
			info=histories;
			title = historiesTitle;
			subtitle = historiesSubTitle;
		}
		else if (this.state.infoblock === 'CREDITS')   {
			info=credits;
			title = creditsTitle;
			subtitle = creditsSubTitle;
			video = '<iframe _ngcontent-c6="" allowfullscreen="" frameborder="0" height="360" src="https://www.youtube.com/embed/BSE7SaoR_mM?enablejsapi=1" width="640"></iframe>';
		}
		else {
			info=[{text: 'wtf'}];
			title = 'WTF';
			subtitle = 'sWTF';
		}
		activeBox = <InfoBox info={info} title={title} subtitle={subtitle} video={video}/>;

	  return (
	  	<div id="about">
			<img src='assets/images/CTP_emergency_header_091322.jpg' />
	  		{activeBox}
			<ChangeThePattern />
			<div id="infobuttons">
				<button className="innerNaviBtn factsinner" onClick={() => this.handleClick('FACTS')}>FACTS</button>
				<button className="innerNaviBtn historyinner" onClick={() => this.handleClick('HISTORY')}>HISTORY</button>
				<button className="innerNaviBtn creditsinner" onClick={() => this.handleClick('CREDITS')}>CREDITS</button>
				
        	</div>
		</div>
	  	);
	}
}
export default AboutPage;