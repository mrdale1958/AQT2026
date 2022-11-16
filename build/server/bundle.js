/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/server/models/index.js":
/*!************************************!*\
  !*** ./src/server/models/index.js ***!
  \************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("\n/* const Sequelize = require(\"sequelize\");\nconst sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {\n  host: dbConfig.HOST,\n  dialect: dbConfig.dialect,\n  operatorsAliases: false,\n\n  pool: {\n    max: dbConfig.pool.max,\n    min: dbConfig.pool.min,\n    acquire: dbConfig.pool.acquire,\n    idle: dbConfig.pool.idle\n  }\n});\n */\nconst db = {};\n\n\ndb.quilt = __webpack_require__(/*! ./quilt.model.js */ \"./src/server/models/quilt.model.js\");\n\nmodule.exports = db;\n\n//# sourceURL=webpack://aqttable/./src/server/models/index.js?");

/***/ }),

/***/ "./src/server/models/quilt.model.js":
/*!******************************************!*\
  !*** ./src/server/models/quilt.model.js ***!
  \******************************************/
/***/ (() => {

eval("throw new Error(\"Module parse failed: Unexpected token (3:26)\\nYou may need an appropriate loader to handle this file type, currently no loaders are configured to process this file. See https://webpack.js.org/concepts#loaders\\n| const dbConfig = require(\\\"../config/db.config.js\\\");\\n| \\n> import fmpErrorCodes from `./fmperrorcodes.json` assert { type: `json` };\\n| \\n| \");\n\n//# sourceURL=webpack://aqttable/./src/server/models/quilt.model.js?");

/***/ }),

/***/ "./src/server/server.js":
/*!******************************!*\
  !*** ./src/server/server.js ***!
  \******************************/
/***/ ((__unused_webpack_module, __unused_webpack_exports, __webpack_require__) => {

eval("const express = __webpack_require__(/*! express */ \"express\");\nconst cors = __webpack_require__(/*! cors */ \"cors\");\n\nconst app = express();\n\nvar corsOptions = {\n  origin: \"http://localhost:8081\"\n};\n\napp.use(cors(corsOptions));\n\n// parse requests of content-type - application/json\napp.use(express.json());\n\n// parse requests of content-type - application/x-www-form-urlencoded\napp.use(express.urlencoded({ extended: true }));\n\n// initialize database connection and api\nconst db = __webpack_require__(/*! ./models */ \"./src/server/models/index.js\");\n//db.sequelize.sync();\n\n// simple route\napp.get(\"/\", (req, res) => {\n  res.json({ message: \"Welcome to AIDS Quilt Touch.\" });\n});\n\n// set port, listen for requests\nconst PORT = process.env.PORT || 8089;\napp.listen(PORT, () => {\n  console.log(`Server is running on port ${PORT}.`);\n});\n\n//# sourceURL=webpack://aqttable/./src/server/server.js?");

/***/ }),

/***/ "cors":
/*!***********************!*\
  !*** external "cors" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("cors");

/***/ }),

/***/ "express":
/*!**************************!*\
  !*** external "express" ***!
  \**************************/
/***/ ((module) => {

"use strict";
module.exports = require("express");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/server/server.js");
/******/ 	
/******/ })()
;