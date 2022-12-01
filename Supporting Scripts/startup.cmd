d:
cd \AQTTable
cd aqtserver
start /B node server.js
cd ..\aqt_cra2022
start /B yarn start
cd "Supporting Scripts\LAUNCH AQT APP\electron-js-kiosk"
start /B yarn start
