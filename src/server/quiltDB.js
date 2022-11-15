var authToken = '51f74aff963eb3151f504eab39ff851def286f11ee919f299445';

var fmpErrorCodes;

fetch("./fmperrorcodes.json")
.then(response => response.json())
.then(result => {fmpErrorCodes = result})
.catch(error => console.log('error', error));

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
		//console.log(result);
		authToken=result.response.token;
		})
	.catch(error => console.log('error', error));
}

const handleServerErrors = (response) => {
	if (!response.ok) {
		if (response.status === 401) {
			logIn();
			searchPanelListings();
		} else if (response.status === 500) {
			//
			// Ugh, fmp returns a 500 Internal Server error for empty find result
			//
			//console.log("server responded 500");
			response.ok=true;
		}
		else {
		throw Error("server responded",response.status.toString() 
			+ ":" +response.statusText);
		}
	}
	return response;
}

const logDBError= (message, searchTerm) => {
	console.log("Fetch error:", searchTerm, message[0].code, fmpErrorCodes[message[0].code]);
}
const find = (query_string) => {
	return new Promise(function(resolve, reject) {

		var myHeaders = new Headers();
		myHeaders.append("Content-Type", "application/json");
		myHeaders.append("Authorization", "Bearer "+ authToken);
		let queryURL = "https://aidsquilt.360works.com/fmi/data/v1/databases/PMDB/layouts/DataAPI/_find";

		var requestOptions = {
			method: 'POST',
			headers: myHeaders,
			body: query_string,
			redirect: 'follow'
		};
		fetch(queryURL, requestOptions)
		.then(handleServerErrors)
		.then(response => {
			resolve(response.json());
		});
	})

}


// TODO:
// figure out how many actual names there are 
// figure which panels have multiple makers
// figure out all the multiple same names
// Date(Month(Creation Date); Day(Creation Date); Year(Date Received))
// Date(Month(Creation Date); Day(Creation Date); 1992)

// const important_dates = {
// 	"mall1987" : 0, 248,
// 	"1987" : 249, 307,
// 	"mall1988" : 308, 1036,
// 	"1988" : 1037, 1061,
// 	"1989" : 1062, 1388,
// 	"1990" : 1389, 1674,*
// 	"1991" : 1675, ~1947*
// 	"mall1992" : ~1948, 2508,*
//  "1992" : 2509, 2546,*
// 	"1993" : 2547, 3171,*
// 	"1994" : 3172, 3500,*
// 	"1995" : 3501, 3990
// 	"mall1996" : 3991, 4927,
// 	"1996" : 4928, 4973
// 	"1997" : 1005,
// 	"1998" : 1005,
// 	"1999" : 1005,
// 	"2000" : 1005,
// 	"2001" : 1005,
// 	"2002" : 1005,
// 	"2003" : 1005,
// 	"2004" : 1005,
// 	"2005" : 1005,
// 	"2006" : 1005,
// 	"2007" : 1005,
// 	"2008" : 1005,
// 	"2009" : 1005,
// 	"2010" : 1005,
// 	"2011" : 1005,
// 	"2012" : 1005,
// 	"2013" : 1005,
// 	"2014" : 1005,
// 	"2015" : 1005,
// 	"2016" : 1005,
// 	"2017" : 1005,
// 	"2018" : 1005,
// 	"2019" : 1005,

// }