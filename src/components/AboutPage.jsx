import React from 'react';
import InfoBox from './InfoBox.jsx';
import ChangeThePattern from './ChangeThePattern.js';

var credits = [
	{buttontext: "The Public Interactives Research Lab", text: "<b>School of Art, Humanities, and Technology, The University of Texas at Dallas</b><br>Principal Investigators: Anne Balsamo and Dale MacDonald<br>Research Faculty: Angela Ferraiolo <i>Sarah Lawrence College</i><br>Research Assistants: David Wilson, Leticia Ferreira De Souza, Sean Landers<br>"},
	{buttontext: "The Studio for Digital Humanities and Art", text: "<b>University of Iowa</b><br>Principal Investigator: Jon Winet<br>Research-Design Team: Mark NeuCollins, Heidi Wiren Bartlett<br>"},
	//{buttontext: "MATRIX: Center for Digital Humanities and Social Sciences", text: "<b>Michigan State University</b><br>Director:  Dean Rehberger<br>Director, The Quilt Index:  Marsha McDowell"},
	{buttontext: "Generously supported by:", text: "The National AIDS Memorial<br>National Endowment for the Humanities<br>School of Art, Humanities, and Technology, The University of Texas at Dallas<br>The University of Iowa"}
	
];
var creditsTitle = "AIDS Quilt Touch Team";
var creditsSubTitle = "";

var histories = [
	{ text: "The AIDS Memorial Quilt is an epic 54-ton tapestry with over 50,000 panels dedicated to more than 110,000 individuals who died from AIDS." },
					{ text: "The largest community folk art project in the world, it is recognized under the Save America’s Treasures Program Act as an American Treasure." },
					{ text: "It was nominated for a Nobel Peace Prize and is the preeminent global symbol of the human response to HIV/AIDS." },
					{ text: "The first panels of the Quilt were created in 1987 by activists to demand action by the government to address the thousands of people dying of AIDS-related illnesses. The first 1,920 panels of the Quilt were laid out on the Mall of Washington as part of the National March on Washington for Lesbian and Gay Rights held in October of that year." },
					{ text: "Sections of the Quilt travel globally to hundreds of communities each year, directly engaging and impacting people through powerful exhibitions in high school gymnasiums, community centers, places of worship, art galleries, museums, corporate headquarters, and government offices. The Quilt has also been displayed on the National Mall in Washington, D.C., four times. Since its inaugural display on the National Mall in 1987, over 20 million individuals have attended Quilt exhibitions. " },
					{ text: "Displayed annually across the U.S. and worldwide, it serves as a tool for education and remembrance, inspiring action and fostering dialogue on health equity and social justice. Its enduring legacy continues to empower Americans in the fight for a more just and equitable future." },
					{ text: "Learn more at AIDSMemorial.org."},
                ];

var historiesTitle = "History of the AIDS Memorial Quilt";
var historiesSubTitle = "as of Winter 2024";

var facts = [
	{text: "First Panels Created: 1987"},
	{text: "Panel Size: 3’ x 6’ -- the size of a grave site"},
	{text: "Number of Names on the Quilt: 110,000"},
	{text: "Number of Quilt Sections/Blocks: 6,066"},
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
	{text: "Names you may recognize on the Quilt: Arthur Ashe, tennis player | Mel Boozer, black & gay rights activist | Eazy E, rap artist | Max Robinson, newscaster | Willi Smith, fashion designer | Jermaine Stewart, singer | Sylvester, singer | Pedro Zamora, AIDS activist, MTV's Real World.  Legendary civil rights leader Rosa Parks made a panel for the Quilt, honoring her friend Debra Haines. "},
	
	];

var factsTitle = "About The AIDS Memorial Quilt";
var factsSubTitle = "as of Winter 2024";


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
			{/* <div className="ctpBanner">
				<img id="ctpHeader" src='assets/images/CTP_emergency_header_091322.jpg' />
			</div> */}
	  		{activeBox}
			{/* <ChangeThePattern /> */}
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