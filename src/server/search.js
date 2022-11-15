
var authToken = '51f74aff963eb3151f504eab39ff851def286f11ee919f299445';
var FullSizeBlockZoomLevel = 23;

var viewer = OpenSeadragon({
    // debugMode: true,
    id: "contentDiv",
    prefixUrl: "./openseadragon/images/",
    tileSources: "../uber_quilt.dzi",
    visibilityRatio: 0.2,
    maxZoomPixelRatio: 2.0,
    showZoomControl: false,
    showHomeControl: false,
    showFullPageControl: false,
    overlays: [
{
    id: 'overlay1',
    x: 0.2,
    y: 0.2
}
]
    
});



var timeSlider = document.getElementById("AIDSYearsRange");
var timeOutput = document.getElementById("AIDSYear");

timeSlider.oninput = () => {

    // (years since pandemic began / years in timeline) * screen height
    let overlayVPosition = 0.6 * (timeSlider.value - 1980)/40.0;
    timeOutput.innerHTML = timeSlider.value +"<div>" + "names: nnnnn blocks: xxx panels: yyyy" + "</div>";
    // let overlay = viewer.getOverlayById("history_mask");
    // console.log(overlay.getBounds(viewer.viewport));
    // overlay.update(new OpenSeadragon.Point(0,overlayVPosition));
    //viewer.updateOverlay("history_mask",new OpenSeadragon.Point(0,overlayVPosition));

}

var storySlider = document.getElementById("AIDSStoryTime");
var storyOutput = document.getElementById("AIDSStory");

storySlider.oninput = () => {

    // (years since pandemic began / years in timeline) * screen height
    let overlayVPosition = 0.6 * (storySlider.value - 1980)/40.0;
    storyOutput.innerHTML = storySlider.value +"<div>" + "Story chapter " + storySlider.value + "</div>";
    // let overlay = viewer.getOverlayById("history_mask");
    // console.log(overlay.getBounds(viewer.viewport));
    // overlay.update(new OpenSeadragon.Point(0,overlayVPosition));
    let x = storySlider.value / 10;
    let y = storySlider.value / 20;
    //viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
    //viewer.viewport.zoomTo(FullSizeBlockZoomLevel);
                
}

const resetButtons = () => {
    document.getElementById("search_button").classList.remove("active");
    document.getElementById("search_input").classList.remove("active");
    document.getElementById("stories_button").classList.remove("active");
    document.getElementById("history_button").classList.remove("active");
    document.getElementById("history_interface").classList.remove("active");
    document.getElementById("search_term").innerHTML = "";
    document.getElementById("result_description").innerHTML = "";
    document.getElementById("story_buttons").classList.remove("active");
    //viewer.clearOverlays();

}
const setupForSearch = () =>  {
    resetButtons();
    document.getElementById("search_button").classList.add("active");
    document.getElementById("search_input").classList.add("active");
    //viewer.viewport.goHome(true);
    return false;
 };

const setupForStories = () => {
    resetButtons();
    document.getElementById("stories_button").classList.add("active");
    document.getElementById("story_buttons").classList.add("active");
    //viewer.viewport.goHome(true);
    return false;
};

const setupForHistory = () => {
    resetButtons();
    document.getElementById("history_button").classList.add("active");
    document.getElementById("history_interface").classList.add("active");
    let overlayVPosition = 0.6 * (timeSlider.value - 1980)/40.0;
    //viewer.addOverlay({
            //element: newHistoryMask(),
            //location: new OpenSeadragon.Point(0,overlayVPosition),
      //  } );   
    //viewer.viewport.goHome(true);
    return false;
};

const logIn = ()  => {
    var authHeaders = new Headers();
    authHeaders.append("Content-Type", "application/json");
    authHeaders.append("Authorization", "Basic RGF0YUFQSUFjY2VzczpRdWlsdGVyczIwMjAr");

    var authRequestOptions = {
      method: 'POST',
      headers: authHeaders,
      // redirect: 'follow'
    };

    fetch("https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/sessions", authRequestOptions)
      .then(response => response.json())
      .then(result => {
            console.log(result);
            authToken=result.response.token;
        })
      .catch(error => console.log('error', error));
  }
  
logIn();

