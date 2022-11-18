import http from "../http-common";

class QuiltDataService {
    getName(searchTerms) {
        return http.get("/quilt/name/?searchTerm="+searchTerms);
      }
    
    getBlock(searchTerms) {
        return http.get("/quilt/block/?searchTerm="+searchTerms);
      }
    
    getMaker(searchTerms) {
        return http.get("/quilt/maker/?searchTerm="+searchTerms);
      }

}

export default new QuiltDataService();