import React, { useState } from 'react';
// import StoriesBox from './StoriesBox.js';
import MovieView from './MovieView.js';
import TOCBox from './TOCBox.js';
import ThreadsBox from './ThreadsBox.js';
import toursData from '../locales/en/tours.json';
import threadsData from '../locales/en/threads.json';

const StoriesPage = () => {
  const [storytype, setStorytype] = useState(null);
  const [url, setUrl] = useState(null);
  const [thread, setThread] = useState(null);

  const handleClick = (clickedObjectType, data) => {
    if (clickedObjectType === 'menubutton') {
      setStorytype(data);
      setUrl(null);
      setThread(null);
    } else if (clickedObjectType === 'PLAYVIDEO') {
      setStorytype(clickedObjectType);
      setUrl(data);
      setThread(null);
    } else if (clickedObjectType === 'PLAYTHREAD') {
      setStorytype(clickedObjectType);
      setThread(data);
      setUrl(null);
    } else {
      setStorytype(null);
      setUrl(null);
      setThread(null);
    }
  };

  let activeBox = <div></div>;
  let info, title, subtitle;

  if (storytype === 'TOURS') {
    info = toursData.tours;
    title = toursData.title;
    subtitle = toursData.subtitle;
    activeBox = (
      <TOCBox
        info={info}
        title={title}
        subtitle={subtitle}
        storytype={storytype}
        clickHandler={handleClick}
      />
    );
  } else if (storytype === 'THREADS') {
    info = threadsData.threads;
    title = threadsData.title;
    subtitle = threadsData.subtitle;
    activeBox = (
      <TOCBox
        info={info}
        title={title}
        subtitle={subtitle}
        storytype={storytype}
        clickHandler={handleClick}
      />
    );
  } else if (storytype === 'PLAYVIDEO') {
    activeBox = <MovieView url={url} />;
  } else if (storytype === 'PLAYTHREAD') {
    activeBox = <ThreadsBox thread={thread} />;
  } else {
    info = [{ text: 'wtf' }];
    title = 'STORIES ABOUT AND THROUGH THE QUILT';
    subtitle = '';
    activeBox = (
      <TOCBox
        info={info}
        title={title}
        subtitle={subtitle}
        storytype={storytype}
        clickHandler={handleClick}
      />
    );
  }

  return (
    <div id="stories">
      {activeBox}
      <div id="infobuttons">
        <button
          className="innerNaviBtn historyinner"
          onClick={() => handleClick('menubutton', 'THREADS')}
        >
          THREADS
        </button>
        {/* Uncomment if you want TOURS button:*/
        <button
          className="innerNaviBtn creditsinner"
          onClick={() => handleClick('menubutton', 'TOURS')}
        >
          TOURS
        </button>
        /**/}
      </div>
    </div>
  );
};

export default StoriesPage;