const newRedRibbon = (block_num)  => {
    var img = document.createElement("img");
    img.src = "https://upload.wikimedia.org/wikipedia/commons/6/64/Red_Ribbon.svg";
    img.width = 20;
    img.id = block_num + 1;
    return img;
       
}

const newHistoryMask = ()  => {
    var img = document.createElement("img");
    img.src = "./rectangle.svg";
    // img.width = 1000;
    img.id = "history_mask";
    return img;
       
}

const showBlockData = (block_num) => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Bearer "+ authToken);
    let queryURL = "https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/layouts/DataAPI/_find";
    var raw = JSON.stringify({"query":[{"Block #":"=="+[block_num]},{"Panel Listing":"==","omit":"true"}],"limit":"500","offset":"1","sort":[{"fieldName":"Panel Number","sortOrder":"ascend"},{"fieldName":"Panel Listing","sortOrder":"ascend"}]});

    
    var requestOptions = {
      method: 'POST',
      headers: myHeaders,
      body: raw,
      redirect: 'follow'
    };

    fetch(queryURL, requestOptions)
    .then(handleServerErrors)
    .then(response => response.json())
    .then(json => {
        document.getElementById("result_description").innerHTML = "found " + json.response.data.length;
        let namesList = ""
        let names = json.response.data.map((datum) => {
                namesList += "<li>" + datum.fieldData["Panel Listing"];
                panelNumber = datum.fieldData["Panel Number"]
                if (panelNumber.split("-").length == 1) {
                    // display the panel location number unless its 
                    // a 12x12 (where the location is indicated as 1-8) 

                    namesList += "(" + .charAt(panelNumber.length - 1)+ ")";
                
                namesList += "</li>";
                return(datum.fieldData["Panel Listing"]);
                });
        document.getElementById("result_description").innerHTML = "found " + 
            json.response.data.length +
            " names on Block # " +  block_num +
            "<ul>" + namesList + "</ul>";
        });
 }


// can we use the didZoom callback to scale the overlays without erasing and redrawing?
const onlyUnique = (value, index, self) => { 
        return self.indexOf(value) === index;
}

