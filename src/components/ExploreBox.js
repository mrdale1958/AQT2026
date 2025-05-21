import React, { useRef, useEffect, useState, useCallback } from 'react';
import OpenSeadragon from 'openseadragon';
import osdOverlays from '../locale/en/osdOverlays.json';
import SearchBox from './SearchBox.js';

const FullSizeBlockZoomLevel = 23;

const ExploreBox = ({ tileSources, useIIIF }) => {
  const viewerRef = useRef(null);
  const [viewer, setViewer] = useState(null);
  const { osd, redRibbonImgSrc } = useContext(ConfigContext);

  // Initialize OpenSeadragon viewer
  useEffect(() => {
    let osdViewer;
    if (useIIIF === 'yes') {
      // Placeholder for IIIF initialization if needed
    } else {
      osdViewer = OpenSeadragon({
        id: "openseadragon1",
        showNavigationControl: false,
        prefixUrl: "css/seadragon_images/",
        tileSources: tileSources,
        visibilityRatio: 1.0,
        constrainDuringPan: true,
        overlays:   osdOverlays,
        ...osd

      });
      setViewer(osdViewer);
    }
    return () => {
      if (osdViewer) {
        osdViewer.destroy();
      }
    };
  }, [tileSources, useIIIF]);

  // Controls
  const flyHome = useCallback(() => {
    if (viewer) viewer.viewport.goHome(true);
  }, [viewer]);

  const clearOverlays = useCallback(() => {
    if (viewer) viewer.clearOverlays();
  }, [viewer]);

  const addOverlay = useCallback((overlay) => {
    if (viewer) viewer.addOverlay(overlay);
  }, [viewer]);

  const showBlock = useCallback((block) => {
    if (viewer) {
      let block_column = (block % 100) - 0.5;
      let block_x = block_column / 100.0;
      let block_row = ((block - block_column) / 100) + 0.5;
      let block_y = block_row / 100.0;
      viewer.viewport.goHome(true);
      viewer.viewport.panTo(new OpenSeadragon.Point(block_x, block_y), false);
      viewer.viewport.zoomTo(FullSizeBlockZoomLevel);
    }
  }, [viewer]);

  // Utility for overlays (if needed)
  const newRedRibbon = useCallback((block_num) => {
    const img = document.createElement("img");
    img.src = redRibbonImgSrc;
    img.width = 20;
    img.id = block_num + 1;
    return img;
  }, []);

  return (
    <div>
      <div>
        <div className="ocd-div" ref={viewerRef}>
          <div className="openseadragon" id="openseadragon1"></div>
          <ul className="ocd-toolbar"></ul>
        </div>
      </div>
      <SearchBox
        flyHome={flyHome}
        viewer={viewer}
        clearOverlays={clearOverlays}
        addOverlay={addOverlay}
        showBlock={showBlock}
      />
    </div>
  );
};

ExploreBox.defaultProps = {
  tileSources: "https://aidsquilttouch.org/pyramids/uber_quilt_100x61.dzi"
};

export default ExploreBox;