const handleServerErrors = (response) => {
    if (!response.ok) {
        debugger;
        if (response.status === 401) {
            logIn();
            searchPanelListings();
        }
        throw Error("server responded",response.status.toString() 
            + ":" +response.statusText);
    }
    return response;
}
const searchPanelListings = (searchTerm='') => {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("Authorization", "Bearer "+ authToken);
    let queryURL = "https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/layouts/DataAPI/_find";
    if (searchTerm === '') {
        searchTerm = document.getElementById("search").value;
        let blockNumber = parseInt(searchTerm);
        if ( !isNaN(blockNumber)) searchTerm = blockNumber;
    }
    let queryType = typeof searchTerm;
    switch  (queryType) {
        case 'string':
            document.getElementById("result_description").innerHTML = "";
            document.getElementById("search_term").innerHTML = "looking for blocks that include the name " + searchTerm;
            //viewer.viewport.goHome(false);

            var raw = JSON.stringify({"query":[{"Panel Listing":"*"+[searchTerm]+"*"}],"limit": "5000", "offset": "1"});

            var requestOptions = {
              method: 'POST',
              headers: myHeaders,
              body: raw,
              redirect: 'follow'
            };
            fetch(queryURL, requestOptions)
            .then(handleServerErrors)
            .then(response => response.json())
            .then(json => {
                document.getElementById("result_description").innerHTML = "found " + json.response.data.length;
                let namesList = '';
                let blocks = json.response.data.map((datum) => {
                    namesList += "<li><a href=#" +
                    datum.fieldData["Block #"] + ">" +
                    datum.fieldData["Panel Listing"] + "</a></li>";
                    return(parseInt(datum.fieldData["Block #"]));
                        });
                // console.log("block count", blocks.length);
                uniqueBlocks = blocks.filter(onlyUnique);
                document.getElementById("search").value = '';
                //viewer.clearOverlays();
                overlayInfo = uniqueBlocks.map((blockNum)=> {
                    blockNum -= 1; // fix the mortals counting from 1
                    let column = blockNum % 100;
                    let x = column / 100.0;
                    let row = ( blockNum - column) / 100;
                    let y = row / 100.0;
                    let ribbon = newRedRibbon(blockNum);

                    //viewer.addOverlay({
                    //    element: ribbon,
                    //    location: new OpenSeadragon.Point(x,y),
                    //})
                    /* new OpenSeadragon.MouseTracker({
                        element: ribbon,
                        clickHandler: function(event) {
                            var target = event.originalEvent.target;
                            showBlockData(target.id);
                        }
                    }); */
                    return({[blockNum]: [x,y,column, row]});
                });
                if (uniqueBlocks.length === 1) {
                    let blockNum = uniqueBlocks[0];
                    let column = (blockNum % 100) - 0.5;
                    let x = column / 100.0;
                    let row = (( blockNum - column) / 100) + 0.5;
                    let y = row / 100.0;
                    document.getElementById("search_term").innerHTML = "";
                    document.getElementById("result_description").innerHTML = "found " + searchTerm + " on block # " + blockNum + ".";
                   
                    /* viewer.viewport.goHome(true);
                    viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
                    viewer.viewport.zoomTo(FullSizeBlockZoomLevel); */
                } else {
                document.getElementById("result_description").innerHTML = "found " + json.response.data.length + " panels on " + uniqueBlocks.length + " blocks.";
                   // viewer.viewport.goHome(false);

                }
                // console.log(overlayInfo);
            })
            .catch((error) => {
              console.error('Error:', error);
              return Promise.reject();
            })  ;
            break;
        case 'number':
            var existingBlocksCount = 5989;
            if (searchTerm < 1 || searchTerm > existingBlocksCount) {
                // viewer.clearOverlays();
                 //viewer.viewport.goHome(true);
                 document.getElementById("result_description").innerHTML = "There are currently " + existingBlocksCount + " blocks in the Quilt. You requested " + searchTerm + ". Please request another block." ;
                 return null;
             
            }
            var raw = JSON.stringify({"query":[{"Block #":"=="+[searchTerm]},{"Panel Listing":"==","omit":"true"}],"limit":"500","offset":"1","sort":[{"fieldName":"Panel Number","sortOrder":"ascend"},{"fieldName":"Panel Listing","sortOrder":"ascend"}]});

            var requestOptions = {
              method: 'POST',
              headers: myHeaders,
              body: raw,
              redirect: 'follow'
            };
            fetch(queryURL, requestOptions)
            .then(handleServerErrors)
            .then(response => response.json())
            .then(json => {
                let namesList = ""
                let names = json.response.data.map((datum) => {
                        
                    return(datum.fieldData["Panel Listing"] + " " + "(" + datum.fieldData["Panel Number"].charAt(datum.fieldData["Panel Number"].length - 1) + ")");
                });
                let uniqueNames = names.filter(onlyUnique);
                uniqueNames.map((datum) => {
                        namesList += "<li>" + datum + "</li>";
                    return;
                });
                document.getElementById("result_description").innerHTML = "Found " + 
                    json.response.data.length +
                    " names on Block # " +  searchTerm +
                    "<ul>" + namesList + "</ul>";
                let blockNum = searchTerm - 1;
                let columnCount = 100;
                let column = blockNum % columnCount;
                let ribbonColumn = blockNum  % columnCount ;
                let x = (column+0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
                let row = ( blockNum - column) / columnCount;
                let ribbonRow = ( blockNum - ribbonColumn) / columnCount;
                let y = (row + 0.5) / 100.0; // needs to be scaled from 0-99 to 0.0-0.99
                // document.getElementById("search_term").innerHTML = "movingto: " + x + "," + y + "," + (ribbonColumn/100.0) + "," +  (ribbonRow/100.0);
                document.getElementById("search").value = '';
                //viewer.clearOverlays();
                let ribbon = newRedRibbon(blockNum);
                /* viewer.addOverlay({
                        element: ribbon,
                        location: new OpenSeadragon.Point(ribbonColumn/100.0,ribbonRow/100.0),
                    } ); 
                new OpenSeadragon.MouseTracker({
                        element: ribbon,
                        clickHandler: function(event) {
                            var target = event.originalEvent.target;
                            debugger;
                        }
                    });
                  
                viewer.viewport.goHome(true);
                viewer.viewport.panTo(new OpenSeadragon.Point(x,y), false);
                viewer.viewport.zoomTo(FullSizeBlockZoomLevel); */
            })
            .catch((error) => {
              console.error('Error:', error);
              return Promise.reject();
            });
            break;
        
        case 'boolean':
            break;              
    }

    return false; 
    
}   
